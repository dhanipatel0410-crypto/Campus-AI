import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  List,
  Search,
  X,
} from 'lucide-react';
import type { LoadedDocument, RetrievedCitation } from '../types';
import { searchPages } from '../lib/retriever';

interface DocumentViewerProps {
  document: LoadedDocument;
  currentPage: number;
  onPageChange: (page: number) => void;
  activeCitation: RetrievedCitation | null;
  allActiveTerms: string[];
  compactHeader?: boolean;
}

function highlightText(text: string, terms: string[], isActivePassage: boolean) {
  const cleanTerms = Array.from(
    new Set(
      terms
        .map((t) => t.trim())
        .filter((t) => t.length >= 3),
    ),
  ).sort((a, b) => b.length - a.length);

  if (cleanTerms.length === 0) return text;

  const escaped = cleanTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const segments = text.split(regex);
  const termSet = new Set(cleanTerms.map((t) => t.toLowerCase()));

  return segments.map((seg, i) =>
    termSet.has(seg.toLowerCase()) ? (
      <mark
        key={i}
        className={isActivePassage ? 'citation-mark citation-mark-active' : 'citation-mark'}
      >
        {seg}
      </mark>
    ) : (
      <span key={i}>{seg}</span>
    ),
  );
}

export function DocumentViewer({
  document,
  currentPage,
  onPageChange,
  activeCitation,
  allActiveTerms,
  compactHeader = false,
}: DocumentViewerProps) {
  const [pageInput, setPageInput] = useState(String(currentPage));
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tocOpen, setTocOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPageInput(String(currentPage));
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, document.id]);

  const pageData = document.pages[currentPage - 1] ?? document.pages[0];

  const searchResults = useMemo(
    () => searchPages(document, searchQuery),
    [document, searchQuery],
  );

  const groupedToc = useMemo(() => {
    const groups: { section: string; pages: { pageNumber: number; title: string }[] }[] = [];
    for (const p of document.pages) {
      let group = groups.find((g) => g.section === p.section);
      if (!group) {
        group = { section: p.section, pages: [] };
        groups.push(group);
      }
      group.pages.push({ pageNumber: p.pageNumber, title: p.title });
    }
    return groups;
  }, [document.pages]);

  const isCitedPage = activeCitation?.pageNumber === pageData?.pageNumber;
  const highlightTerms = useMemo(() => {
    const base = isCitedPage ? activeCitation?.matchedTerms ?? [] : allActiveTerms;
    if (searchQuery.trim().length >= 3) {
      return [...base, searchQuery.trim()];
    }
    return base;
  }, [isCitedPage, activeCitation, allActiveTerms, searchQuery]);

  const handlePageJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(pageInput, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(1, Math.min(document.totalPages, parsed));
      onPageChange(clamped);
      setPageInput(String(clamped));
    } else {
      setPageInput(String(currentPage));
    }
  };

  if (!pageData) return null;

  const paragraphs = pageData.text.split(/\n{2,}/).filter((p) => p.trim().length > 0);

  return (
    <section
      aria-label="Document reader"
      className="flex flex-col h-full min-h-0 overflow-hidden bg-[#EFEFEA]"
    >
      {/* Reader toolbar */}
      <div className="shrink-0 h-12 bg-[#FAF9F6] border-b border-[#E4E4E0] px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              setTocOpen((v) => !v);
              setSearchOpen(false);
            }}
            aria-label="Toggle table of contents"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              tocOpen
                ? 'bg-[#18181B] text-[#FFFFFF]'
                : 'text-[#3F3F46] hover:bg-[#E7E7E2]'
            }`}
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Contents</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setTocOpen(false);
            }}
            aria-label="Search document"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              searchOpen
                ? 'bg-[#18181B] text-[#FFFFFF]'
                : 'text-[#3F3F46] hover:bg-[#E7E7E2]'
            }`}
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Find</span>
          </button>
          {!compactHeader && (
            <span className="hidden xl:inline text-[12px] text-[#71717A] truncate ml-2">
              {document.title}
            </span>
          )}
        </div>

        {/* Page navigation */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage <= 1}
            aria-label="Previous page"
            className="p-1.5 rounded text-[#3F3F46] hover:bg-[#E7E7E2] disabled:opacity-35 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <form onSubmit={handlePageJumpSubmit} className="flex items-center gap-1.5">
            <input
              type="text"
              inputMode="numeric"
              aria-label="Current page number"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={handlePageJumpSubmit}
              className="w-11 h-7 text-center text-[12.5px] font-mono tabular-nums bg-[#FFFFFF] border border-[#D4D4CF] rounded text-[#18181B] focus:border-[#1D4ED8] focus:outline-none"
            />
            <span className="text-[12.5px] font-mono tabular-nums text-[#52525B] whitespace-nowrap">
              / {document.totalPages}
            </span>
          </form>
          <button
            type="button"
            onClick={() => onPageChange(Math.min(document.totalPages, currentPage + 1))}
            disabled={currentPage >= document.totalPages}
            aria-label="Next page"
            className="p-1.5 rounded text-[#3F3F46] hover:bg-[#E7E7E2] disabled:opacity-35 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Collapsible search drawer */}
      {searchOpen && (
        <div className="shrink-0 bg-[#FFFFFF] border-b border-[#E4E4E0] px-4 py-3 space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across all pages (e.g. credits, RAG, Qwen, attendance)…"
                className="w-full h-9 pl-8 pr-8 text-[13px] bg-[#F7F7F5] border border-[#E4E4E0] rounded-md text-[#18181B] placeholder:text-[#71717A] focus:bg-[#FFFFFF] focus:border-[#1D4ED8] focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#18181B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="text-[12.5px] font-medium text-[#52525B] hover:text-[#18181B] px-2 py-1.5 cursor-pointer"
            >
              Close
            </button>
          </div>
          {searchQuery.trim().length >= 2 && (
            <div className="max-h-48 overflow-y-auto workbench-scroll divide-y divide-[#EFEFEA]">
              {searchResults.length === 0 ? (
                <p className="text-[12.5px] text-[#71717A] py-2">
                  No pages match “{searchQuery}”.
                </p>
              ) : (
                searchResults.map((hit) => (
                  <button
                    key={hit.pageNumber}
                    type="button"
                    onClick={() => {
                      onPageChange(hit.pageNumber);
                      setSearchOpen(false);
                    }}
                    className="w-full text-left py-2 px-1 hover:bg-[#F7F7F5] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-[12.5px]">
                      <span className="font-medium text-[#18181B] truncate">{hit.title}</span>
                      <span className="font-mono text-[11.5px] tabular-nums text-[#1D4ED8] shrink-0">
                        p. {hit.pageNumber}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#52525B] line-clamp-1 mt-0.5">{hit.snippet}</p>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* Collapsible table of contents drawer */}
      {tocOpen && (
        <div className="shrink-0 max-h-72 overflow-y-auto workbench-scroll bg-[#FFFFFF] border-b border-[#E4E4E0] px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[13px] font-semibold text-[#18181B]">
              Document Contents · {document.totalPages} pages
            </h3>
            <button
              type="button"
              onClick={() => setTocOpen(false)}
              aria-label="Close contents"
              className="text-[#71717A] hover:text-[#18181B] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {groupedToc.map((group) => (
              <div key={group.section}>
                <p className="text-[11.5px] font-medium text-[#71717A] mb-1">
                  {group.section}
                </p>
                <div className="divide-y divide-[#F4F4F0]">
                  {group.pages.map((entry) => {
                    const active = entry.pageNumber === currentPage;
                    return (
                      <button
                        key={entry.pageNumber}
                        type="button"
                        onClick={() => {
                          onPageChange(entry.pageNumber);
                          setTocOpen(false);
                        }}
                        className={`w-full flex items-baseline justify-between gap-3 py-1.5 px-2 text-left text-[12.5px] rounded transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                            : 'text-[#3F3F46] hover:bg-[#F7F7F5]'
                        }`}
                      >
                        <span className="truncate">{entry.title}</span>
                        <span className="font-mono text-[11px] tabular-nums shrink-0 opacity-80">
                          {entry.pageNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active citation banner (shown when inspecting a cited passage) */}
      {isCitedPage && activeCitation && (
        <div className="shrink-0 bg-[#FFFBEB] border-b border-[#FDE68A] px-5 py-2 flex items-center justify-between gap-3 text-[12.5px] text-[#78350F]">
          <span className="truncate">
            Viewing cited passage #{activeCitation.rank} from page{' '}
            <strong className="font-mono tabular-nums">{activeCitation.pageNumber}</strong>
            {activeCitation.matchedTerms.length > 0 && (
              <>
                {' '}
                · Highlighted terms: {activeCitation.matchedTerms.slice(0, 4).join(', ')}
              </>
            )}
          </span>
          <span className="font-mono text-[11.5px] tabular-nums shrink-0">
            {Math.round(activeCitation.score * 100)}% match
          </span>
        </div>
      )}

      {/* Paper sheet viewport */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain workbench-scroll p-5 lg:p-7"
      >
        <article className="max-w-[740px] mx-auto bg-[#FFFFFF] border border-[#E2E2DC] rounded-[4px] shadow-[0_1px_3px_rgba(24,24,27,0.04)] px-7 py-9 sm:px-11 sm:py-11 min-h-[540px] flex flex-col justify-between">
          <div>
            {/* Running page header */}
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#ECECE6] text-[12px] text-[#71717A]">
              <span className="truncate">{pageData.section}</span>
              <span className="font-mono tabular-nums shrink-0">
                Page {pageData.pageNumber} of {document.totalPages}
              </span>
            </div>

            <h2 className="font-display text-[22px] sm:text-[25px] font-semibold tracking-tight text-[#18181B] leading-[1.22] mb-6 [text-wrap:balance]">
              {pageData.title}
            </h2>

            {/* Page body text rendered in textbook serif */}
            <div className="doc-prose space-y-4 text-[15.5px] leading-[1.72] text-[#27272A]">
              {paragraphs.map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {highlightText(para, highlightTerms, Boolean(isCitedPage))}
                </p>
              ))}
            </div>

            {/* Structured academic table if present on this page */}
            {pageData.tableData && (
              <div className="mt-7 overflow-x-auto">
                <p className="text-[12.5px] font-medium text-[#3F3F46] mb-2.5">
                  {pageData.tableData.caption}
                </p>
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-y border-[#D4D4CF] bg-[#FAF9F6]">
                      {pageData.tableData.headers.map((header) => (
                        <th
                          key={header}
                          className="py-2 px-3 font-semibold text-[#18181B] whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECECE6]">
                    {pageData.tableData.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#FAF9F6]">
                        {row.map((cell, cIdx) => {
                          const isNumeric = /^[\d.,%–\-+ ]+$/.test(cell.trim());
                          return (
                            <td
                              key={cIdx}
                              className={`py-2 px-3 text-[#27272A] ${
                                isNumeric ? 'font-mono text-[12px] tabular-nums whitespace-nowrap' : ''
                              }`}
                            >
                              {highlightText(cell, highlightTerms, Boolean(isCitedPage))}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Running page footer */}
          <div className="mt-10 pt-4 border-t border-[#ECECE6] flex items-center justify-between text-[11.5px] text-[#71717A]">
            <span className="truncate pr-4">{document.title}</span>
            <span className="font-mono tabular-nums shrink-0">{pageData.pageNumber}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
