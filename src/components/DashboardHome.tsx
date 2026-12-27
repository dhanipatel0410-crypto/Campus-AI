import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  Cpu,
  MessageSquareText,
  Search,
  Upload,
} from 'lucide-react';
import type { ActiveTab, LoadedDocument, LocalModelSpec, ModelStatus } from '../types';
import { BASELINE_CONFIG, buildExperimentConfig, runBenchmarkSuite } from '../lib/evaluator';
import { computeTotalScore, PRIVATE_UNIVERSITIES_DATA } from '../data/universities';

interface DashboardHomeProps {
  document: LoadedDocument;
  selectedModel: LocalModelSpec;
  modelStatus: ModelStatus;
  suggestedQuestions: string[];
  onNavigate: (tab: ActiveTab) => void;
  onQuickAsk: (question: string) => void;
  onTriggerUpload: () => void;
}

const DEFAULT_WEIGHTS = {
  nationalStanding: 25,
  aiResearchLabs: 20,
  aiCurriculum: 15,
  industryEcosystem: 15,
  techHubAccess: 15,
  campusAutonomy: 10,
};

export function DashboardHome({
  document,
  selectedModel,
  modelStatus,
  suggestedQuestions,
  onNavigate,
  onQuickAsk,
  onTriggerUpload,
}: DashboardHomeProps) {
  const [quickQuery, setQuickQuery] = useState('');

  const baseline = useMemo(
    () => runBenchmarkSuite(document, BASELINE_CONFIG),
    [document],
  );
  const improved = useMemo(
    () => runBenchmarkSuite(document, buildExperimentConfig('abstention')),
    [document],
  );

  const topFive = useMemo(() => {
    return PRIVATE_UNIVERSITIES_DATA.map((uni) => ({
      uni,
      score: computeTotalScore(uni, DEFAULT_WEIGHTS),
    }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, []);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    if (!trimmed) return;
    setQuickQuery('');
    onQuickAsk(trimmed);
  };

  return (
    <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain workbench-scroll bg-[#F4F6F8] px-5 py-7 lg:px-9 lg:py-9">
      <div className="max-w-[1160px] mx-auto space-y-8">
        {/* Welcome Hero + Quick Ask bar */}
        <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-[60ch]">
              <h1 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#0F172A] leading-[1.15]">
                Your on-device AI workspace, made simple.
              </h1>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                Ask questions from a {document.totalPages}-page syllabus with exact page proof, test 25 benchmark questions before &amp; after tuning, and compare 25 private Indian universities.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onTriggerUpload}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] text-[13.5px] font-medium hover:bg-[#F8FAFC] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Upload your PDF</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('assistant')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D9488] text-[#FFFFFF] text-[13.5px] font-medium hover:bg-[#0F766E] transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                <span>Open Assistant</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleQuickSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder={`Ask anything about ${document.title} (${document.totalPages} pages)…`}
                className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F4F6F8] border border-[#E2E8F0] text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:bg-[#FFFFFF] focus:border-[#0D9488] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={!quickQuery.trim()}
              className="h-12 px-6 rounded-xl bg-[#0F172A] text-[#FFFFFF] text-[14px] font-medium hover:bg-[#1E293B] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ask now
            </button>
          </form>

          {/* 3 one-click starter questions */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#475569]">
            <span className="font-medium text-[#64748B]">Try asking:</span>
            {suggestedQuestions.slice(0, 3).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onQuickAsk(q)}
                className="text-left text-[#0F766E] hover:text-[#115E59] hover:underline underline-offset-4 cursor-pointer"
              >
                {q.length > 52 ? `${q.slice(0, 52)}…` : q}
              </button>
            ))}
          </div>
        </section>

        {/* 3 Clear Part Cards (Part A, Part B, Part C) */}
        <section aria-label="Workspace modules" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between text-[12px] text-[#64748B] mb-3">
                <span className="font-mono font-medium">Part A · On-Device AI</span>
                <MessageSquareText className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              </div>
              <p className="font-display text-[32px] font-semibold tabular-nums text-[#0F172A]">
                {document.totalPages} pages
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.5] text-[#475569]">
                {selectedModel.shortName} ({selectedModel.parameters}) runs locally with zero paid APIs. Every answer links to the exact page.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9]">
              <button
                type="button"
                onClick={() => onNavigate('assistant')}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
              >
                <span>Ask questions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('model')}
                className="text-[12.5px] text-[#64748B] hover:text-[#0F172A] inline-flex items-center gap-1 cursor-pointer"
              >
                <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{modelStatus === 'ready' ? 'Loaded' : 'Load SLM'}</span>
              </button>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between text-[12px] text-[#64748B] mb-3">
                <span className="font-mono font-medium">Part B · Measure</span>
                <BarChart3 className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              </div>
              <p className="font-display text-[32px] font-semibold tabular-nums text-[#0F172A]">
                {improved.accuracyPct}%
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.5] text-[#475569]">
                Accuracy across 25 test questions (up from {baseline.accuracyPct}% baseline). Cuts hallucinations from {baseline.hallucinationCount}/5 to {improved.hallucinationCount}/5.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9]">
              <button
                type="button"
                onClick={() => onNavigate('evaluate')}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
              >
                <span>Open test report</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-[12px] font-mono tabular-nums text-[#64748B]">
                {improved.avgLatencyMs.toFixed(1)} ms avg
              </span>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between text-[12px] text-[#64748B] mb-3">
                <span className="font-mono font-medium">Part C · Data</span>
                <Building2 className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              </div>
              <p className="font-display text-[32px] font-semibold tabular-nums text-[#0F172A]">
                25 campuses
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.5] text-[#475569]">
                Indian private universities scored on NIRF, NAAC, AI labs, curriculum, industry CoEs, and tech-hub proximity.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9]">
              <button
                type="button"
                onClick={() => onNavigate('universities')}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
              >
                <span>View rankings</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-[12px] font-mono tabular-nums text-[#64748B]">
                Top: {topFive[0].score.toFixed(1)}/100
              </span>
            </div>
          </div>
        </section>

        {/* Visual Snapshot Row: Before/After Bars + Top 5 Universities */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Visual Accuracy Snapshot */}
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-[19px] font-semibold text-[#0F172A]">
                Before &amp; after accuracy
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('evaluate')}
                className="text-[12.5px] font-medium text-[#0F766E] hover:underline cursor-pointer"
              >
                Full comparison
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#475569]">Before — Baseline retrieval</span>
                  <span className="font-mono font-semibold tabular-nums text-[#0F172A]">
                    {baseline.accuracyPct}%
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#94A3B8] transition-all duration-300"
                    style={{ width: `${baseline.accuracyPct}%` }}
                  />
                </div>
                <p className="text-[12px] text-[#64748B]">
                  Refused 0/5 out-of-document questions ({baseline.hallucinationCount} hallucinations)
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[#0F172A]">After — Calibrated abstention</span>
                  <span className="font-mono font-semibold tabular-nums text-[#0F766E]">
                    {improved.accuracyPct}%
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0D9488] transition-all duration-300"
                    style={{ width: `${improved.accuracyPct}%` }}
                  />
                </div>
                <p className="text-[12px] text-[#64748B]">
                  Refused {improved.unanswerableRefused}/5 out-of-document questions ({improved.hallucinationCount} hallucination{improved.hallucinationCount === 1 ? '' : 's'})
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-[12.5px] text-[#475569]">
              <button
                type="button"
                onClick={() => onNavigate('document')}
                className="inline-flex items-center gap-1.5 hover:text-[#0F172A] cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                <span>Browse {document.totalPages}-page document</span>
              </button>
              <span className="font-mono tabular-nums text-[#64748B]">
                {improved.memoryMB} MB index
              </span>
            </div>
          </div>

          {/* Top 5 Private Universities Snapshot */}
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-[19px] font-semibold text-[#0F172A]">
                Top 5 AI-ready private campuses
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('universities')}
                className="text-[12.5px] font-medium text-[#0F766E] hover:underline cursor-pointer"
              >
                See all 25
              </button>
            </div>

            <div className="space-y-3">
              {topFive.map(({ uni, score }, idx) => (
                <div key={uni.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-3 text-[13.5px]">
                    <div className="min-w-0 flex items-center gap-2.5">
                      <span className="font-mono text-[12px] font-semibold tabular-nums text-[#0F766E] w-5 shrink-0">
                        {idx + 1}.
                      </span>
                      <span className="font-medium text-[#0F172A] truncate">
                        {uni.shortName}
                      </span>
                      <span className="hidden sm:inline text-[12px] text-[#64748B] truncate">
                        {uni.city} · NIRF {uni.nirfEngg2025}
                      </span>
                    </div>
                    <span className="font-mono text-[13px] font-semibold tabular-nums text-[#0F172A] shrink-0">
                      {score.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F1F5F9] overflow-hidden ml-7">
                    <div
                      className="h-full rounded-full bg-[#0D9488]"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
