import { useState } from 'react';
import { Check, Copy, Download, Terminal } from 'lucide-react';
import type { DownloadProgressFile, LocalModelSpec, ModelStatus } from '../types';

interface ModelPanelProps {
  models: LocalModelSpec[];
  selectedModelId: string;
  onSelectModel: (id: string) => void;
  modelStatus: ModelStatus;
  loadedModelId: string | null;
  statusDetail: string;
  statusError: string | null;
  webGpuSupported: boolean | null;
  preferWebGPU: boolean;
  onTogglePreferWebGPU: (value: boolean) => void;
  activeBackend: 'webgpu' | 'wasm' | null;
  downloadFiles: Record<string, DownloadProgressFile>;
  onLoadModel: () => void;
  onSwitchToAssistant: () => void;
}

export function ModelPanel({
  models,
  selectedModelId,
  onSelectModel,
  modelStatus,
  loadedModelId,
  statusDetail,
  statusError,
  webGpuSupported,
  preferWebGPU,
  onTogglePreferWebGPU,
  activeBackend,
  downloadFiles,
  onLoadModel,
  onSwitchToAssistant,
}: ModelPanelProps) {
  const [copiedKey, setCopiedKey] = useState<'ollama' | 'python' | null>(null);
  const selectedModel = models.find((m) => m.id === selectedModelId) ?? models[0];
  const isCurrentLoaded = modelStatus === 'ready' && loadedModelId === selectedModel.id;

  const progressList = Object.values(downloadFiles);
  const overallProgress = (() => {
    if (progressList.length === 0) return 0;
    const sum = progressList.reduce((acc, f) => acc + f.progress, 0);
    return Math.round(sum / progressList.length);
  })();

  const ollamaCmd = `ollama run ${selectedModel.ollamaEquivalent}`;
  const pythonSnippet = `# Local RAG over a 40+ page PDF with zero cloud APIs
# pip install pypdf rank-bm25 ollama
from pypdf import PdfReader
from rank_bm25 import BM25Okapi
import ollama

reader = PdfReader("aicte_ai_ds_curriculum.pdf")
pages = [(i + 1, p.extract_text() or "") for i, p in enumerate(reader.pages)]
bm25 = BM25Okapi([text.lower().split() for _, text in pages])

def ask(question: str):
    scores = bm25.get_scores(question.lower().split())
    top_idx = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)[:3]
    excerpts = "\\n\\n".join(f"[Page {pages[i][0]}]\\n{pages[i][1][:800]}" for i in top_idx)
    res = ollama.chat(model="${selectedModel.ollamaEquivalent}", messages=[
        {"role": "system", "content": "Answer using only the excerpts and cite [p. X]."},
        {"role": "user", "content": f"{excerpts}\\n\\nQuestion: {question}"},
    ])
    return res["message"]["content"], [pages[i][0] for i in top_idx]`;

  const handleCopy = async (key: 'ollama' | 'python', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard may be unavailable inside restricted iframes
    }
  };

  return (
    <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain workbench-scroll bg-[#F4F6F8] px-5 py-8 lg:px-10">
      <div className="max-w-[960px] mx-auto space-y-10">
        {/* Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div className="max-w-[60ch]">
            <h1 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#0F172A] leading-[1.15]">
              On-device small language models
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
              Pick an open-source model with fewer than 4 billion parameters to run directly in your browser using WebGPU or WebAssembly. Weights are downloaded once and cached locally with zero paid APIs or cloud inference.
            </p>
          </div>
          <div className="text-[12.5px] text-[#475569] shrink-0">
            <span>Device WebGPU: </span>
            <span className="font-medium text-[#0F172A]">
              {webGpuSupported === null
                ? 'Checking…'
                : webGpuSupported
                  ? 'Available'
                  : 'Not detected (uses CPU WASM)'}
            </span>
          </div>
        </div>

        {/* Model selection table */}
        <section aria-labelledby="catalog-heading" className="space-y-4">
          <h2 id="catalog-heading" className="font-display text-[18px] font-semibold text-[#0F172A]">
            1. Select an open-source model (&lt; 4B parameters)
          </h2>

          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg bg-[#FFFFFF] overflow-hidden">
            {models.map((model) => {
              const isSelected = model.id === selectedModelId;
              const isLoaded = modelStatus === 'ready' && loadedModelId === model.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => onSelectModel(model.id)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                          isSelected
                            ? 'border-[#0D9488] bg-[#0D9488]'
                            : 'border-[#A1A1AA] bg-[#FFFFFF]'
                        }`}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />}
                      </span>
                      <span className="font-display text-[16px] font-semibold text-[#0F172A]">
                        {model.label}
                      </span>
                      {isLoaded && (
                        <span className="text-[12px] font-medium text-[#15803D]">
                          Loaded locally
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-[12px] font-mono tabular-nums text-[#475569] pl-7 sm:pl-0 shrink-0">
                      <span>{model.parameters}</span>
                      <span aria-hidden="true">·</span>
                      <span>~{model.approxDownloadMB} MB ({model.quantization})</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{model.license}</span>
                    </div>
                  </div>
                  <p className="mt-1.5 pl-7 text-[13.5px] leading-[1.55] text-[#475569] max-w-[70ch]">
                    {model.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Runtime controls & load action */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2.5 text-[13.5px] text-[#334155] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={preferWebGPU}
                onChange={(e) => onTogglePreferWebGPU(e.target.checked)}
                disabled={!webGpuSupported}
                className="w-4 h-4 accent-[#0D9488] rounded"
              />
              <span>
                Use WebGPU acceleration when available (falls back automatically to CPU WebAssembly)
              </span>
            </label>

            <div className="flex items-center gap-3 shrink-0">
              {isCurrentLoaded ? (
                <button
                  type="button"
                  onClick={onSwitchToAssistant}
                  className="px-4 py-2 rounded-md bg-[#0D9488] text-[#FFFFFF] text-[13.5px] font-medium hover:bg-[#0F766E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Ask questions with {selectedModel.shortName}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onLoadModel}
                  disabled={modelStatus === 'loading'}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0F172A] text-[#FFFFFF] text-[13.5px] font-medium hover:bg-[#1E293B] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {modelStatus === 'loading'
                      ? `Downloading (${overallProgress}%)…`
                      : `Load ${selectedModel.shortName} locally`}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Progress bar / status feedback */}
          {modelStatus === 'loading' && (
            <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] space-y-2.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-[#0F172A]">{statusDetail || 'Downloading quantized model weights…'}</span>
                <span className="font-mono tabular-nums text-[#475569]">{overallProgress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#EEF2F6] overflow-hidden">
                <div
                  className="h-full bg-[#0D9488] transition-all duration-200"
                  style={{ width: `${Math.max(4, overallProgress)}%` }}
                />
              </div>
              {progressList.length > 0 && (
                <div className="pt-1 space-y-1 text-[11.5px] font-mono text-[#64748B] max-h-24 overflow-y-auto workbench-scroll">
                  {progressList.map((f) => (
                    <div key={f.file} className="flex items-center justify-between gap-4">
                      <span className="truncate">{f.file}</span>
                      <span className="tabular-nums shrink-0">{f.progress}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {modelStatus === 'ready' && (
            <div className="p-4 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] text-[13.5px] text-[#14532D] flex items-center justify-between gap-3">
              <span>
                <strong>{selectedModel.label}</strong> is loaded locally on{' '}
                <strong className="font-mono">{(activeBackend ?? 'wasm').toUpperCase()}</strong> and cached in this browser. Inference runs completely on-device.
              </span>
              <button
                type="button"
                onClick={onSwitchToAssistant}
                className="font-medium underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Return to Assistant
              </button>
            </div>
          )}

          {modelStatus === 'error' && statusError && (
            <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[13.5px] text-[#991B1B] space-y-1">
              <p className="font-medium">Could not download or initialize {selectedModel.label} in this browser session.</p>
              <p className="text-[12.5px] opacity-90">{statusError}</p>
              <p className="text-[12.5px] text-[#7F1D1D] pt-1">
                Tip: Try <strong>SmolLM2 360M</strong> with WebGPU unchecked (CPU WebAssembly), or use the offline Ollama command below to run locally on your machine.
              </p>
            </div>
          )}
        </section>

        {/* Architecture & Privacy verification */}
        <section aria-labelledby="specs-heading" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <h2 id="specs-heading" className="font-display text-[18px] font-semibold text-[#0F172A]">
            2. Local pipeline specifications
          </h2>
          <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg bg-[#FFFFFF]">
            <table className="w-full text-left text-[13.5px] border-collapse">
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <th className="py-3 px-4 font-medium text-[#475569] w-56">Inference engine</th>
                  <td className="py-3 px-4 text-[#0F172A]">
                    Transformers.js ONNX Runtime (WebGPU / WebAssembly SIMD inside a Web Worker)
                  </td>
                </tr>
                <tr>
                  <th className="py-3 px-4 font-medium text-[#475569]">Cloud or paid APIs used</th>
                  <td className="py-3 px-4 text-[#0F172A]">None (zero server-side LLM calls, zero API keys)</td>
                </tr>
                <tr>
                  <th className="py-3 px-4 font-medium text-[#475569]">Document parsing</th>
                  <td className="py-3 px-4 text-[#0F172A]">
                    PDF.js client-side extraction preserving exact 1-based page numbers
                  </td>
                </tr>
                <tr>
                  <th className="py-3 px-4 font-medium text-[#475569]">Retrieval &amp; grounding</th>
                  <td className="py-3 px-4 text-[#0F172A]">
                    On-device BM25 with title weighting, bigram phrase boost, and page-bound passage chunks
                  </td>
                </tr>
                <tr>
                  <th className="py-3 px-4 font-medium text-[#475569]">Source attribution</th>
                  <td className="py-3 px-4 text-[#0F172A]">
                    Inline clickable <span className="font-mono text-[12px]">[p. X]</span> markers plus verbatim excerpt cards linked to the Document Reader
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Optional local CLI / Ollama companion */}
        <section aria-labelledby="ollama-heading" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#475569]" aria-hidden="true" />
            <h2 id="ollama-heading" className="font-display text-[18px] font-semibold text-[#0F172A]">
              3. Optional offline terminal script (Ollama + Python)
            </h2>
          </div>
          <p className="text-[13.5px] leading-[1.6] text-[#475569] max-w-[68ch]">
            If you also want to demonstrate the same &lt;4B open-source model offline in Python with your PDF file on disk, copy the command and script below.
          </p>

          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] text-[12px] text-[#475569]">
              <span>Pull and run locally with Ollama</span>
              <button
                type="button"
                onClick={() => handleCopy('ollama', ollamaCmd)}
                className="inline-flex items-center gap-1.5 text-[#0F172A] hover:text-[#0D9488] font-medium cursor-pointer"
              >
                {copiedKey === 'ollama' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-[12.5px] font-mono text-[#0F172A] overflow-x-auto">{ollamaCmd}</pre>
          </div>

          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] text-[12px] text-[#475569]">
              <span>Minimal local RAG script (rag_local.py)</span>
              <button
                type="button"
                onClick={() => handleCopy('python', pythonSnippet)}
                className="inline-flex items-center gap-1.5 text-[#0F172A] hover:text-[#0D9488] font-medium cursor-pointer"
              >
                {copiedKey === 'python' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-[12px] leading-[1.6] font-mono text-[#0F172A] overflow-x-auto">
              {pythonSnippet}
            </pre>
          </div>
        </section>
      </div>
    </main>
  );
}
