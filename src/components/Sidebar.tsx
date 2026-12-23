import React, { useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  Clock,
  Download,
  Layers,
  Monitor,
  Moon,
  PlaySquare,
  Search,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import type { AppView } from '../types/study';
import type { ThemeMode, UiSettings } from '../hooks/useUiSettings';
import { getDaysUntilExam } from '../hooks/useUiSettings';
import { UiCustomizer } from './UiCustomizer';

interface SidebarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  settings: UiSettings;
  onUpdateSettings: (patch: Partial<UiSettings>) => void;
  onResetSettings: () => void;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
  bookmarkCount: number;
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

const THEME_MODES: { id: ThemeMode; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'light', label: 'Sáng', icon: Sun },
  { id: 'dark', label: 'Tối', icon: Moon },
  { id: 'system', label: 'Hệ thống', icon: Monitor },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  settings,
  onUpdateSettings,
  onResetSettings,
  onOpenSearch,
  onOpenBookmarks,
  bookmarkCount,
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
  const [editingDate, setEditingDate] = useState(false);

  const collapsed = settings.sidebarCollapsed;
  const daysLeft = getDaysUntilExam(settings.examDate);

  const countdownLabel =
    daysLeft === null
      ? 'Đặt ngày thi'
      : daysLeft > 0
      ? `Ôn CK: còn ${daysLeft} ngày`
      : daysLeft === 0
      ? 'Hôm nay thi CK!'
      : `Đã qua ${Math.abs(daysLeft)} ngày`;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = onImportJson(text);
    setBackupMsg({ ok: res.ok, text: res.message });
    e.target.value = '';
  };

  const renderContent = (isCompact: boolean, isMobileDrawer: boolean) => (
    <div
      className={`flex h-full flex-col justify-between glass-surface-strong !border-y-0 !border-l-0 rounded-none ${
        isCompact ? 'p-2.5' : 'p-4'
      }`}
    >
      <div className="min-h-0 flex-1 flex flex-col">
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
          {!isCompact && (
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight text-[var(--ink-primary)] truncate">
                Giải tích MA006.R19
              </div>
              <div className="text-xs text-[var(--ink-muted)] truncate">
                Ôn cuối kỳ UIT · 14 ngày
              </div>
            </div>
          )}
          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Đóng thanh điều hướng"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] text-[var(--ink-secondary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onUpdateSettings({ sidebarCollapsed: !collapsed })}
              aria-label={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
              title={collapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer ${
                isCompact ? 'mx-auto' : ''
              }`}
            >
              {collapsed ? (
                <ChevronsRight className="h-4 w-4" />
              ) : (
                <ChevronsLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Countdown card */}
        {!isCompact && (
          <div className="mt-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/75 p-2.5 space-y-2">
            <button
              type="button"
              onClick={() => setEditingDate((v) => !v)}
              className="w-full flex items-center justify-between gap-2 text-left text-xs font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                <Clock className="h-3.5 w-3.5 accent-text shrink-0" />
                <span className="truncate">{countdownLabel}</span>
              </span>
              <span className="text-[10px] font-medium accent-text shrink-0">
                {editingDate ? 'Đóng' : 'Đổi'}
              </span>
            </button>
            {editingDate && (
              <input
                type="date"
                aria-label="Chọn ngày thi cuối kỳ Giải tích"
                value={settings.examDate}
                onChange={(e) => onUpdateSettings({ examDate: e.target.value })}
                className="w-full px-2 py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--ink-primary)]"
              />
            )}
          </div>
        )}

        {/* Search Trigger */}
        <button
          type="button"
          onClick={() => {
            onOpenSearch();
            onCloseMobile();
          }}
          aria-label="Tìm kiếm nhanh"
          title="Tìm công thức, dạng bài (Ctrl K)"
          className={`mt-2.5 flex w-full items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/75 text-xs text-[var(--ink-muted)] hover:border-[var(--accent)] transition-colors cursor-pointer ${
            isCompact ? 'min-h-[40px] justify-center px-2' : 'min-h-[40px] justify-between px-3 py-1.5'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Search className="h-3.5 w-3.5 shrink-0" />
            {!isCompact && <span>Tìm công thức...</span>}
          </span>
          {!isCompact && (
            <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px]">
              Ctrl K
            </kbd>
          )}
        </button>

        {/* Progress Summary */}
        {!isCompact && (
          <div className="mt-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/75 p-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--ink-secondary)]">Tiến độ lộ trình</span>
              <span className="font-mono font-semibold accent-text">{overallPercent}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
              <div
                className="h-full rounded-full accent-bg transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <div className="mt-1.5 text-[11px] text-[var(--ink-muted)]">
              Làm trơn tru:{' '}
              <span className="font-mono font-semibold text-[var(--ink-primary)]">
                {masteredCount}/{totalExercises}
              </span>{' '}
              bài
            </div>
          </div>
        )}

        {/* Nav */}
        <nav aria-label="Menu chính" className="mt-3 flex-1 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={isCompact ? item.label : undefined}
                onClick={() => {
                  onSelectView(item.id);
                  onCloseMobile();
                }}
                className={`flex w-full min-h-[42px] items-center rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isCompact ? 'justify-center px-2' : 'gap-2.5 px-3 py-2'
                } ${
                  active
                    ? 'accent-soft-bg accent-text border border-[var(--accent)]/30'
                    : 'border border-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)]/80 hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!isCompact && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}

          <button
            type="button"
            title={isCompact ? `Đã lưu (${bookmarkCount})` : undefined}
            onClick={() => {
              onOpenBookmarks();
              onCloseMobile();
            }}
            className={`relative flex w-full min-h-[42px] items-center rounded-xl text-sm font-medium border border-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)]/80 hover:text-[var(--ink-primary)] transition-colors cursor-pointer ${
              isCompact ? 'justify-center px-2' : 'justify-between px-3 py-2'
            }`}
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <Bookmark className="h-4 w-4 shrink-0 text-[var(--amber)]" />
              {!isCompact && <span className="truncate">Đã lưu</span>}
            </span>
            {!isCompact ? (
              <span className="rounded-full bg-[var(--amber-soft)] text-[var(--amber)] px-2 py-0.5 text-[11px] font-mono font-bold">
                {bookmarkCount}
              </span>
            ) : (
              bookmarkCount > 0 && (
                <span className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-[var(--amber)]" />
              )
            )}
          </button>
        </nav>
      </div>

      {/* Footer actions */}
      <div className="mt-3 space-y-2 border-t border-[var(--border-hairline)] pt-3">
        <UiCustomizer
          settings={settings}
          onUpdate={onUpdateSettings}
          onReset={onResetSettings}
          placement="up"
          compact={isCompact}
          label="Tùy chỉnh Glass"
        />

        {isCompact ? (
          <button
            type="button"
            onClick={() => {
              const order: ThemeMode[] = ['light', 'dark', 'system'];
              const next = order[(order.indexOf(settings.themeMode) + 1) % order.length];
              onUpdateSettings({ themeMode: next });
            }}
            aria-label="Đổi chế độ Sáng / Tối / Hệ thống"
            className="flex w-full min-h-[40px] items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 text-[var(--ink-primary)] cursor-pointer"
          >
            {settings.themeMode === 'light' ? (
              <Sun className="h-4 w-4 text-[var(--amber)]" />
            ) : settings.themeMode === 'dark' ? (
              <Moon className="h-4 w-4 accent-text" />
            ) : (
              <Monitor className="h-4 w-4 text-[var(--ink-muted)]" />
            )}
          </button>
        ) : (
          <div
            role="group"
            aria-label="Chọn giao diện sáng tối"
            className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-hairline)]"
          >
            {THEME_MODES.map((m) => {
              const Icon = m.icon;
              const active = settings.themeMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateSettings({ themeMode: m.id })}
                  className={`inline-flex items-center justify-center gap-1 min-h-[34px] rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-sm'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{m.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {!isCompact && (
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 px-2 py-1 text-[11px] font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)] cursor-pointer"
              title="Xuất file sao lưu tiến độ (.json)"
            >
              <Download className="h-3.5 w-3.5" />
              Xuất .json
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 px-2 py-1 text-[11px] font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)] cursor-pointer"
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
        )}

        {!isCompact && backupMsg && (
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
      <aside
        className={`no-print hidden lg:block lg:shrink-0 lg:sticky lg:top-0 lg:h-dvh transition-[width] duration-200 z-30 ${
          collapsed ? 'lg:w-[76px]' : 'lg:w-72'
        }`}
      >
        {renderContent(collapsed, false)}
      </aside>

      {mobileOpen && (
        <div
          className="no-print fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Thanh điều hướng di động"
        >
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">
            {renderContent(false, true)}
          </div>
        </div>
      )}
    </>
  );
};
