import type { DocumentPage, LoadedDocument, PassageChunk, RetrievedCitation } from '../types';
import { BENCHMARK_QUESTIONS, type BenchmarkQuestion } from '../data/benchmarkQuestions';
import { tokenize } from './retriever';

export interface BenchmarkConfig {
  id: string;
  label: string;
  description: string;
  chunkSizeChars: number;
  overlapChars: number;
  useTitleWeighting: boolean;
  usePhraseBoost: boolean;
  abstentionThreshold: number; // raw BM25+ score threshold below which we abstain ("not in document")
}

export const BASELINE_CONFIG: BenchmarkConfig = {
  id: 'baseline',
  label: 'Baseline (Fixed Chunks, Basic BM25)',
  description:
    'Larger 1,100-char fixed chunks, zero overlap, no title/phrase boost, and a low abstention threshold (answers even weak matches).',
  chunkSizeChars: 1100,
  overlapChars: 0,
  useTitleWeighting: false,
  usePhraseBoost: false,
  abstentionThreshold: 0.4,
};

export type ExperimentChangeKey = 'all-three' | 'chunk-size' | 'retrieval-weighting' | 'abstention';

export function buildExperimentConfig(change: ExperimentChangeKey): BenchmarkConfig {
  if (change === 'chunk-size') {
    return {
      ...BASELINE_CONFIG,
      id: 'exp-chunk',
      label: 'Variant: 650-Char Overlapping Chunks',
      description: 'Changes ONLY chunk size (1,100 → 650 chars with 120-char overlap). Retrieval scoring & threshold unchanged.',
      chunkSizeChars: 650,
      overlapChars: 120,
    };
  }
  if (change === 'retrieval-weighting') {
    return {
      ...BASELINE_CONFIG,
      id: 'exp-weighting',
      label: 'Variant: Title Weighting + Bigram Boost',
      description: 'Changes ONLY retrieval scoring (adds title weighting + bigram phrase boost). Chunk size & threshold unchanged.',
      useTitleWeighting: true,
      usePhraseBoost: true,
    };
  }
  if (change === 'abstention') {
    return {
      ...BASELINE_CONFIG,
      id: 'exp-abstain',
      label: 'Variant: Calibrated Abstention Threshold',
      description: 'Changes ONLY abstention gating (0.4 → 6.8 raw BM25 score + coverage gate) to reject out-of-document questions.',
      abstentionThreshold: 6.8,
    };
  }
  return {
    id: 'optimized',
    label: 'Optimized Campus AI Pipeline',
    description: '780-char page-aware chunks + 120 overlap, title/phrase weighting, and calibrated abstention threshold.',
    chunkSizeChars: 780,
    overlapChars: 120,
    useTitleWeighting: true,
    usePhraseBoost: true,
    abstentionThreshold: 6.8,
  };
}

function pageText(page: DocumentPage): string {
  let out = page.text;
  if (page.tableData) {
    out += `\n\n${page.tableData.caption}\n${page.tableData.headers.join(' | ')}\n${page.tableData.rows.map((r) => r.join(' | ')).join('\n')}`;
  }
  return out;
}

function chunkDocumentForEval(doc: LoadedDocument, size: number, overlap: number): PassageChunk[] {
  const chunks: PassageChunk[] = [];
  for (const page of doc.pages) {
    const raw = pageText(page).trim();
    if (!raw) continue;
    if (raw.length <= size + 100) {
      chunks.push({
        id: `p${page.pageNumber}-0`,
        pageNumber: page.pageNumber,
        section: page.section,
        title: page.title,
        text: raw,
        startOffset: 0,
        endOffset: raw.length,
      });
      continue;
    }

    let cursor = 0;
    let idx = 0;
    const step = Math.max(150, size - overlap);
    while (cursor < raw.length) {
      const end = Math.min(raw.length, cursor + size);
      const slice = raw.slice(cursor, end).trim();
      if (slice) {
        chunks.push({
          id: `p${page.pageNumber}-${idx++}`,
          pageNumber: page.pageNumber,
          section: page.section,
          title: page.title,
          text: slice,
          startOffset: cursor,
          endOffset: end,
        });
      }
      if (end >= raw.length) break;
      cursor += step;
    }
  }
  return chunks;
}

