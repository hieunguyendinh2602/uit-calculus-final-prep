import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { VideoChapterRef } from '../types/study';
import { VIDEO_RESOURCES } from '../data/videos';

interface VideoPlayerModalProps {
  activeRef: VideoChapterRef | null;
  onClose: () => void;
  onSelectChapter: (next: VideoChapterRef) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  activeRef,
  onClose,
  onSelectChapter,
}) => {
  useEffect(() => {
    if (!activeRef) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeRef, onClose]);

  if (!activeRef) return null;

  const video = VIDEO_RESOURCES.find((v) => v.id === activeRef.videoId);
  const embedSrc = `https://www.youtube.com/embed/${activeRef.videoId}?start=${activeRef.startSeconds}&autoplay=1&rel=0`;
  const directUrl = `https://www.youtube.com/watch?v=${activeRef.videoId}&t=${activeRef.startSeconds}s`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={video?.title ?? activeRef.label}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm sm:text-base font-semibold text-[var(--ink-primary)]">
              {video?.title ?? activeRef.label}
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">
              Đang mở tại mốc <span className="font-mono font-semibold">{activeRef.timeLabel}</span> — {activeRef.label}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={directUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Mở YouTube
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình phát video"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            key={`${activeRef.videoId}-${activeRef.startSeconds}`}
            src={embedSrc}
            title={activeRef.label}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {video && video.chapters.length > 0 && (
          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
            <div className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
              Nhảy nhanh mốc thời gian khác trong video:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {video.chapters.map((ch) => {
                const isCurrent = ch.startSeconds === activeRef.startSeconds;
                return (
                  <button
                    key={`${ch.startSeconds}-${ch.label}`}
                    type="button"
                    onClick={() =>
                      onSelectChapter({
                        videoId: video.id,
                        label: ch.label,
                        timeLabel: ch.timeLabel,
                        startSeconds: ch.startSeconds,
                        relevance: ch.relevantToNewSyllabus ? 'core' : 'legacy-skip',
                      })
                    }
                    className={`min-h-[32px] rounded-md border px-2.5 py-1 text-xs transition-colors ${
                      isCurrent
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                        : ch.relevantToNewSyllabus
                        ? 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] opacity-75'
                    }`}
                  >
                    <span className="font-mono mr-1.5">{ch.timeLabel}</span>
                    {ch.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
