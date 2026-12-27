import { Upload } from 'lucide-react';
import type { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onTriggerUpload: () => void;
  isParsingPdf: boolean;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'assistant', label: 'Assistant' },
  { id: 'document', label: 'Document' },
  { id: 'evaluate', label: 'Evaluate' },
  { id: 'universities', label: 'Universities' },
  { id: 'model', label: 'Local Model' },
];

export function Header({
  activeTab,
  onSelectTab,
  onTriggerUpload,
  isParsingPdf,
}: HeaderProps) {
  return (
    <header className="h-14 shrink-0 bg-[#FFFFFF] border-b border-[#E4E4E0] px-5 lg:px-7 flex items-center justify-between gap-8">
      {/* Zone 1: Single text element wordmark */}
      <button
        type="button"
        onClick={() => onSelectTab('assistant')}
        className="font-display text-[19px] font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer"
      >
        LocalDoc
      </button>

      {/* Zone 2: Clean single-line navigation links */}
      <nav aria-label="Workspace sections" className="flex items-center gap-5 sm:gap-7 overflow-x-auto min-w-0">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative py-4 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#1D4ED8]'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#1D4ED8]"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: One primary action */}
      <button
        type="button"
        onClick={onTriggerUpload}
        disabled={isParsingPdf}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#18181B] text-[#FFFFFF] text-[13px] font-medium hover:bg-[#27272A] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{isParsingPdf ? 'Reading PDF…' : 'Upload PDF'}</span>
      </button>
    </header>
  );
}