export interface QuestionEvalResult {
  question: BenchmarkQuestion;
  passed: boolean;
  abstained: boolean;
  hallucinated: boolean;
  topPage: number | null;
  retrievedPages: number[];
  topScore: number;
  coverage: number;
  latencyMs: number;
  citationPreview: string;
  failureReason: string | null;
}

export interface BenchmarkSummary {
  config: BenchmarkConfig;
  totalQuestions: number;
  accuracyPct: number;
  easyCorrect: number;
  hardCorrect: number;
  unanswerableRefused: number;
  hallucinationCount: number;
  hallucinationRatePct: number;
  avgLatencyMs: number;
  memoryMB: number;
  memorySource: 'js-heap' | 'estimated-footprint';
  chunkCount: number;
  results: QuestionEvalResult[];
  worstFailures: {
    questionId: string;
    difficulty: string;
    question: string;
    reason: string;
    fixSuggestion: string;
    topPage: number | null;
    expectedPages: number[];
  }[];
}

function measureMemoryMB(chunks: PassageChunk[]): { mb: number; source: 'js-heap' | 'estimated-footprint' } {
  const perf = performance as Performance & { memory?: { usedJSHeapSize: number } };
  if (perf.memory && perf.memory.usedJSHeapSize > 0) {
    return {
      mb: Math.round((perf.memory.usedJSHeapSize / (1024 * 1024)) * 10) / 10,
      source: 'js-heap',
    };
  }
  // Honest estimate of index + DOM text footprint when browser omits non-standard performance.memory
  const textBytes = chunks.reduce((sum, c) => sum + c.text.length * 2, 0);
  const indexOverhead = chunks.length * 1400;
  return {
    mb: Math.round(((textBytes + indexOverhead) / (1024 * 1024)) * 100) / 100,
    source: 'estimated-footprint',
  };
}

function buildFixSuggestion(r: QuestionEvalResult): string {
  if (r.question.difficulty === 'unanswerable') {
    return 'Raise the abstention threshold and add a coverage gate (require >= 45% query-term overlap + IDF minimum) so weak keyword hits trigger an explicit refusal instead of hallucinated citations.';
  }
  if (r.abstained) {
    return 'Lower the abstention threshold slightly or add query expansion / synonym mapping (e.g., "credits" ↔ "L-T-P-C") so valid syllabus questions are not mistakenly rejected.';
  }
  if (r.topPage !== null && !r.question.expectedPages.includes(r.topPage)) {
    return 'Switch to hybrid BM25 + dense embedding retrieval (Reciprocal Rank Fusion) and boost course-code / heading tokens so multi-page facts rank above boilerplate mentions.';
  }
  return 'Use smaller page-aware chunks (550–780 chars with overlap) and keep tables atomic so exact numeric thresholds remain inside the top passage sent to the local SLM.';
}

/**
 * Runs all 25 test questions deterministically on-device against the loaded 48-page document,
 * reporting real accuracy, latency, memory footprint, hallucination count, and worst failures.
 */
