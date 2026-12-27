import { Fragment } from 'react';

interface CitationTextProps {
  text: string;
  activePage: number | null;
  onJumpToPage: (pageNumber: number) => void;
}

const CITATION_REGEX = /\[p\.\s*(\d+(?:\s*,\s*\d+)*)\]/gi;

export function CitationText({ text, activePage, onJumpToPage }: CitationTextProps) {
  const paragraphs = text.split(/\n{2,}/).filter((p) => p.trim().length > 0);

  return (
    <div className="space-y-2.5 text-[14.5px] leading-[1.62] text-[#27272A]">
      {paragraphs.map((para, pIdx) => {
        const lines = para.split('\n');
        return (
          <p key={pIdx} className="whitespace-pre-wrap">
            {lines.map((line, lIdx) => (
              <Fragment key={lIdx}>
                {renderLineWithCitations(line, activePage, onJumpToPage)}
                {lIdx < lines.length - 1 && <br />}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

function renderLineWithCitations(
  line: string,
  activePage: number | null,
  onJumpToPage: (pageNumber: number) => void,
) {
  const parts: (string | { page: number; label: string })[] = [];
  let lastIndex = 0;

  for (const match of line.matchAll(CITATION_REGEX)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      parts.push(line.slice(lastIndex, start));
    }
    const nums = match[1].split(',').map((n) => parseInt(n.trim(), 10)).filter((n) => !Number.isNaN(n));
    nums.forEach((page, i) => {
      parts.push({ page, label: `p. ${page}` });
      if (i < nums.length - 1) parts.push(' ');
    });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.map((part, idx) => {
    if (typeof part === 'string') {
      return <Fragment key={idx}>{part}</Fragment>;
    }
    const isActive = activePage === part.page;
    return (
      <button
        key={idx}
        type="button"
        onClick={() => onJumpToPage(part.page)}
        title={`Jump to page ${part.page}`}
        className={`inline-flex items-center align-baseline mx-0.5 px-1.5 py-[1px] rounded font-mono text-[11.5px] font-medium tabular-nums transition-colors cursor-pointer ${
          isActive
            ? 'bg-[#0D9488] text-[#FFFFFF]'
            : 'bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]'
        }`}
      >
        {part.label}
      </button>
    );
  });
}
