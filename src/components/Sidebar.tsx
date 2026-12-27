import {
  BarChart3,
  BookOpen,
  Building2,
  Cpu,
  Home,
  Menu,
  MessageSquareText,
  Upload,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onTriggerUpload: () => void;
  isParsingPdf: boolean;
  documentTitle: string;
  totalPages: number;
  modelShortName: string;
  modelReady: boolean;
}

const NAV_ITEMS: {
  id: ActiveTab;
  label: string;
  hint: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Overview', hint: 'Dashboard', icon: Home },
  { id: 'assistant', label: 'Ask Document', hint: 'Part A', icon: MessageSquareText },
  { id: 'document', label: 'Read Pages', hint: '48p PDF', icon: BookOpen },
  { id: 'evaluate', label: 'Test Accuracy', hint: 'Part B', icon: BarChart3 },
  { id: 'universities', label: 'Universities', hint: 'Part C', icon: Building2 },
  { id: 'model', label: 'Local AI Model', hint: '<4B SLM', icon: Cpu },
];

export function Sidebar({
  activeTab,
  onSelectTab,
  onTriggerUpload,
  isParsingPdf,
  documentTitle,
  totalPages,
  modelShortName,
  modelReady,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: ActiveTab) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  const renderContent = () => (
    <div className="flex flex-col h-full bg-[#0F172A] text-[#E2E8F0]">
      {/* Brand mark */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#1E293B] shrink-0">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-[#0D9488] text-[#FFFFFF] flex items-center justify-center font-display font-bold text-[15px]"
          >
            C
          </span>
          <span className="font-display text-[19px] font-semibold tracking-tight text-[#FFFFFF] whitespace-nowrap">
            Campus AI
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className="lg:hidden p-1.5 rounded-md text-[#94A3B8] hover:text-[#FFFFFF] hover:bg-[#1E293B] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation items */}
      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto sidebar-scroll px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0D9488] text-[#FFFFFF]'
                  : 'text-[#CBD5E1] hover:bg-[#1E293B] hover:text-[#FFFFFF]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate whitespace-nowrap">{item.label}</span>
              </span>
              <span
                className={`text-[11px] font-mono tabular-nums shrink-0 ${
                  isActive ? 'text-[#CCFBF1]' : 'text-[#64748B]'
                }`}
              >
                {item.id === 'document' ? `${totalPages}p` : item.hint}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom upload & compact summary */}
      <div className="shrink-0 p-4 border-t border-[#1E293B] space-y-3">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onTriggerUpload();
          }}
          disabled={isParsingPdf}
          className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFFFFF] text-[#0F172A] text-[13px] font-semibold hover:bg-[#F1F5F9] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isParsingPdf ? 'Reading PDF…' : 'Upload PDF'}</span>
        </button>

        <div className="text-[11.5px] leading-[1.45] text-[#94A3B8] space-y-0.5 px-0.5">
          <p className="truncate text-[#CBD5E1] font-medium" title={documentTitle}>
            {documentTitle}
          </p>
          <p className="font-mono text-[11px] tabular-nums">
            {modelReady ? `${modelShortName} ready` : `${modelShortName} · local mode`}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile compact top bar */}
      <div className="lg:hidden shrink-0 h-14 bg-[#0F172A] text-[#FFFFFF] px-4 flex items-center justify-between gap-3 border-b border-[#1E293B]">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-md bg-[#0D9488] text-[#FFFFFF] flex items-center justify-center font-display font-bold text-[14px]"
          >
            C
          </span>
          <span className="font-display text-[17px] font-semibold whitespace-nowrap">
            Campus AI
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTriggerUpload}
            disabled={isParsingPdf}
            className="px-3 py-1.5 rounded-md bg-[#FFFFFF] text-[#0F172A] text-[12px] font-semibold whitespace-nowrap cursor-pointer"
          >
            Upload PDF
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="p-2 rounded-md text-[#CBD5E1] hover:bg-[#1E293B] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-[260px] h-full shadow-2xl">{renderContent()}</div>
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-[#0F172A]/50 cursor-pointer"
          />
        </div>
      )}

      {/* Desktop fixed left sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 h-full border-r border-[#1E293B]">
        {renderContent()}
      </aside>
    </>
  );
}