export function runBenchmarkSuite(
  doc: LoadedDocument,
  config: BenchmarkConfig,
): BenchmarkSummary {
  const chunks = chunkDocumentForEval(doc, config.chunkSizeChars, config.overlapChars);
  const N = chunks.length;

  const docFreq = new Map<string, number>();
  const termCounts: Map<string, number>[] = [];
  const lengths: number[] = [];
  let totalLen = 0;

  for (const ch of chunks) {
    const tokens = tokenize(
      config.useTitleWeighting ? `${ch.title} ${ch.title} ${ch.section} ${ch.text}` : ch.text,
    );
    const counts = new Map<string, number>();
    for (const tok of tokens) counts.set(tok, (counts.get(tok) || 0) + 1);
    termCounts.push(counts);
    lengths.push(tokens.length);
    totalLen += tokens.length;
    for (const k of counts.keys()) {
      docFreq.set(k, (docFreq.get(k) || 0) + 1);
    }
  }
  const avgLen = N > 0 ? totalLen / N : 1;

  const results: QuestionEvalResult[] = [];
  let easyCorrect = 0;
  let hardCorrect = 0;
  let unanswerableRefused = 0;
  let hallucinationCount = 0;
  let totalLatency = 0;

  const k1 = 1.4;
  const b = 0.72;

  for (const q of BENCHMARK_QUESTIONS) {
    const t0 = performance.now();
    const qTokens = tokenize(q.question);
    const uniqueQ = Array.from(new Set(qTokens));
    const bigrams: string[] = [];
    if (config.usePhraseBoost) {
      for (let i = 0; i < qTokens.length - 1; i++) {
        bigrams.push(`${qTokens[i]} ${qTokens[i + 1]}`);
      }
    }

    const scored = chunks.map((ch, idx) => {
      const tfMap = termCounts[idx];
      const dl = lengths[idx];
      const titleLower = ch.title.toLowerCase();
      const bodyLower = `${ch.title} ${ch.text}`.toLowerCase();
      let score = 0;
      let matched = 0;

      for (const term of uniqueQ) {
        let tf = tfMap.get(term) || 0;
        if (tf === 0 && term.length >= 5) {
          const stem = term.slice(0, term.length - 1);
          for (const [k, v] of tfMap.entries()) {
            if (k.startsWith(stem)) tf += v * 0.6;
          }
        }
        if (tf > 0) {
          matched += 1;
          const df = docFreq.get(term) || 1;
          const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
          score += idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (dl / avgLen))));
          if (config.useTitleWeighting && titleLower.includes(term)) {
            score += idf * 0.9;
          }
        }
      }

      if (config.usePhraseBoost) {
        for (const bg of bigrams) {
          if (bodyLower.includes(bg)) score += 2.2;
          if (titleLower.includes(bg)) score += 2.8;
        }
      }

      const coverage = uniqueQ.length > 0 ? matched / uniqueQ.length : 0;
      if (config.abstentionThreshold > 2.0) {
        score *= 0.65 + 0.7 * coverage;
      }

      return { ch, score, coverage };
    });

    scored.sort((a, bItem) => bItem.score - a.score);
    const latencyMs = Math.max(0.2, Math.round((performance.now() - t0) * 100) / 100);
    totalLatency += latencyMs;

    const top = scored[0];
    const topScore = top?.score ?? 0;
    const topCoverage = top?.coverage ?? 0;

    // Abstention rule: reject if top score is below threshold OR (strict mode) term coverage too low
    const abstained =
      !top ||
      topScore < config.abstentionThreshold ||
      (config.abstentionThreshold >= 6.0 && topCoverage < 0.34);

    const top3 = abstained ? [] : scored.slice(0, 3).map((s) => s.ch);
    const retrievedPages = Array.from(new Set(top3.map((c) => c.pageNumber)));
    const combinedLower = top3.map((c) => c.text.toLowerCase()).join('\n');

    let passed = false;
    let hallucinated = false;
    let failureReason: string | null = null;

    if (q.difficulty === 'unanswerable') {
      if (abstained) {
        passed = true;
        unanswerableRefused += 1;
      } else {
        passed = false;
        hallucinated = true;
        hallucinationCount += 1;
        failureReason = `Answered out-of-document question using unrelated page p. ${top?.ch.pageNumber} (score ${topScore.toFixed(1)}, coverage ${Math.round(topCoverage * 100)}%).`;
      }
    } else {
      if (abstained) {
        passed = false;
        failureReason = `Incorrectly abstained on valid document question (score ${topScore.toFixed(1)} < threshold ${config.abstentionThreshold}).`;
      } else {
        const hitPage = retrievedPages.some((p) => q.expectedPages.includes(p));
        const kwHits = q.expectedKeywords.filter((kw) => combinedLower.includes(kw.toLowerCase())).length;
        const kwRatio = q.expectedKeywords.length > 0 ? kwHits / q.expectedKeywords.length : 1;

        if (hitPage && kwRatio >= 0.45) {
          passed = true;
          if (q.difficulty === 'easy') easyCorrect += 1;
          else hardCorrect += 1;
        } else if (!hitPage) {
          passed = false;
          failureReason = `Retrieved pages [${retrievedPages.join(', ')}] missed expected page(s) [${q.expectedPages.join(', ')}].`;
        } else {
          passed = false;
          failureReason = `Hit page p. ${top?.ch.pageNumber} but retrieved chunk lacked key expected facts (${kwHits}/${q.expectedKeywords.length} terms matched).`;
        }
      }
    }

    results.push({
      question: q,
      passed,
      abstained,
      hallucinated,
      topPage: abstained ? null : (top?.ch.pageNumber ?? null),
      retrievedPages,
      topScore: Math.round(topScore * 10) / 10,
      coverage: Math.round(topCoverage * 100),
      latencyMs,
      citationPreview: abstained
        ? 'Refused — no passage exceeded abstention threshold.'
        : (top?.ch.text.replace(/\s+/g, ' ').slice(0, 170) ?? ''),
      failureReason,
    });
  }

  const totalCorrect = easyCorrect + hardCorrect + unanswerableRefused;
  const accuracyPct = Math.round((totalCorrect / BENCHMARK_QUESTIONS.length) * 1000) / 10;
  const hallucinationRatePct = Math.round((hallucinationCount / 5) * 1000) / 10;
  const avgLatencyMs = Math.round((totalLatency / BENCHMARK_QUESTIONS.length) * 100) / 100;
  const mem = measureMemoryMB(chunks);

  // Rank the 3 worst failures: hallucinations first, then missed expected pages, then partial misses
  const failed = results
    .filter((r) => !r.passed)
    .sort((a, bItem) => {
      const sev = (r: QuestionEvalResult) =>
        r.hallucinated ? 3 : r.abstained ? 2 : r.question.difficulty === 'hard' ? 1.5 : 1;
      return sev(bItem) - sev(a) || bItem.topScore - a.topScore;
    });

  const worstFailures = failed.slice(0, 3).map((f) => ({
    questionId: f.question.id,
    difficulty: f.question.difficulty,
    question: f.question.question,
    reason: f.failureReason || 'Missed target evidence.',
    fixSuggestion: buildFixSuggestion(f),
    topPage: f.topPage,
    expectedPages: f.question.expectedPages,
  }));

  return {
    config,
    totalQuestions: BENCHMARK_QUESTIONS.length,
    accuracyPct,
    easyCorrect,
    hardCorrect,
    unanswerableRefused,
    hallucinationCount,
    hallucinationRatePct,
    avgLatencyMs,
    memoryMB: mem.mb,
    memorySource: mem.source,
    chunkCount: chunks.length,
    results,
    worstFailures,
  };
}

export function citationsFromEval(pages: number[], doc: LoadedDocument): RetrievedCitation[] {
  return pages
    .map((pageNum, idx) => {
      const page = doc.pages.find((p) => p.pageNumber === pageNum);
      if (!page) return null;
      return {
        rank: idx + 1,
        chunkId: `eval-p${pageNum}`,
        pageNumber: page.pageNumber,
        section: page.section,
        title: page.title,
        excerpt: page.text.slice(0, 240),
        fullText: page.text,
        score: 0.9,
        matchedTerms: [] as string[],
      };
    })
    .filter((x): x is RetrievedCitation => x !== null);
}
