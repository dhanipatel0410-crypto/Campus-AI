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
      className="flex flex-col h-full min-h-0 overflow-hidden bg-[#FFFFFF] border-r border-[#E4E4E0]"
    >
      {/* Compact context bar */}
      <div className="shrink-0 h-12 bg-[#FAF9F6] border-b border-[#E4E4E0] px-5 flex items-center justify-between gap-4">
        <div className="min-w-0 flex items-center gap-2 text-[12.5px] text-[#52525B]">
          <span className="truncate font-medium text-[#18181B]">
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
              className="text-[12.5px] font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 decoration-[#93C5FD] whitespace-nowrap cursor-pointer"
            >
              Load model
            </button>
          )}
          {messages.length > 0 && (
            <button
              type="button"
              onClick={onClearChat}
              className="inline-flex items-center gap-1 text-[12.5px] text-[#52525B] hover:text-[#18181B] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Warning notice if PDF parse error or <40 pages */}
      {(pdfError || (isCustomUpload && document.totalPages < 40)) && (
        <div className="shrink-0 px-5 py-2.5 bg-[#FFFBEB] border-b border-[#FDE68A] flex items-center justify-between gap-3 text-[12.5px] text-[#78350F]">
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
            <h1 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#18181B] leading-[1.15] [text-wrap:balance]">
              Ask anything about your document, answered on-device.
            </h1>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] max-w-[54ch]">
              {document.title} is indexed locally in your browser with page-level citation tracking.
              Every answer displays the exact pages and verbatim passages used.
            </p>

            <div className="mt-6 pt-5 border-t border-[#ECECE6] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#52525B]">
              <span>Zero cloud APIs</span>
              <span aria-hidden="true">·</span>
              <span>Model under 4B parameters</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{document.totalPages} pages indexed</span>
            </div>

            {modelStatus !== 'ready' && (
              <div className="mt-6 p-4 rounded-lg bg-[#F7F7F5] border border-[#E4E4E0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="text-[13px] leading-[1.5] text-[#3F3F46]">
                  <p className="font-medium text-[#18181B]">
                    Local neural model not yet downloaded
                  </p>
                  <p className="text-[#52525B] mt-0.5">
                    Questions currently return instant verbatim passages. Download {selectedModel.shortName} ({selectedModel.approxDownloadMB} MB) to run neural generation on-device.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenModelPanel}
                  className="px-3.5 py-2 rounded-md bg-[#1D4ED8] text-[#FFFFFF] text-[13px] font-medium hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Local Model
                </button>
              </div>
            )}

            <div className="mt-8">
              <p className="text-[12px] font-medium text-[#71717A] mb-2.5">
                Suggested questions
              </p>
              <div className="divide-y divide-[#ECECE6] border-y border-[#ECECE6]">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => onAsk(q)}
                    className="w-full py-3 text-left flex items-center justify-between gap-4 text-[14px] text-[#27272A] hover:text-[#1D4ED8] transition-colors group cursor-pointer"
                  >
                    <span className="leading-[1.45]">{q}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 transition-all shrink-0"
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
                className="mt-5 text-[12.5px] font-medium text-[#52525B] hover:text-[#18181B] underline underline-offset-4 cursor-pointer"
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
                    <div className="max-w-[88%] rounded-lg bg-[#F4F4F0] px-4 py-2.5 text-[14.5px] leading-[1.5] text-[#18181B] font-medium">
                      {msg.question}
                    </div>
                  </div>

                  {/* Answer block */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#71717A]">
                      <span className="font-medium text-[#18181B]">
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
                      <div className="pt-2 border-t border-[#ECECE6]">
                        <button
                          type="button"
                          onClick={() => toggleEvidence(msg.id)}
                          className="w-full flex items-center justify-between py-1.5 text-[12.5px] font-medium text-[#3F3F46] hover:text-[#18181B] cursor-pointer"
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
                            <ChevronUp className="w-4 h-4 text-[#71717A]" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#71717A]" aria-hidden="true" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="mt-1.5 divide-y divide-[#ECECE6] border border-[#E4E4E0] rounded-md bg-[#FAF9F6] overflow-hidden">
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
                                      ? 'bg-[#FFFBEB]'
                                      : 'hover:bg-[#FFFFFF]'
                                  }`}
                                >
                                  <div className="flex items-baseline justify-between gap-3">
                                    <span className="text-[12.5px] font-semibold text-[#18181B] truncate">
                                      {cit.title}
                                    </span>
                                    <span className="font-mono text-[11.5px] tabular-nums text-[#1D4ED8] shrink-0">
                                      Page {cit.pageNumber} · {Math.round(cit.score * 100)}%
                                    </span>
                                  </div>
                                  <p className="mt-1 doc-prose text-[13px] leading-[1.52] text-[#3F3F46] line-clamp-2">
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
                  <div className="max-w-[88%] rounded-lg bg-[#F4F4F0] px-4 py-2.5 text-[14.5px] leading-[1.5] text-[#18181B] font-medium">
                    {streamingQuestion}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[12px] text-[#71717A]">
                    <span className="font-medium text-[#18181B]">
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
                    <p className="text-[14px] text-[#71717A]">
                      Reading retrieved passages and preparing first token…
                    </p>
                  )}
                  {streamingCitations.length > 0 && (
                    <div className="pt-2 border-t border-[#ECECE6] text-[12px] text-[#52525B]">
                      Retrieved pages:{' '}
                      <span className="font-mono tabular-nums text-[#1D4ED8]">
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
        className="shrink-0 bg-[#FFFFFF] border-t border-[#E4E4E0] px-5 py-3.5 lg:px-7"
      >
        <div className="max-w-[660px] mx-auto flex items-end gap-2.5">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask a question about ${document.totalPages} pages…`}
            className="flex-1 min-h-[42px] max-h-28 resize-none px-3.5 py-2.5 rounded-md border border-[#D4D4CF] bg-[#FAF9F6] text-[14px] text-[#18181B] placeholder:text-[#71717A] focus:bg-[#FFFFFF] focus:border-[#1D4ED8] focus:outline-none leading-[1.45]"
          />
          {isGenerating ? (
            <button
              type="button"
              onClick={onStop}
              className="h-[42px] px-4 rounded-md bg-[#18181B] text-[#FFFFFF] text-[13px] font-medium inline-flex items-center gap-1.5 hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="h-[42px] px-4 rounded-md bg-[#1D4ED8] text-[#FFFFFF] text-[13px] font-medium inline-flex items-center gap-1.5 hover:bg-[#1E40AF] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ask</span>
            </button>
          )}
        </div>
        <p className="max-w-[660px] mx-auto mt-2 text-[11.5px] text-[#71717A]">
          All retrieval and model inference run locally inside your browser — no prompts or PDF text leave your device.
        </p>
      </form>
    </section>
  );
}
