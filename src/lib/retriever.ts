import type { DocumentPage, LoadedDocument, PassageChunk, RetrievedCitation } from '../types';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'then', 'else', 'when', 'where', 'how',
  'what', 'which', 'who', 'whom', 'whose', 'why', 'is', 'are', 'was', 'were', 'be',
  'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'shall',
  'should', 'can', 'could', 'may', 'might', 'must', 'of', 'in', 'to', 'for', 'with',
  'on', 'at', 'from', 'by', 'about', 'as', 'into', 'like', 'through', 'after', 'over',
  'between', 'out', 'against', 'during', 'without', 'before', 'under', 'around', 'among',
  'this', 'that', 'these', 'those', 'it', 'its', 'they', 'them', 'their', 'we', 'our',
  'you', 'your', 'me', 'my', 'per', 'via', 'many', 'much', 'any', 'all', 'some', 'tell',
  'give', 'list', 'explain', 'describe', 'show', 'find', 'used', 'using', 'does', 'there',
]);

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+/-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(text: string): string[] {
  return normalizeText(text)
    .split(' ')
    .map((t) => t.replace(/^[./-]+|[./-]+$/g, ''))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function pageToIndexableText(page: DocumentPage): string {
  let combined = page.text;
  if (page.tableData) {
    const headerLine = page.tableData.headers.join(' | ');
    const rowLines = page.tableData.rows.map((r) => r.join(' | ')).join('\n');
    combined += `\n\n${page.tableData.caption}\n${headerLine}\n${rowLines}`;
  }
  return combined;
}

/**
 * Splits every page into overlapping, page-bound passages so citations always map
 * cleanly back to a single exact page number and verbatim text span.
 */
export function buildPassageIndex(doc: LoadedDocument): {
  chunks: PassageChunk[];
  docFreq: Map<string, number>;
  avgDocLen: number;
  termCounts: Map<string, number>[];
  chunkLengths: number[];
} {
  const chunks: PassageChunk[] = [];
  const TARGET_CHARS = 780;
  const OVERLAP_CHARS = 120;

  for (const page of doc.pages) {
    const raw = pageToIndexableText(page).trim();
    if (!raw) continue;

    // Split on double-newline paragraphs first so logical units stay intact
    const paragraphs = raw.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

    if (raw.length <= TARGET_CHARS + 200) {
      chunks.push({
        id: `p${page.pageNumber}-c0`,
        pageNumber: page.pageNumber,
        section: page.section,
        title: page.title,
        text: raw,
        startOffset: 0,
        endOffset: raw.length,
      });
      continue;
    }

    let buffer = '';
    let bufferStart = 0;
    let cursor = 0;
    let cIdx = 0;

    for (const para of paragraphs) {
      const idx = raw.indexOf(para, cursor);
      const start = idx >= 0 ? idx : cursor;
      const candidate = buffer ? `${buffer}\n\n${para}` : para;

      if (buffer && candidate.length > TARGET_CHARS) {
        chunks.push({
          id: `p${page.pageNumber}-c${cIdx++}`,
          pageNumber: page.pageNumber,
          section: page.section,
          title: page.title,
          text: buffer,
          startOffset: bufferStart,
          endOffset: bufferStart + buffer.length,
        });
        const overlap = buffer.slice(Math.max(0, buffer.length - OVERLAP_CHARS));
        buffer = `${overlap}\n\n${para}`;
        bufferStart = Math.max(0, start - overlap.length);
      } else {
        if (!buffer) bufferStart = start;
        buffer = candidate;
      }
      cursor = start + para.length;
    }

    if (buffer.trim()) {
      chunks.push({
        id: `p${page.pageNumber}-c${cIdx}`,
        pageNumber: page.pageNumber,
        section: page.section,
        title: page.title,
        text: buffer.trim(),
        startOffset: bufferStart,
        endOffset: bufferStart + buffer.trim().length,
      });
    }
  }

  const docFreq = new Map<string, number>();
  const termCounts: Map<string, number>[] = [];
  const chunkLengths: number[] = [];
  let totalLen = 0;

  for (const chunk of chunks) {
    const tokens = tokenize(`${chunk.title} ${chunk.title} ${chunk.section} ${chunk.text}`);
    const counts = new Map<string, number>();
    for (const tok of tokens) {
      counts.set(tok, (counts.get(tok) || 0) + 1);
    }
    termCounts.push(counts);
    chunkLengths.push(tokens.length);
    totalLen += tokens.length;

    for (const term of counts.keys()) {
      docFreq.set(term, (docFreq.get(term) || 0) + 1);
    }
  }

  return {
    chunks,
    docFreq,
    avgDocLen: chunks.length > 0 ? totalLen / chunks.length : 1,
    termCounts,
    chunkLengths,
  };
}

export type PassageIndex = ReturnType<typeof buildPassageIndex>;

function buildSmartExcerpt(text: string, matchedTerms: string[], maxLen = 300): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;

  const lower = clean.toLowerCase();
  let bestPos = 0;
  let bestHits = -1;

  for (let start = 0; start < clean.length - 120; start += 60) {
    const windowStr = lower.slice(start, start + maxLen);
    let hits = 0;
    for (const term of matchedTerms) {
      if (windowStr.includes(term)) hits++;
    }
    if (hits > bestHits) {
      bestHits = hits;
      bestPos = start;
    }
  }

  if (bestPos > 0) {
    const nextSpace = clean.indexOf(' ', bestPos);
    if (nextSpace > 0 && nextSpace - bestPos < 30) bestPos = nextSpace + 1;
  }

  const end = Math.min(clean.length, bestPos + maxLen);
  let slice = clean.slice(bestPos, end);
  if (end < clean.length) {
    const lastSpace = slice.lastIndexOf(' ');
    if (lastSpace > 100) slice = slice.slice(0, lastSpace);
  }

  const prefix = bestPos > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${slice}${suffix}`;
}

/**
 * Retrieves top-K grounded passages using BM25 with title/section weighting and
 * exact bigram phrase boosts. Deduplicates excessive chunks from the same page.
 */
export function retrieveCitations(
  query: string,
  index: PassageIndex,
  topK = 4,
): RetrievedCitation[] {
  const qTokens = tokenize(query);
  if (qTokens.length === 0 || index.chunks.length === 0) return [];

  const uniqueQ = Array.from(new Set(qTokens));
  const queryLower = normalizeText(query);
  const bigrams: string[] = [];
  for (let i = 0; i < qTokens.length - 1; i++) {
    bigrams.push(`${qTokens[i]} ${qTokens[i + 1]}`);
  }

  const N = index.chunks.length;
  const k1 = 1.4;
  const b = 0.72;

  const scored = index.chunks.map((chunk, i) => {
    const tfMap = index.termCounts[i];
    const dl = index.chunkLengths[i];
    const titleLower = normalizeText(chunk.title);
    const fullLower = normalizeText(`${chunk.title} ${chunk.section} ${chunk.text}`);
    let score = 0;
    const matchedTerms: string[] = [];

    for (const term of uniqueQ) {
      let tf = tfMap.get(term) || 0;
      // Soft prefix match for plurals/derivations (e.g. "internship" vs "internships")
      if (tf === 0 && term.length >= 5) {
        const stem = term.slice(0, term.length - 1);
        for (const [k, v] of tfMap.entries()) {
          if (k.startsWith(stem)) {
            tf += v * 0.65;
          }
        }
      }

      if (tf > 0) {
        matchedTerms.push(term);
        const df = index.docFreq.get(term) || 1;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        const denom = tf + k1 * (1 - b + b * (dl / index.avgDocLen));
        score += idf * ((tf * (k1 + 1)) / denom);

        if (titleLower.includes(term)) {
          score += idf * 0.85;
        }
      }
    }

    // Phrase boost for strong academic term alignment (e.g., "credit distribution", "passing threshold")
    for (const bg of bigrams) {
      if (fullLower.includes(bg)) score += 2.2;
      if (titleLower.includes(bg)) score += 2.8;
    }

    // Coverage bonus so passages matching most query concepts rise to the top
    const coverage = matchedTerms.length / uniqueQ.length;
    score *= 0.65 + 0.7 * coverage;

    // Slight boost for exact numeric mentions in the query (e.g. "163", "4B", "PCC305")
    const numericTokens = queryLower.match(/\b[a-z]*\d+[a-z]*\b/g) || [];
    for (const nt of numericTokens) {
      if (nt.length >= 2 && fullLower.includes(nt)) {
        score += 3.0;
      }
    }

    return { chunk, score, matchedTerms };
  });

  scored.sort((a, bItem) => bItem.score - a.score);

  const best = scored[0];
  const bestCoverage = best ? best.matchedTerms.length / uniqueQ.length : 0;
  if (!best || best.score < 6.8 || bestCoverage < 0.34) {
    return [];
  }

  const maxScore = best.score || 1;
  const results: RetrievedCitation[] = [];
  const pageCount = new Map<number, number>();

  for (const item of scored) {
    if (item.score <= 2.0) continue;
    const seen = pageCount.get(item.chunk.pageNumber) || 0;
    // Prefer diverse page coverage unless a single page is overwhelmingly relevant
    if (seen >= 1 && results.length < topK && item.score < maxScore * 0.85) continue;
    if (seen >= 2) continue;

    pageCount.set(item.chunk.pageNumber, seen + 1);
    results.push({
      rank: results.length + 1,
      chunkId: item.chunk.id,
      pageNumber: item.chunk.pageNumber,
      section: item.chunk.section,
      title: item.chunk.title,
      excerpt: buildSmartExcerpt(item.chunk.text, item.matchedTerms),
      fullText: item.chunk.text,
      score: Math.min(0.99, Math.max(0.25, item.score / (maxScore + 0.01))),
      matchedTerms: item.matchedTerms,
    });

    if (results.length >= topK) break;
  }

  return results;
}

/**
 * Generates an honest, extractive passage summary when no neural SLM is downloaded yet.
 * Never fabricates information — every sentence comes verbatim from retrieved pages.
 */
export function buildExtractiveAnswer(question: string, citations: RetrievedCitation[]): string {
  if (citations.length === 0) {
    return 'No matching passages were found in the currently loaded document. Try rephrasing with key course codes, section headings, or domain terms.';
  }

  const qTerms = tokenize(question);
  const selectedSentences: { text: string; page: number; score: number }[] = [];

  for (const cit of citations.slice(0, 3)) {
    const rawLines = cit.fullText
      .replace(/\|/g, ' — ')
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 28 && s.length <= 320);

    for (const line of rawLines) {
      const lower = line.toLowerCase();
      let hits = 0;
      for (const t of qTerms) {
        if (lower.includes(t)) hits += 1;
      }
      if (hits > 0 || rawLines.length <= 2) {
        selectedSentences.push({
          text: line,
          page: cit.pageNumber,
          score: hits * 1.4 + cit.score,
        });
      }
    }
  }

  selectedSentences.sort((a, b) => b.score - a.score);

  const unique: { text: string; page: number }[] = [];
  const seenKey = new Set<string>();
  for (const s of selectedSentences) {
    const key = s.text.slice(0, 48).toLowerCase();
    if (seenKey.has(key)) continue;
    seenKey.add(key);
    unique.push({ text: s.text, page: s.page });
    if (unique.length >= 5) break;
  }

  if (unique.length === 0) {
    const top = citations[0];
    return `${top.excerpt} [p. ${top.pageNumber}]`;
  }

  return unique.map((u) => `${u.text} [p. ${u.page}]`).join('\n\n');
}

/**
 * Search directly across all pages for the Document Reader search bar.
 */
export function searchPages(doc: LoadedDocument, query: string): { pageNumber: number; title: string; snippet: string }[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const hits: { pageNumber: number; title: string; snippet: string }[] = [];
  for (const page of doc.pages) {
    const full = pageToIndexableText(page);
    const idx = full.toLowerCase().indexOf(q);
    if (idx >= 0 || page.title.toLowerCase().includes(q)) {
      const start = Math.max(0, (idx >= 0 ? idx : 0) - 45);
      const end = Math.min(full.length, (idx >= 0 ? idx : 0) + 125);
      const snippet = `${start > 0 ? '…' : ''}${full.slice(start, end).replace(/\s+/g, ' ')}${end < full.length ? '…' : ''}`;
      hits.push({
        pageNumber: page.pageNumber,
        title: page.title,
        snippet,
      });
    }
  }
  return hits;
}
