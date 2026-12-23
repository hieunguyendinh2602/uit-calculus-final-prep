import { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal, RotateCcw, X } from 'lucide-react';
import type { AccentTheme, GlassLevel, ReadingFontSize, UiSettings } from '../hooks/useUiSettings';

interface UiCustomizerProps {
  settings: UiSettings;
  onUpdate: (patch: Partial<UiSettings>) => void;
  onReset: () => void;
  placement?: 'down' | 'up';
  compact?: boolean;
  label?: string;
}

const GLASS_OPTIONS: { id: GlassLevel; label: string }[] = [
  { id: 'off', label: 'Tắt' },
  { id: 'light', label: 'Nhẹ' },
  { id: 'medium', label: 'Vừa' },
  { id: 'strong', label: 'Đậm' },
];

const ACCENT_OPTIONS: { id: AccentTheme; label: string; swatch: string }[] = [
  { id: 'blue', label: 'Xanh UIT', swatch: 'bg-blue-600' },
  { id: 'indigo', label: 'Indigo', swatch: 'bg-indigo-600' },
  { id: 'emerald', label: 'Ngọc', swatch: 'bg-emerald-600' },
  { id: 'amber', label: 'Hổ phách', swatch: 'bg-amber-600' },
];

const FONT_OPTIONS: { id: ReadingFontSize; label: string }[] = [
  { id: 'sm', label: 'Nhỏ' },
  { id: 'base', label: 'Chuẩn' },
  { id: 'lg', label: 'Lớn' },
];

export function UiCustomizer({
  settings,
  onUpdate,
  onReset,
  placement = 'down',
  compact = false,
  label = 'Tùy chỉnh',
}: UiCustomizerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleClick);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Tùy chỉnh giao diện"
        title="Tùy chỉnh giao diện"
        className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-xl text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 hover:border-[var(--accent)] text-[var(--ink-primary)] transition-colors cursor-pointer ${
          compact ? 'w-full px-2 py-2' : 'w-full sm:w-auto px-3 py-1.5'
        }`}
      >
        <SlidersHorizontal className="w-4 h-4 accent-text shrink-0" />
        {!compact && <span className={placement === 'down' ? 'hidden md:inline' : 'inline'}>{label}</span>}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Bảng tùy chỉnh giao diện"
          className={`${
            placement === 'up'
              ? 'fixed left-4 bottom-20 sm:bottom-24 w-[280px] max-w-[calc(100vw-2rem)]'
              : 'fixed sm:absolute right-3 sm:right-0 top-16 sm:top-full sm:mt-2 w-[calc(100vw-1.5rem)] max-w-[300px]'
          } z-50 rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl space-y-4`}
        >
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
            <span className="text-sm font-bold text-[var(--ink-primary)]">
              Tùy chỉnh giao diện
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng bảng tùy chỉnh"
              className="p-1 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--ink-muted)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--ink-secondary)]">
                Mật độ Liquid Glass
              </span>
              <span className="text-[var(--ink-muted)]">
                {GLASS_OPTIONS.find((g) => g.id === settings.glassLevel)?.label}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[var(--bg-surface)]">
              {GLASS_OPTIONS.map((opt) => {
                const active = settings.glassLevel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ glassLevel: opt.id })}
                    className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'accent-bg text-white shadow-sm'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--ink-secondary)]">
              Màu nhấn
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {ACCENT_OPTIONS.map((opt) => {
                const active = settings.accent === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ accent: opt.id })}
                    className={`flex items-center gap-2 min-h-[36px] px-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${opt.swatch} shrink-0`} />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--ink-secondary)]">
              Cỡ chữ đọc lý thuyết
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-surface)]">
              {FONT_OPTIONS.map((opt) => {
                const active = settings.fontSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ fontSize: opt.id })}
                    className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'accent-bg text-white shadow-sm'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-[var(--ink-secondary)]">
              Nền chuyển sắc dịu
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={settings.ambientBg}
              onClick={() => onUpdate({ ambientBg: !settings.ambientBg })}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                settings.ambientBg ? 'accent-bg' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  settings.ambientBg ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="w-full inline-flex items-center justify-center gap-1.5 min-h-[38px] rounded-xl text-xs font-semibold border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại mặc định
          </button>
        </div>
      )}
    </div>
  );
}
