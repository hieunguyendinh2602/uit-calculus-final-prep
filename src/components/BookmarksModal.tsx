import { useEffect } from 'react';
import { ArrowRight, Bookmark, Trash2, X } from 'lucide-react';
import type { StudyBookmark } from '../types/study';

interface BookmarksModalProps {
  open: boolean;
  bookmarks: StudyBookmark[];
  onClose: () => void;
  onRemove: (item: StudyBookmark) => void;
  onJump: (item: StudyBookmark) => void;
}

export function BookmarksModal({
  open,
  bookmarks,
  onClose,
  onRemove,
  onJump,
}: BookmarksModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Danh sách đã lưu Giải tích"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
            <Bookmark className="w-4 h-4 text-[var(--amber)]" />
            Mục đã lưu để ôn lại ({bookmarks.length})
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách đã lưu"
            className="p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--ink-muted)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-2">
          {bookmarks.length === 0 ? (
            <div className="py-8 text-center text-sm text-[var(--ink-muted)]">
              Chưa có mục nào được lưu. Bấm nút dấu trang ở tiêu đề chuyên đề hoặc bài tập để gom
              vào đây ôn nhanh trước giờ thi.
            </div>
          ) : (
            bookmarks.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              >
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded accent-soft-bg accent-text">
                    {item.badge}
                  </span>
                  <div className="text-sm font-semibold text-[var(--ink-primary)] truncate mt-1">
                    {item.title}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onJump(item);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold accent-bg text-white cursor-pointer"
                  >
                    Mở <ArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(item)}
                    aria-label={`Bỏ lưu ${item.title}`}
                    className="inline-flex items-center justify-center min-h-[34px] min-w-[34px] rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--rose)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
