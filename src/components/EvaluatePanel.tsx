import { Fragment, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Play,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import type { LoadedDocument } from '../types';
import {
  BASELINE_CONFIG,
  buildExperimentConfig,
  runBenchmarkSuite,
  type BenchmarkSummary,
  type ExperimentChangeKey,
} from '../lib/evaluator';
import type { QuestionDifficulty } from '../data/benchmarkQuestions';

interface EvaluatePanelProps {
  document: LoadedDocument;
  onJumpToPage: (pageNumber: number) => void;
  onTestInAssistant: (question: string) => void;
}

const CHANGE_OPTIONS: { key: ExperimentChangeKey; label: string }[] = [
  { key: 'abstention', label: 'Abstention threshold only' },
  { key: 'chunk-size', label: 'Chunk size only' },
  { key: 'retrieval-weighting', label: 'Retrieval weighting only' },
  { key: 'all-three', label: 'Combined optimized pipeline' },
];

function formatDelta(before: number, after: number, unit: string, lowerIsBetter = false): {
  text: string;
  tone: string;
} {
  const diff = Math.round((after - before) * 100) / 100;
  if (diff === 0) return { text: `0${unit}`, tone: 'text-[#64748B]' };
  const sign = diff > 0 ? '+' : '';
  const good = lowerIsBetter ? diff < 0 : diff > 0;
  return {
    text: `${sign}${diff}${unit}`,
    tone: good ? 'text-[#15803D] font-medium' : 'text-[#B91C1C] font-medium',
  };
}

export function EvaluatePanel({
  document,
  onJumpToPage,
  onTestInAssistant,
}: EvaluatePanelProps) {
  const [changeKey, setChangeKey] = useState<ExperimentChangeKey>('abstention');
  const [filterDiff, setFilterDiff] = useState<'all' | QuestionDifficulty | 'failed'>('all');
  const [runCounter, setRunCounter] = useState(0);
  const [lastRunAt, setLastRunAt] = useState<string>('Initial run');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const baseline: BenchmarkSummary = useMemo(
    () => runBenchmarkSuite(document, BASELINE_CONFIG),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [document, runCounter],
  );

  const experiment: BenchmarkSummary = useMemo(
    () => runBenchmarkSuite(document, buildExperimentConfig(changeKey)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [document, changeKey, runCounter],
  );

  const handleRunAgain = () => {
    setRunCounter((c) => c + 1);
    setLastRunAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  };

  const filteredResults = useMemo(() => {
    return experiment.results.filter((r) => {
      if (filterDiff === 'all') return true;
      if (filterDiff === 'failed') return !r.passed;
      return r.question.difficulty === filterDiff;
    });
  }, [experiment.results, filterDiff]);

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Difficulty',
      'Question',
      'Expected Pages',
      'Baseline Pass',
      'Baseline Top Page',
      'Variant Pass',
      'Variant Top Page',
      'Hallucinated',
      'Latency (ms)',
      'Failure Reason',
    ];
    const rows = experiment.results.map((r, i) => {
      const b = baseline.results[i];
      return [
        r.question.id,
        r.question.difficulty,
        `"${r.question.question.replace(/"/g, '""')}"`,
        `"${r.question.expectedPages.join(', ')}"`,
        b.passed ? 'PASS' : 'FAIL',
        b.topPage ?? 'REFUSED',
        r.passed ? 'PASS' : 'FAIL',
        r.topPage ?? 'REFUSED',
        r.hallucinated ? 'YES' : 'NO',
        r.latencyMs,
        `"${(r.failureReason ?? '').replace(/"/g, '""')}"`,
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = window.document.createElement('a');
    a.href = url;
    a.download = `campus_ai_eval_25q_${changeKey}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const worstSource = baseline.worstFailures.length >= 3 ? baseline : experiment;

  return (
    <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain workbench-scroll bg-[#F4F6F8] px-5 py-8 lg:px-10">
      <div className="max-w-[1120px] mx-auto space-y-9">
        {/* Header & actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div className="max-w-[66ch]">
            <h1 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#0F172A] leading-[1.15]">
              Evaluation benchmark (25 test questions)
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
              10 easy, 10 hard, and 5 unanswerable questions executed live in your browser against{' '}
              <strong className="font-medium text-[#0F172A]">{document.title}</strong> ({document.totalPages} pages).
              Change one variable below to compare before and after scores.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] text-[13px] font-medium hover:bg-[#F8FAFC] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleRunAgain}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0D9488] text-[#FFFFFF] text-[13px] font-medium hover:bg-[#0F766E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Re-run 25 tests</span>
            </button>
          </div>
        </div>

        {document.isCustomUpload && (
          <div className="p-3.5 rounded-md bg-[#F0FDFA] border border-[#99F6E4] text-[13px] text-[#115E59]">
            Note: You currently have a custom PDF loaded. These 25 authored test questions target the bundled 48-page AICTE Model Curriculum, so scores reflect matches against your uploaded file.
          </div>
        )}

        {/* Headline KPI strip (after experiment vs baseline) */}
        <section aria-label="Measured metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E2E8F0] border border-[#E2E8F0] rounded-lg overflow-hidden">
          <div className="bg-[#FFFFFF] p-5">
            <p className="text-[12.5px] text-[#475569]">Overall accuracy</p>
            <p className="mt-1.5 font-display text-[30px] font-semibold tabular-nums text-[#0F172A]">
              {experiment.accuracyPct}%
            </p>
            <p className="mt-1 text-[12px] text-[#64748B] tabular-nums">
              Baseline {baseline.accuracyPct}% ·{' '}
              <span className={formatDelta(baseline.accuracyPct, experiment.accuracyPct, ' pts').tone}>
                {formatDelta(baseline.accuracyPct, experiment.accuracyPct, ' pts').text}
              </span>
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-5">
            <p className="text-[12.5px] text-[#475569]">Hallucination rate (5 OOD)</p>
            <p className="mt-1.5 font-display text-[30px] font-semibold tabular-nums text-[#0F172A]">
              {experiment.hallucinationRatePct}%
            </p>
            <p className="mt-1 text-[12px] text-[#64748B] tabular-nums">
              {experiment.hallucinationCount}/5 answered · Baseline {baseline.hallucinationCount}/5
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-5">
            <p className="text-[12.5px] text-[#475569]">Avg response time</p>
            <p className="mt-1.5 font-display text-[30px] font-semibold tabular-nums text-[#0F172A]">
              {experiment.avgLatencyMs.toFixed(2)} ms
            </p>
            <p className="mt-1 text-[12px] text-[#64748B] tabular-nums">
              Retrieval pass · Last run {lastRunAt}
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-5">
            <p className="text-[12.5px] text-[#475569]">Memory used</p>
            <p className="mt-1.5 font-display text-[30px] font-semibold tabular-nums text-[#0F172A]">
              {experiment.memoryMB} MB
            </p>
            <p className="mt-1 text-[12px] text-[#64748B] tabular-nums">
              {experiment.memorySource === 'js-heap' ? 'Live JS heap' : 'Est. index footprint'} · {experiment.chunkCount} chunks
            </p>
          </div>
        </section>

        {/* Single-variable experiment selector & Before/After Table */}
        <section aria-labelledby="ab-heading" className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 id="ab-heading" className="font-display text-[19px] font-semibold text-[#0F172A]">
                Before &amp; after comparison (change one variable)
              </h2>
              <p className="text-[13px] text-[#475569] mt-0.5">
                {experiment.config.description}
              </p>
            </div>
            <label className="flex items-center gap-2 text-[13px] text-[#475569] shrink-0">
              <span>Experiment:</span>
              <select
                value={changeKey}
                onChange={(e) => setChangeKey(e.target.value as ExperimentChangeKey)}
                className="h-9 px-3 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[13px] font-medium text-[#0F172A] focus:border-[#0D9488] focus:outline-none cursor-pointer"
              >
                {CHANGE_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="overflow-x-auto bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg">
            <table className="w-full text-left text-[13.5px] border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#334155]">
                  <th className="py-3 px-4 font-semibold">Metric</th>
                  <th className="py-3 px-4 font-semibold">Before (Baseline)</th>
                  <th className="py-3 px-4 font-semibold">After ({CHANGE_OPTIONS.find((o) => o.key === changeKey)?.label})</th>
                  <th className="py-3 px-4 font-semibold text-right">Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="py-3 px-4 text-[#0F172A]">Overall Accuracy (25Q)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{baseline.accuracyPct}%</td>
                  <td className="py-3 px-4 font-mono tabular-nums font-medium">{experiment.accuracyPct}%</td>
                  <td className={`py-3 px-4 font-mono tabular-nums text-right ${formatDelta(baseline.accuracyPct, experiment.accuracyPct, ' pts').tone}`}>
                    {formatDelta(baseline.accuracyPct, experiment.accuracyPct, ' pts').text}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[#0F172A]">Easy Questions (10Q)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{baseline.easyCorrect} / 10</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{experiment.easyCorrect} / 10</td>
                  <td className={`py-3 px-4 font-mono tabular-nums text-right ${formatDelta(baseline.easyCorrect, experiment.easyCorrect, '').tone}`}>
                    {formatDelta(baseline.easyCorrect, experiment.easyCorrect, '').text}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[#0F172A]">Hard Questions (10Q)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{baseline.hardCorrect} / 10</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{experiment.hardCorrect} / 10</td>
                  <td className={`py-3 px-4 font-mono tabular-nums text-right ${formatDelta(baseline.hardCorrect, experiment.hardCorrect, '').tone}`}>
                    {formatDelta(baseline.hardCorrect, experiment.hardCorrect, '').text}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[#0F172A]">Unanswerable Refused (5Q)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{baseline.unanswerableRefused} / 5</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{experiment.unanswerableRefused} / 5</td>
                  <td className={`py-3 px-4 font-mono tabular-nums text-right ${formatDelta(baseline.unanswerableRefused, experiment.unanswerableRefused, '').tone}`}>
                    {formatDelta(baseline.unanswerableRefused, experiment.unanswerableRefused, '').text}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[#0F172A]">Hallucination Rate (made-up answers)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{baseline.hallucinationRatePct}% ({baseline.hallucinationCount}/5)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{experiment.hallucinationRatePct}% ({experiment.hallucinationCount}/5)</td>
                  <td className={`py-3 px-4 font-mono tabular-nums text-right ${formatDelta(baseline.hallucinationRatePct, experiment.hallucinationRatePct, ' pts', true).tone}`}>
                    {formatDelta(baseline.hallucinationRatePct, experiment.hallucinationRatePct, ' pts', true).text}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[#0F172A]">Avg Response Time (retrieval)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{baseline.avgLatencyMs.toFixed(2)} ms</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{experiment.avgLatencyMs.toFixed(2)} ms</td>
                  <td className={`py-3 px-4 font-mono tabular-nums text-right ${formatDelta(baseline.avgLatencyMs, experiment.avgLatencyMs, ' ms', true).tone}`}>
                    {formatDelta(baseline.avgLatencyMs, experiment.avgLatencyMs, ' ms', true).text}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[#0F172A]">Chunk Count / Index Size</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{baseline.chunkCount} chunks · {baseline.memoryMB} MB</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{experiment.chunkCount} chunks · {experiment.memoryMB} MB</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-right text-[#64748B]">
                    {experiment.chunkCount - baseline.chunkCount >= 0 ? '+' : ''}
                    {experiment.chunkCount - baseline.chunkCount} chunks
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[12px] text-[#64748B]">
            Latency and memory above measure the on-device BM25 indexing and retrieval stage. When an ONNX small language model is loaded locally (SmolLM2 360M / Qwen2.5 0.5B / 1.5B), add ~270–1,050 MB browser RAM/VRAM and token streaming time shown per reply inside the Assistant tab.
          </p>
        </section>

        {/* Three Worst Failures & Next Fixes */}
        <section aria-labelledby="failures-heading" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
            <h2 id="failures-heading" className="font-display text-[19px] font-semibold text-[#0F172A]">
              Three worst failures &amp; what to fix next
            </h2>
          </div>
          <p className="text-[13px] text-[#475569]">
            {worstSource === baseline
              ? 'Shown from the Baseline run so all three top failure patterns are visible alongside the planned engineering fixes.'
              : 'Top remaining failure cases from the active run.'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {worstSource.worstFailures.map((fail, idx) => (
              <article
                key={fail.questionId}
                className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                    <span className="font-mono font-semibold text-[#B91C1C]">
                      0{idx + 1}. {fail.questionId} · {fail.difficulty}
                    </span>
                    {fail.topPage !== null && (
                      <button
                        type="button"
                        onClick={() => onJumpToPage(fail.topPage!)}
                        className="font-mono text-[#0D9488] hover:underline cursor-pointer"
                      >
                        Got p. {fail.topPage}
                      </button>
                    )}
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-[#0F172A] leading-[1.35]">
                    {fail.question}
                  </h3>
                  <p className="text-[13px] leading-[1.52] text-[#7F1D1D]">
                    {fail.reason}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] text-[12.5px] leading-[1.5] text-[#334155]">
                  <span className="font-semibold text-[#0F172A]">Next fix: </span>
                  {fail.fixSuggestion}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Full 25-Question Interactive Ledger */}
        <section aria-labelledby="ledger-heading" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 id="ledger-heading" className="font-display text-[19px] font-semibold text-[#0F172A]">
              All 25 test questions &amp; results
            </h2>

            <div className="flex items-center gap-1 p-1 rounded-md bg-[#E2E8F0] overflow-x-auto">
              {(
                [
                  { id: 'all', label: 'All (25)' },
                  { id: 'easy', label: 'Easy (10)' },
                  { id: 'hard', label: 'Hard (10)' },
                  { id: 'unanswerable', label: 'Unanswerable (5)' },
                  { id: 'failed', label: 'Failed' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterDiff(tab.id)}
                  className={`px-2.5 py-1 rounded text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    filterDiff === tab.id
                      ? 'bg-[#FFFFFF] text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#334155]">
                  <th className="py-2.5 px-3.5 font-semibold w-16">ID</th>
                  <th className="py-2.5 px-3.5 font-semibold">Question</th>
                  <th className="py-2.5 px-3.5 font-semibold whitespace-nowrap">Type</th>
                  <th className="py-2.5 px-3.5 font-semibold whitespace-nowrap">Expected</th>
                  <th className="py-2.5 px-3.5 font-semibold whitespace-nowrap">Retrieved</th>
                  <th className="py-2.5 px-3.5 font-semibold whitespace-nowrap">Result</th>
                  <th className="py-2.5 px-3.5 font-semibold text-right whitespace-nowrap">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredResults.map((r) => {
                  const isExp = expandedId === r.question.id;
                  return (
                    <Fragment key={r.question.id}>
                      <tr
                        onClick={() => setExpandedId(isExp ? null : r.question.id)}
                        className="hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-3.5 font-mono text-[12px] text-[#475569] tabular-nums">
                          {r.question.id}
                        </td>
                        <td className="py-3 px-3.5 text-[#0F172A] max-w-[440px]">
                          {r.question.question}
                        </td>
                        <td className="py-3 px-3.5 capitalize text-[#475569] whitespace-nowrap">
                          {r.question.difficulty}
                        </td>
                        <td className="py-3 px-3.5 font-mono text-[12px] tabular-nums text-[#475569] whitespace-nowrap">
                          {r.question.expectedPages.length > 0
                            ? `p. ${r.question.expectedPages.join(', ')}`
                            : 'None'}
                        </td>
                        <td className="py-3 px-3.5 font-mono text-[12px] tabular-nums whitespace-nowrap">
                          {r.abstained ? (
                            <span className="text-[#64748B]">Refused</span>
                          ) : (
                            <span className="text-[#0D9488]">
                              p. {r.retrievedPages.join(', ')}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          {r.passed ? (
                            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#15803D]">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Pass</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#B91C1C]">
                              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{r.hallucinated ? 'Hallucinated' : 'Fail'}</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3.5 font-mono text-[12px] tabular-nums text-right text-[#475569]">
                          {r.topScore.toFixed(1)}
                        </td>
                      </tr>
                      {isExp && (
                        <tr key={`${r.question.id}-detail`} className="bg-[#F8FAFC]">
                          <td colSpan={7} className="px-5 py-4 space-y-2.5 text-[13px]">
                            <p className="text-[#1E293B]">
                              <strong className="font-semibold text-[#0F172A]">Expected answer: </strong>
                              {r.question.groundTruthAnswer}
                            </p>
                            <p className="doc-prose text-[#475569]">
                              <strong className="font-sans font-semibold text-[#0F172A]">Top passage preview: </strong>
                              {r.citationPreview}
                            </p>
                            {r.failureReason && (
                              <p className="text-[#991B1B]">
                                <strong>Diagnostic: </strong>
                                {r.failureReason}
                              </p>
                            )}
                            <div className="pt-1 flex flex-wrap items-center gap-4">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onTestInAssistant(r.question.question);
                                }}
                                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0D9488] hover:underline cursor-pointer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Ask in Assistant</span>
                              </button>
                              {r.question.expectedPages[0] && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onJumpToPage(r.question.expectedPages[0]);
                                  }}
                                  className="text-[12.5px] font-medium text-[#334155] hover:text-[#0F172A] underline underline-offset-2 cursor-pointer"
                                >
                                  Open expected p. {r.question.expectedPages[0]}
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
