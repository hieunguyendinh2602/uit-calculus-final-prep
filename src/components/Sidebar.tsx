import React, { useRef, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Download,
  Layers,
  Moon,
  PlaySquare,
  Search,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import type { AppView } from '../types/study';

interface SidebarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  overallPercent: number;
  masteredCount: number;
  totalExercises: number;
  onExportJson: () => void;
  onImportJson: (raw: string) => { ok: boolean; message: string };
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'roadmap', label: 'Lộ trình 14 ngày', icon: CalendarDays },
  { id: 'modules', label: 'Chuyên đề & Bài tập', icon: BookOpen },
  { id: 'videos', label: 'Thư viện Video UIT', icon: PlaySquare },
  { id: 'flashcards', label: 'Flashcard Công thức', icon: Layers },
  { id: 'exam', label: 'Thi thử 90p & Cheat Sheet', icon: ClipboardCheck },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
  onOpenSearch,
  overallPercent,
  masteredCount,
  totalExercises,
  onExportJson,
  onImportJson,
  mobileOpen,
  onCloseMobile,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = onImportJson(text);
    setBackupMsg({ ok: res.ok, text: res.message });
    e.target.value = '';
  };

  const content = (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-surface)] border-r border-[var(--border-hairline)] p-4">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <div className="text-sm font-bold tracking-tight text-[var(--ink-primary)]">
              Giải tích MA006.R19
            </div>
            <div className="text-xs text-[var(--ink-muted)]">
              Ôn cuối kỳ UIT · 14 ngày
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng thanh điều hướng"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Trigger */}
        <button
          type="button"
          onClick={() => {
            onOpenSearch();
            onCloseMobile();
          }}
          className="mt-3 flex w-full min-h-[42px] items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--ink-muted)] hover:border-[var(--accent)]"
        >
          <span className="inline-flex items-center gap-2">
            <Search className="h-3.5 w-3.5" />
            Tìm công thức, dạng bài...
          </span>
          <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px]">
            Ctrl K
          </kbd>
        </button>

        {/* Progress Summary */}
        <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--ink-secondary)]">Tiến độ lộ trình</span>
            <span className="font-mono font-semibold text-[var(--accent)]">{overallPercent}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <div className="mt-2 text-[11px] text-[var(--ink-muted)]">
            Làm trơn tru: <span className="font-mono font-semibold text-[var(--ink-primary)]">{masteredCount}/{totalExercises}</span> bài trọng tâm
          </div>
        </div>

        {/* Nav */}
        <nav aria-label="Menu chính" className="mt-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  onCloseMobile();
                }}
                className={`flex w-full min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer actions */}
      <div className="space-y-2 border-t border-[var(--border-hairline)] pt-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex w-full min-h-[42px] items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)]"
        >
          <span className="inline-flex items-center gap-2">
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--amber)]" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--accent)]" />
            )}
            {theme === 'dark' ? 'Chuyển sang Nền sáng' : 'Bật Dark Mode học đêm'}
          </span>
        </button>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-1.5 text-[11px] font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)]"
            title="Xuất file sao lưu tiến độ (.json)"
          >
            <Download className="h-3.5 w-3.5" />
            Xuất .json
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-1.5 text-[11px] font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)]"
            title="Khôi phục tiến độ từ file .json"
          >
            <Upload className="h-3.5 w-3.5" />
            Nhập .json
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {backupMsg && (
          <div
            className={`rounded-md px-2.5 py-1.5 text-[11px] ${
              backupMsg.ok
                ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                : 'bg-[var(--rose-soft)] text-[var(--rose)]'
            }`}
          >
            {backupMsg.text}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="no-print hidden lg:block lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-dvh">
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="no-print fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Thanh điều hướng di động"
        >
          <div className="fixed inset-0 bg-black/50" onClick={onCloseMobile} />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">{content}</div>
        </div>
      )}
    </>
  );
};
