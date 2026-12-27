import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Send,
  Square,
} from 'lucide-react';
import type {
  LoadedDocument,
  LocalModelSpec,
  ModelStatus,
  QAMessage,
  RetrievedCitation,
} from '../types';
import { CitationText } from './CitationText';

interface AssistantPaneProps {
  document: LoadedDocument;
  messages: QAMessage[];
  suggestedQuestions: string[];
  isGenerating: boolean;
  streamingQuestion: string;
  streamingText: string;
  streamingCitations: RetrievedCitation[];
  selectedModel: LocalModelSpec;
  modelStatus: ModelStatus;
  activeBackend: 'webgpu' | 'wasm' | null;
  activeCitation: RetrievedCitation | null;
  pdfError: string | null;
  isCustomUpload: boolean;
  onAsk: (question: string) => void;
  onStop: () => void;
  onClearChat: () => void;
  onSelectCitation: (citation: RetrievedCitation) => void;
  onJumpToPage: (pageNumber: number, fromCitations?: RetrievedCitation[]) => void;
  onOpenModelPanel: () => void;
  onResetDocument: () => void;
}

export function AssistantPane({
  document,
  messages,
  suggestedQuestions,
  isGenerating,
  streamingQuestion,
  streamingText,
  streamingCitations,
  selectedModel,
  modelStatus,
  activeBackend,
  activeCitation,
  pdfError,
  isCustomUpload,
  onAsk,
  onStop,
  onClearChat,
  onSelectCitation,
  onJumpToPage,
  onOpenModelPanel,
  onResetDocument,
}: AssistantPaneProps) {
  const [input, setInput] = useState('');
  const [expandedEvidence, setExpandedEvidence] = useState<Record<string, boolean>>({});
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el || (messages.length === 0 && !isGenerating)) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages.length, streamingText, isGenerating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isGenerating) return;
    setInput('');
    onAsk(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const toggleEvidence = (msgId: string) => {
    setExpandedEvidence((prev) => ({
      ...prev,
      [msgId]: prev[msgId] === undefined ? false : !prev[msgId],
    }));
  };

  const modelStatusText =
    modelStatus === 'ready'
      ? `${selectedModel.shortName} · ${selectedModel.parameters} · Local ${(activeBackend ?? 'wasm').toUpperCase()}`
      : modelStatus === 'loading'
        ? `Loading ${selectedModel.shortName} locally…`
        : `${selectedModel.shortName} (${selectedModel.parameters}) ready to download`;

  return (
    <section
      aria-label="Question answering assistant"
      className="flex flex-col h-full min-h-0 overflow-hidden bg-[#FFFFFF] border-r border-[#E2E8F0]"
    >
      {/* Compact context bar */}
      <div className="shrink-0 h-12 bg-[#F8FAFC] border-b border-[#E2E8F0] px-5 flex items-center justify-between gap-4">
        <div className="min-w-0 flex items-center gap-2 text-[12.5px] text-[#475569]">
          <span className="truncate font-medium text-[#0F172A]">
            {document.totalPages} pages
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{modelStatusText}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {modelStatus !== 'ready' && (
            <button
              type="button"
              onClick={onOpenModelPanel}
              className="text-[12.5px] font-medium text-[#0D9488] hover:text-[#0F766E] underline underline-offset-4 decoration-[#5EEAD4] whitespace-nowrap cursor-pointer"
            >
              Load model
            </button>
          )}
          {messages.length > 0 && (
            <button
              type="button"
              onClick={onClearChat}
              className="inline-flex items-center gap-1 text-[12.5px] text-[#475569] hover:text-[#0F172A] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Warning notice if PDF parse error or <40 pages */}
      {(pdfError || (isCustomUpload && document.totalPages < 40)) && (
        <div className="shrink-0 px-5 py-2.5 bg-[#F0FDFA] border-b border-[#99F6E4] flex items-center justify-between gap-3 text-[12.5px] text-[#115E59]">
          <p className="min-w-0">
            {pdfError
              ? pdfError
              : `This uploaded PDF has ${document.totalPages} pages. Note that your brief recommends at least 40 pages.`}
          </p>
          {isCustomUpload && (
            <button
              type="button"
              onClick={onResetDocument}
              className="text-[12px] font-medium underline underline-offset-2 shrink-0 cursor-pointer"
            >
              Restore 48-page curriculum
            </button>
          )}
        </div>
      )}

      {/* Main conversation / empty state */}
      <div
        ref={chatScrollRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain workbench-scroll px-5 py-6 lg:px-7"
      >
        {messages.length === 0 && !isGenerating ? (
          <div className="max-w-[600px] mx-auto pt-4 lg:pt-8">
            <h1 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#0F172A] leading-[1.15] [text-wrap:balance]">
              Ask anything about your document, answered on-device.
            </h1>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#475569] max-w-[54ch]">
              {document.title} is indexed locally in your browser with page-level citation tracking.
              Every answer displays the exact pages and verbatim passages used.
            </p>

            <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#475569]">
              <span>Zero cloud APIs</span>
              <span aria-hidden="true">·</span>
              <span>Model under 4B parameters</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{document.totalPages} pages indexed</span>
            </div>

            {modelStatus !== 'ready' && (
              <div className="mt-6 p-4 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="text-[13px] leading-[1.5] text-[#334155]">
                  <p className="font-medium text-[#0F172A]">
                    Local neural model not yet downloaded
                  </p>
                  <p className="text-[#475569] mt-0.5">
                    Questions currently return instant verbatim passages. Download {selectedModel.shortName} ({selectedModel.approxDownloadMB} MB) to run neural generation on-device.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenModelPanel}
                  className="px-3.5 py-2 rounded-md bg-[#0D9488] text-[#FFFFFF] text-[13px] font-medium hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Local Model
                </button>
              </div>
            )}

            <div className="mt-8">
              <p className="text-[12px] font-medium text-[#64748B] mb-2.5">
                Suggested questions
              </p>
              <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => onAsk(q)}
                    className="w-full py-3 text-left flex items-center justify-between gap-4 text-[14px] text-[#1E293B] hover:text-[#0D9488] transition-colors group cursor-pointer"
                  >
                    <span className="leading-[1.45]">{q}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#0D9488] group-hover:translate-x-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            {isCustomUpload && (
              <button
                type="button"
                onClick={onResetDocument}
                className="mt-5 text-[12.5px] font-medium text-[#475569] hover:text-[#0F172A] underline underline-offset-4 cursor-pointer"
              >
                Switch back to bundled 48-page AICTE curriculum
              </button>
            )}
          </div>
        ) : (
          <div className="max-w-[660px] mx-auto space-y-8">
            {messages.map((msg) => {
              const isOpen = expandedEvidence[msg.id] !== false;
              return (
                <article key={msg.id} className="space-y-4">
                  {/* Question */}
                  <div className="flex items-start justify-end">
                    <div className="max-w-[88%] rounded-lg bg-[#F1F5F9] px-4 py-2.5 text-[14.5px] leading-[1.5] text-[#0F172A] font-medium">
                      {msg.question}
                    </div>
                  </div>

                  {/* Answer block */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#64748B]">
                      <span className="font-medium text-[#0F172A]">
                        {msg.mode === 'local-llm' ? msg.modelName : 'Verbatim Passage Match'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {msg.mode === 'local-llm'
                          ? `Local ${msg.backendLabel}`
                          : 'BM25 retrieval (load local SLM for synthesis)'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{msg.latencyMs} ms</span>
                      {msg.tokenCount !== undefined && msg.tokenCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{msg.tokenCount} tokens</span>
                        </>
                      )}
                    </div>

                    {msg.error ? (
                      <p className="text-[14px] text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3.5 py-2.5">
                        {msg.error}
                      </p>
                    ) : (
                      <CitationText
                        text={msg.answer}
                        activePage={activeCitation?.pageNumber ?? null}
                        onJumpToPage={(page) => onJumpToPage(page, msg.citations)}
                      />
                    )}

                    {/* Source passages used for this answer */}
                    {msg.citations.length > 0 && (
                      <div className="pt-2 border-t border-[#E2E8F0]">
                        <button
                          type="button"
                          onClick={() => toggleEvidence(msg.id)}
                          className="w-full flex items-center justify-between py-1.5 text-[12.5px] font-medium text-[#334155] hover:text-[#0F172A] cursor-pointer"
                        >
                          <span>
                            Sources used ({msg.citations.length}{' '}
                            {msg.citations.length === 1 ? 'passage' : 'passages'} · Pages{' '}
                            <span className="font-mono tabular-nums">
                              {Array.from(new Set(msg.citations.map((c) => c.pageNumber))).join(', ')}
                            </span>
                            )
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="mt-1.5 divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-md bg-[#F8FAFC] overflow-hidden">
                            {msg.citations.map((cit) => {
                              const selected =
                                activeCitation?.chunkId === cit.chunkId;
                              return (
                                <button
                                  key={cit.chunkId}
                                  type="button"
                                  onClick={() => onSelectCitation(cit)}
                                  className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                                    selected
                                      ? 'bg-[#F0FDFA]'
                                      : 'hover:bg-[#FFFFFF]'
                                  }`}
                                >
                                  <div className="flex items-baseline justify-between gap-3">
                                    <span className="text-[12.5px] font-semibold text-[#0F172A] truncate">
                                      {cit.title}
                                    </span>
                                    <span className="font-mono text-[11.5px] tabular-nums text-[#0D9488] shrink-0">
                                      Page {cit.pageNumber} · {Math.round(cit.score * 100)}%
                                    </span>
                                  </div>
                                  <p className="mt-1 doc-prose text-[13px] leading-[1.52] text-[#334155] line-clamp-2">
                                    {cit.excerpt}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}

            {/* Live streaming local SLM output */}
            {isGenerating && (
              <article className="space-y-4">
                <div className="flex items-start justify-end">
                  <div className="max-w-[88%] rounded-lg bg-[#F1F5F9] px-4 py-2.5 text-[14.5px] leading-[1.5] text-[#0F172A] font-medium">
                    {streamingQuestion}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[12px] text-[#64748B]">
                    <span className="font-medium text-[#0F172A]">
                      {selectedModel.shortName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Running locally on {(activeBackend ?? 'wasm').toUpperCase()}
                    </span>
                  </div>
                  {streamingText ? (
                    <CitationText
                      text={streamingText}
                      activePage={activeCitation?.pageNumber ?? null}
                      onJumpToPage={(page) => onJumpToPage(page, streamingCitations)}
                    />
                  ) : (
                    <p className="text-[14px] text-[#64748B]">
                      Reading retrieved passages and preparing first token…
                    </p>
                  )}
                  {streamingCitations.length > 0 && (
                    <div className="pt-2 border-t border-[#E2E8F0] text-[12px] text-[#475569]">
                      Retrieved pages:{' '}
                      <span className="font-mono tabular-nums text-[#0D9488]">
                        {Array.from(new Set(streamingCitations.map((c) => c.pageNumber))).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            )}

          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 bg-[#FFFFFF] border-t border-[#E2E8F0] px-5 py-3.5 lg:px-7"
      >
        <div className="max-w-[660px] mx-auto flex items-end gap-2.5">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask a question about ${document.totalPages} pages…`}
            className="flex-1 min-h-[42px] max-h-28 resize-none px-3.5 py-2.5 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:bg-[#FFFFFF] focus:border-[#0D9488] focus:outline-none leading-[1.45]"
          />
          {isGenerating ? (
            <button
              type="button"
              onClick={onStop}
              className="h-[42px] px-4 rounded-md bg-[#0F172A] text-[#FFFFFF] text-[13px] font-medium inline-flex items-center gap-1.5 hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="h-[42px] px-4 rounded-md bg-[#0D9488] text-[#FFFFFF] text-[13px] font-medium inline-flex items-center gap-1.5 hover:bg-[#0F766E] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ask</span>
            </button>
          )}
        </div>
        <p className="max-w-[660px] mx-auto mt-2 text-[11.5px] text-[#64748B]">
          All retrieval and model inference run locally inside your browser — no prompts or PDF text leave your device.
        </p>
      </form>
    </section>
  );
}
