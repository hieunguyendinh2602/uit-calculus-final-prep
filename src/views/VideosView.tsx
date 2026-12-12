import React, { useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink, Play, PlaySquare } from 'lucide-react';
import { VIDEO_RESOURCES } from '../data/videos';
import type { VideoChapterRef } from '../types/study';

interface VideosViewProps {
  onOpenVideo: (ref: VideoChapterRef) => void;
  onNavigateModule: (moduleId: string) => void;
}

export const VideosView: React.FC<VideosViewProps> = ({
  onOpenVideo,
  onNavigateModule,
}) => {
  const [catFilter, setCatFilter] = useState<
    'all' | 'core-review' | 'past-exam' | 'bht-training' | 'strategy'
  >('all');

  const filtered = useMemo(
    () =>
      catFilter === 'all'
        ? VIDEO_RESOURCES
        : VIDEO_RESOURCES.filter((v) => v.category === catFilter),
    [catFilter],
  );

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
        <div className="flex items-center gap-2 text-[var(--accent)] text-xs font-semibold mb-1.5">
          <PlaySquare className="h-4 w-4" />
          Thư viện Video Giải tích Cuối kỳ UIT
        </div>
        <h1 className="text-2xl font-bold text-[var(--ink-primary)]">
          Video hướng dẫn & Giải đề theo đúng mốc thời gian
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          Toàn bộ mốc thời gian bên dưới đã được trích xuất chính xác từ mô tả gốc của kênh <strong>Nguyễn Văn Thùy</strong>, <strong>UIT Knowledge</strong> và <strong>BHTCNPM - UIT</strong>. Bấm vào bất kỳ mốc nào để mở xem ngay đúng đoạn bạn cần.
        </p>

        <div className="mt-3 flex items-start gap-2 rounded-lg border border-[var(--amber)] bg-[var(--amber-soft)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
          <AlertTriangle className="h-4 w-4 shrink-0 text-[var(--amber)] mt-0.5" />
          <span>
            <strong>Lưu ý chọn lọc phần xem:</strong> Các đề thi cũ (HK1 22-23, 23-24, 24-25) có Câu 3 &amp; Câu 4 là Tích phân đường — phần này <strong>không nằm trong slide lớp MA006.R19</strong> (đã được thay bằng Bài toán Tối ưu <code className="rounded bg-[var(--bg-elevated)] px-1 py-0.5 font-mono text-[11px] border border-[var(--border-hairline)]">OP_nopause.pdf</code>). Bạn chỉ cần bấm xem <strong>Câu 1, Câu 2 và Câu 5</strong> trong các video đề cũ!
          </span>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: 'Tất cả (8 video)' },
            { id: 'core-review', label: 'Ôn cấp tốc cho người yếu gốc' },
            { id: 'past-exam', label: 'Giải chi tiết Đề thi UIT các năm' },
            { id: 'bht-training', label: 'Training BHTCNPM 2025-2026' },
            { id: 'strategy', label: 'Chiến lược phòng thi' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCatFilter(tab.id)}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              catFilter === tab.id
                ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Video Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((video) => (
          <article
            key={video.id}
            className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">{video.channel}</span>
                    <span className="font-mono">{video.durationLabel}</span>
                  </div>
                  <h2 className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
                    {video.title}
                  </h2>
                </div>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Mở ${video.title} trên YouTube`}
                  className="shrink-0 rounded-lg border border-[var(--border-hairline)] p-2 text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-2 text-xs sm:text-sm text-[var(--ink-secondary)]">
                {video.summary}
              </p>

              {video.warningNote && (
                <div className="mt-2.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--ink-muted)]">
                  {video.warningNote}
                </div>
              )}

              {/* Chapters */}
              <div className="mt-3.5 space-y-1.5">
                <div className="text-xs font-semibold text-[var(--ink-muted)]">
                  Bấm để phát ngay tại mốc:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {video.chapters.map((ch) => (
                    <div
                      key={`${ch.startSeconds}-${ch.label}`}
                      className="inline-flex items-center overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          onOpenVideo({
                            videoId: video.id,
                            label: ch.label,
                            timeLabel: ch.timeLabel,
                            startSeconds: ch.startSeconds,
                            relevance: ch.relevantToNewSyllabus ? 'core' : 'legacy-skip',
                          })
                        }
                        className={`inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-[var(--accent-soft)] ${
                          ch.relevantToNewSyllabus
                            ? 'text-[var(--ink-primary)]'
                            : 'text-[var(--ink-muted)] line-through opacity-75'
                        }`}
                      >
                        <Play className="h-3 w-3 fill-current text-[var(--rose)]" />
                        <span className="font-mono text-[var(--accent)]">{ch.timeLabel}</span>
                        <span>{ch.label}</span>
                      </button>
                      {ch.moduleId && (
                        <button
                          type="button"
                          onClick={() => onNavigateModule(ch.moduleId!)}
                          title="Mở chuyên đề lý thuyết tương ứng"
                          className="min-h-[34px] border-l border-[var(--border-hairline)] px-2 text-[11px] font-medium text-[var(--ink-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent)]"
                        >
                          Bài học
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
