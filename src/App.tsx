import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ActiveTab,
  DownloadProgressFile,
  LoadedDocument,
  ModelStatus,
  QAMessage,
  RetrievedCitation,
} from './types';
import { AICTE_CURRICULUM_DOC, SUGGESTED_QUESTIONS } from './data/aicteCurriculum';
import { DEFAULT_MODEL_ID, LOCAL_MODELS } from './data/models';
import {
  buildExtractiveAnswer,
  buildPassageIndex,
  retrieveCitations,
} from './lib/retriever';
import { parsePdfFile } from './lib/pdfParser';
import { Sidebar } from './components/Sidebar';
import { DashboardHome } from './components/DashboardHome';
import { AssistantPane } from './components/AssistantPane';
import { DocumentViewer } from './components/DocumentViewer';
import { ModelPanel } from './components/ModelPanel';
import { EvaluatePanel } from './components/EvaluatePanel';
import { UniversitiesPanel } from './components/UniversitiesPanel';

const MODEL_PREF_KEY = 'localdoc_selected_model';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [document, setDocument] = useState<LoadedDocument>(AICTE_CURRICULUM_DOC);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isParsingPdf, setIsParsingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const [messages, setMessages] = useState<QAMessage[]>([]);
  const [activeCitation, setActiveCitation] = useState<RetrievedCitation | null>(null);
  const [allActiveTerms, setAllActiveTerms] = useState<string[]>([]);

  const [selectedModelId, setSelectedModelId] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(MODEL_PREF_KEY);
      if (saved && LOCAL_MODELS.some((m) => m.id === saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_MODEL_ID;
  });

  const [modelStatus, setModelStatus] = useState<ModelStatus>('idle');
  const [loadedModelId, setLoadedModelId] = useState<string | null>(null);
  const [statusDetail, setStatusDetail] = useState('');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [webGpuSupported, setWebGpuSupported] = useState<boolean | null>(null);
  const [preferWebGPU, setPreferWebGPU] = useState<boolean>(true);
  const [activeBackend, setActiveBackend] = useState<'webgpu' | 'wasm' | null>(null);
  const [downloadFiles, setDownloadFiles] = useState<Record<string, DownloadProgressFile>>({});

  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingQuestion, setStreamingQuestion] = useState('');
  const [streamingText, setStreamingText] = useState('');
  const [streamingCitations, setStreamingCitations] = useState<RetrievedCitation[]>([]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const pendingReqRef = useRef<{
    id: string;
    question: string;
    citations: RetrievedCitation[];
    startedAt: number;
  } | null>(null);

  const selectedModel = useMemo(
    () => LOCAL_MODELS.find((m) => m.id === selectedModelId) ?? LOCAL_MODELS[0],
    [selectedModelId],
  );

  // Persist model choice preference
  useEffect(() => {
    try {
      window.localStorage.setItem(MODEL_PREF_KEY, selectedModelId);
    } catch {
      // Ignore storage errors
    }
  }, [selectedModelId]);

  // Detect browser WebGPU support
  useEffect(() => {
    let cancelled = false;
    async function check() {
      try {
        const nav = navigator as Navigator & {
          gpu?: { requestAdapter: () => Promise<unknown> };
        };
        if (!nav.gpu) {
          if (!cancelled) {
            setWebGpuSupported(false);
            setPreferWebGPU(false);
          }
          return;
        }
        const adapter = await nav.gpu.requestAdapter();
        if (!cancelled) {
          setWebGpuSupported(Boolean(adapter));
          setPreferWebGPU(Boolean(adapter));
        }
      } catch {
        if (!cancelled) {
          setWebGpuSupported(false);
          setPreferWebGPU(false);
        }
      }
    }
    check();
    return () => {
      cancelled = true;
    };
  }, []);

  // Build BM25 passage index client-side whenever the document changes
  const passageIndex = useMemo(() => buildPassageIndex(document), [document]);

  // Initialize local inference Web Worker lazily & handle messages
  const ensureWorker = useCallback(() => {
    if (workerRef.current) return workerRef.current;

    const worker = new Worker(new URL('./workers/llm.worker.ts', import.meta.url), {
      type: 'module',
    });

    worker.onmessage = (event: MessageEvent<Record<string, unknown>>) => {
      const data = event.data;
      const type = data.type as string;

      if (type === 'status') {
        const nextStatus = data.status as ModelStatus;
        setModelStatus(nextStatus);
        if (typeof data.backend === 'string') {
          setActiveBackend(data.backend as 'webgpu' | 'wasm');
        }
        if (typeof data.detail === 'string') {
          setStatusDetail(data.detail);
        }
        if (nextStatus === 'ready') {
          const matchingModel = LOCAL_MODELS.find((m) => m.huggingFaceId === data.modelId);
          setLoadedModelId(matchingModel?.id ?? null);
          setStatusError(null);
        } else if (nextStatus === 'error') {
          setStatusError((data.error as string) || 'Failed to load model.');
        }
        return;
      }

      if (type === 'progress') {
        const file = data.file as string;
        if (!file) return;
        setDownloadFiles((prev) => ({
          ...prev,
          [file]: {
            file,
            progress: (data.progress as number) ?? 0,
            loaded: data.loaded as number | undefined,
            total: data.total as number | undefined,
            status: (data.status as string) ?? 'downloading',
          },
        }));
        return;
      }

      if (type === 'token') {
        const req = pendingReqRef.current;
        if (!req || req.id !== data.requestId) return;
        setStreamingText((data.fullText as string) || '');
        return;
      }

      if (type === 'done') {
        const req = pendingReqRef.current;
        if (!req || req.id !== data.requestId) return;
        const fullText = ((data.fullText as string) || '').trim();
        const latencyMs = (data.latencyMs as number) ?? Math.round(performance.now() - req.startedAt);
        const tokenCount = data.tokenCount as number | undefined;
        const backend = ((data.backend as string) ?? 'wasm').toUpperCase();
        const modelInfo = LOCAL_MODELS.find((m) => m.id === loadedModelId) ?? selectedModel;

        setMessages((prev) => [
          ...prev,
          {
            id: req.id,
            question: req.question,
            answer:
              fullText ||
              buildExtractiveAnswer(req.question, req.citations),
            citations: req.citations,
            mode: 'local-llm',
            modelName: modelInfo.shortName,
            backendLabel: backend,
            latencyMs,
            tokenCount,
            createdAt: Date.now(),
          },
        ]);
        pendingReqRef.current = null;
        setIsGenerating(false);
        setStreamingQuestion('');
        setStreamingText('');
        setStreamingCitations([]);
        return;
      }

      if (type === 'error') {
        const req = pendingReqRef.current;
        if (!req || req.id !== data.requestId) return;
        const errMsg = (data.error as string) || 'Local model inference error.';
        const fallback = buildExtractiveAnswer(req.question, req.citations);
        setMessages((prev) => [
          ...prev,
          {
            id: req.id,
            question: req.question,
            answer: fallback,
            citations: req.citations,
            mode: 'extractive',
            modelName: selectedModel.shortName,
            backendLabel: 'Fallback',
            latencyMs: Math.round(performance.now() - req.startedAt),
            createdAt: Date.now(),
            error: `Local model error (${errMsg}) — showing matched passages instead.`,
          },
        ]);
        pendingReqRef.current = null;
        setIsGenerating(false);
        setStreamingQuestion('');
        setStreamingText('');
        setStreamingCitations([]);
      }
    };

    workerRef.current = worker;
    return worker;
  }, [loadedModelId, selectedModel]);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const handleLoadModel = useCallback(() => {
    setDownloadFiles({});
    setStatusError(null);
    setStatusDetail(`Preparing ${selectedModel.label}…`);
    setModelStatus('loading');
    const worker = ensureWorker();
    worker.postMessage({
      type: 'load',
      modelId: selectedModel.huggingFaceId,
      preferWebGPU,
    });
  }, [ensureWorker, selectedModel, preferWebGPU]);

  const handleAsk = useCallback(
    (question: string) => {
      const startedAt = performance.now();
      const citations = retrieveCitations(question, passageIndex, 4);

      if (citations.length > 0) {
        setActiveCitation(citations[0]);
        setCurrentPage(citations[0].pageNumber);
        setAllActiveTerms(Array.from(new Set(citations.flatMap((c) => c.matchedTerms))));
      } else {
        setActiveCitation(null);
        setAllActiveTerms([]);
      }

      const useNeural =
        modelStatus === 'ready' && loadedModelId !== null && workerRef.current !== null && citations.length > 0;

      if (useNeural && workerRef.current) {
        const reqId = `qa-${Date.now()}`;
        pendingReqRef.current = {
          id: reqId,
          question,
          citations,
          startedAt,
        };
        setIsGenerating(true);
        setStreamingQuestion(question);
        setStreamingText('');
        setStreamingCitations(citations);

        workerRef.current.postMessage({
          type: 'generate',
          requestId: reqId,
          question,
          contextBlocks: citations.slice(0, 3).map((c) => ({
            pageNumber: c.pageNumber,
            title: c.title,
            text: c.fullText,
          })),
          maxNewTokens: 260,
        });
        return;
      }

      // Immediate grounded extractive answer when local SLM is not downloaded yet
      const answer = buildExtractiveAnswer(question, citations);
      const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
      setMessages((prev) => [
        ...prev,
        {
          id: `qa-${Date.now()}`,
          question,
          answer,
          citations,
          mode: 'extractive',
          modelName: selectedModel.shortName,
          backendLabel: 'On-device BM25',
          latencyMs,
          createdAt: Date.now(),
        },
      ]);
    },
    [passageIndex, modelStatus, loadedModelId, selectedModel.shortName],
  );

  const handleStopGeneration = useCallback(() => {
    workerRef.current?.postMessage({ type: 'abort' });
    const req = pendingReqRef.current;
    if (req) {
      const partial = streamingText.trim() || buildExtractiveAnswer(req.question, req.citations);
      setMessages((prev) => [
        ...prev,
        {
          id: req.id,
          question: req.question,
          answer: partial,
          citations: req.citations,
          mode: 'local-llm',
          modelName: selectedModel.shortName,
          backendLabel: (activeBackend ?? 'wasm').toUpperCase(),
          latencyMs: Math.round(performance.now() - req.startedAt),
          createdAt: Date.now(),
        },
      ]);
      pendingReqRef.current = null;
    }
    setIsGenerating(false);
    setStreamingQuestion('');
    setStreamingText('');
    setStreamingCitations([]);
  }, [streamingText, selectedModel.shortName, activeBackend]);

  const handleSelectCitation = useCallback((citation: RetrievedCitation) => {
    setActiveCitation(citation);
    setCurrentPage(citation.pageNumber);
    setAllActiveTerms(citation.matchedTerms);
    // On narrow mobile screens switch to the Document reader view automatically
    if (window.innerWidth < 1024) {
      setActiveTab('document');
    }
  }, []);

  const handleJumpToPage = useCallback(
    (pageNumber: number, fromCitations?: RetrievedCitation[]) => {
      const clamped = Math.max(1, Math.min(document.totalPages, pageNumber));
      setCurrentPage(clamped);
      const match = fromCitations?.find((c) => c.pageNumber === clamped);
      if (match) {
        setActiveCitation(match);
        setAllActiveTerms(match.matchedTerms);
      }
      if (window.innerWidth < 1024) {
        setActiveTab('document');
      }
    },
    [document.totalPages],
  );

  const handlePdfUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setPdfError('Please select a valid PDF file (.pdf).');
      return;
    }

    setIsParsingPdf(true);
    setPdfError(null);
    setPdfProgress({ current: 0, total: 1 });

    try {
      const parsed = await parsePdfFile(file, (current, total) => {
        setPdfProgress({ current, total });
      });
      setDocument(parsed);
      setCurrentPage(1);
      setMessages([]);
      setActiveCitation(null);
      setAllActiveTerms([]);
      setActiveTab('assistant');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to extract text from this PDF.';
      setPdfError(`PDF reading failed: ${msg}`);
    } finally {
      setIsParsingPdf(false);
      setPdfProgress(null);
    }
  };

  const handleResetDocument = () => {
    setDocument(AICTE_CURRICULUM_DOC);
    setCurrentPage(1);
    setMessages([]);
    setActiveCitation(null);
    setAllActiveTerms([]);
    setPdfError(null);
  };

  const customSuggestedQuestions = useMemo(() => {
    if (!document.isCustomUpload) return SUGGESTED_QUESTIONS;
    const sampleTitles = document.pages
      .slice(0, 12)
      .map((p) => p.title)
      .filter((t) => t.length > 10 && t.length < 72 && !/^page \d+$/i.test(t));
    const unique = Array.from(new Set(sampleTitles)).slice(0, 4);
    return unique.length >= 2
      ? unique.map((t) => `What does the document say about "${t}"?`)
      : ['Summarize the main sections of this document.', 'What key definitions or rules are introduced on page 1–5?'];
  }, [document]);

  return (
    <div className="h-dvh w-full flex flex-col lg:flex-row overflow-hidden bg-[#F4F6F8]">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handlePdfUpload}
        className="hidden"
      />

      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onTriggerUpload={() => fileInputRef.current?.click()}
        isParsingPdf={isParsingPdf}
        documentTitle={document.title}
        totalPages={document.totalPages}
        modelShortName={selectedModel.shortName}
        modelReady={modelStatus === 'ready'}
      />

      <div className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
      {/* Live PDF parsing progress bar */}
      {isParsingPdf && pdfProgress && (
        <div className="shrink-0 bg-[#F0FDFA] border-b border-[#99F6E4] px-5 py-2 flex items-center justify-between gap-4 text-[12.5px] text-[#115E59]">
          <span>
            Extracting text locally from PDF… page{' '}
            <strong className="font-mono tabular-nums">
              {pdfProgress.current} / {pdfProgress.total}
            </strong>
          </span>
          <div className="w-40 h-1.5 rounded-full bg-[#CCFBF1] overflow-hidden">
            <div
              className="h-full bg-[#0D9488] transition-all duration-150"
              style={{
                width: `${Math.round((pdfProgress.current / Math.max(1, pdfProgress.total)) * 100)}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Primary content workspace */}
      {activeTab === 'home' ? (
        <DashboardHome
          document={document}
          selectedModel={selectedModel}
          modelStatus={modelStatus}
          suggestedQuestions={customSuggestedQuestions}
          onNavigate={setActiveTab}
          onQuickAsk={(q) => {
            setActiveTab('assistant');
            handleAsk(q);
          }}
          onTriggerUpload={() => fileInputRef.current?.click()}
        />
      ) : activeTab === 'model' ? (
        <ModelPanel
          models={LOCAL_MODELS}
          selectedModelId={selectedModelId}
          onSelectModel={setSelectedModelId}
          modelStatus={modelStatus}
          loadedModelId={loadedModelId}
          statusDetail={statusDetail}
          statusError={statusError}
          webGpuSupported={webGpuSupported}
          preferWebGPU={preferWebGPU}
          onTogglePreferWebGPU={setPreferWebGPU}
          activeBackend={activeBackend}
          downloadFiles={downloadFiles}
          onLoadModel={handleLoadModel}
          onSwitchToAssistant={() => setActiveTab('assistant')}
        />
      ) : activeTab === 'evaluate' ? (
        <EvaluatePanel
          document={document}
          onJumpToPage={(pageNumber) => {
            setCurrentPage(Math.max(1, Math.min(document.totalPages, pageNumber)));
            setActiveTab('document');
          }}
          onTestInAssistant={(question) => {
            setActiveTab('assistant');
            handleAsk(question);
          }}
        />
      ) : activeTab === 'universities' ? (
        <UniversitiesPanel />
      ) : activeTab === 'document' ? (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <DocumentViewer
            document={document}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            activeCitation={activeCitation}
            allActiveTerms={allActiveTerms}
          />
        </div>
      ) : (
        /* Default Split Workbench: Q&A Assistant (left) + Live Cited Document Reader (right) */
        <main className="flex-1 min-h-0 overflow-hidden grid grid-cols-1 grid-rows-[minmax(0,1fr)] lg:grid-cols-[minmax(440px,51%)_minmax(0,1fr)]">
          <AssistantPane
            document={document}
            messages={messages}
            suggestedQuestions={customSuggestedQuestions}
            isGenerating={isGenerating}
            streamingQuestion={streamingQuestion}
            streamingText={streamingText}
            streamingCitations={streamingCitations}
            selectedModel={selectedModel}
            modelStatus={modelStatus}
            activeBackend={activeBackend}
            activeCitation={activeCitation}
            pdfError={pdfError}
            isCustomUpload={document.isCustomUpload}
            onAsk={handleAsk}
            onStop={handleStopGeneration}
            onClearChat={() => {
              setMessages([]);
              setActiveCitation(null);
              setAllActiveTerms([]);
            }}
            onSelectCitation={handleSelectCitation}
            onJumpToPage={handleJumpToPage}
            onOpenModelPanel={() => setActiveTab('model')}
            onResetDocument={handleResetDocument}
          />
          <div className="hidden lg:flex lg:flex-col h-full min-h-0 overflow-hidden">
            <DocumentViewer
              document={document}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              activeCitation={activeCitation}
              allActiveTerms={allActiveTerms}
              compactHeader
            />
          </div>
        </main>
      )}
      </div>
    </div>
  );
}
