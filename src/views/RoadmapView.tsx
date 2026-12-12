import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Play,
  Target,
} from 'lucide-react';
import { ROADMAP_DAYS } from '../data/roadmap';
import { STUDY_MODULES } from '../data/modules';
import type { AppView, StudyProgressState, VideoChapterRef } from '../types/study';

interface RoadmapViewProps {
  progress: StudyProgressState;
  onToggleChecklist: (id: string) => void;
  onNavigateView: (view: AppView) => void;
  onNavigateModule: (moduleId: string) => void;
  onOpenVideo: (ref: VideoChapterRef) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  progress,
  onToggleChecklist,
  onNavigateView,
  onNavigateModule,
  onOpenVideo,
}) => {
  const [weekFilter, setWeekFilter] = useState<'all' | 1 | 2>('all');

  const summary = useMemo(() => {
    const totalTasks = ROADMAP_DAYS.reduce((acc, d) => acc + d.checklist.length, 0);
    const doneTasks = ROADMAP_DAYS.reduce(
      (acc, d) =>
        acc +
        d.checklist.filter((c) => progress.completedChecklistIds.includes(c.id))
          .length,
      0,
    );
    const completedDays = ROADMAP_DAYS.filter((d) =>
      d.checklist.every((c) => progress.completedChecklistIds.includes(c.id)),
    ).length;
    const allExercises = STUDY_MODULES.flatMap((m) => m.exercises);
    const needReviewCount = allExercises.filter(
      (ex) => progress.exerciseStatus[ex.id] === 'hinted',
    ).length;
    const latestExam = Object.values(progress.examAttempts).sort((a, b) =>
      b.savedAt.localeCompare(a.savedAt),
    )[0];

    return { totalTasks, doneTasks, completedDays, needReviewCount, latestExam };
  }, [progress]);

  const visibleDays = useMemo(
    () =>
      weekFilter === 'all'
        ? ROADMAP_DAYS
        : ROADMAP_DAYS.filter((d) => d.week === weekFilter),
    [weekFilter],
  );

  const pct = summary.totalTasks
    ? Math.round((summary.doneTasks / summary.totalTasks) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
              <Target className="h-3.5 w-3.5" />
              Giải tích UIT · MA006.R19 (TS. Phùng Minh Đức)
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
              Lộ trình 14 ngày chinh phục Cuối kỳ Giải tích
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Thiết kế cho nhịp 2–3 giờ/ngày, bám sát 4 trụ cột đề thi mới tại UIT (Tích phân kép, Bội ba, PTVP và Tối ưu KKT/Gradient Descent). Thi tự luận 90 phút, không tài liệu, được dùng Casio 580/880.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigateModule('m0-bridge')}
              className="min-h-[42px] rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
            >
              Vào học Ngày 1 ngay
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('exam')}
              className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent)]"
            >
              Xem Bảng công thức
            </button>
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs text-[var(--ink-muted)]">Mục tiêu hoàn thành</div>
            <div className="mt-1 font-mono text-xl font-bold text-[var(--accent)]">
              {pct}%
            </div>
            <div className="text-[11px] text-[var(--ink-muted)]">
              {summary.doneTasks}/{summary.totalTasks} đầu việc
            </div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs text-[var(--ink-muted)]">Số ngày xong trọn</div>
            <div className="mt-1 font-mono text-xl font-bold text-[var(--emerald)]">
              {summary.completedDays}/14
            </div>
            <div className="text-[11px] text-[var(--ink-muted)]">Ngày ôn tập</div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs text-[var(--ink-muted)]">Bài cần làm lại</div>
            <div className="mt-1 font-mono text-xl font-bold text-[var(--amber)]">
              {summary.needReviewCount}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)]">Bài đã từng xem gợi ý</div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs text-[var(--ink-muted)]">Điểm thi thử gần nhất</div>
            <div className="mt-1 font-mono text-xl font-bold text-[var(--ink-primary)]">
              {summary.latestExam ? `${summary.latestExam.score}/10` : '—'}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)]">
              {summary.latestExam ? 'Đã lưu kết quả' : 'Chưa làm đề thử'}
            </div>
          </div>
        </div>
      </header>

      {/* Week Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          {(
            [
              { id: 'all', label: 'Cả 14 ngày' },
              { id: 1, label: 'Tuần 1: Đa biến & Tích phân bội (N1–7)' },
              { id: 2, label: 'Tuần 2: PTVP, KKT & Luyện đề (N8–14)' },
            ] as const
          ).map((tab) => (
            <button
              key={String(tab.id)}
              type="button"
              onClick={() => setWeekFilter(tab.id)}
              className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                weekFilter === tab.id
                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleDays.map((day) => {
          const doneCount = day.checklist.filter((c) =>
            progress.completedChecklistIds.includes(c.id),
          ).length;
          const isDayComplete = doneCount === day.checklist.length;

          return (
            <article
              key={day.day}
              className={`flex flex-col justify-between rounded-xl border p-4 sm:p-5 transition-colors ${
                isDayComplete
                  ? 'border-[var(--emerald)] bg-[var(--emerald-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent)] border border-[var(--border-hairline)]">
                      <Calendar className="h-3.5 w-3.5" />
                      Ngày {day.day}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
                      <Clock className="h-3.5 w-3.5" />
                      {day.durationLabel}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {doneCount}/{day.checklist.length} xong
                  </span>
                </div>

                <h2 className="mt-2.5 text-base font-semibold text-[var(--ink-primary)]">
                  {day.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {day.goal}
                </p>

                {/* Checklist */}
                <ul className="mt-3.5 space-y-2">
                  {day.checklist.map((item) => {
                    const checked = progress.completedChecklistIds.includes(item.id);
                    return (
                      <li
                        key={item.id}
                        className="flex items-start justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleChecklist(item.id)}
                          className="flex flex-1 items-start gap-2.5 text-left min-h-[28px]"
                        >
                          {checked ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" />
                          ) : (
                            <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                          )}
                          <span
                            className={`text-xs sm:text-sm ${
                              checked
                                ? 'line-through text-[var(--ink-muted)]'
                                : 'text-[var(--ink-primary)]'
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (item.targetView === 'modules' && item.targetId) {
                              onNavigateModule(item.targetId);
                            } else {
                              onNavigateView(item.targetView);
                            }
                          }}
                          aria-label={`Mở ${item.label}`}
                          className="shrink-0 rounded-md p-1.5 text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Quick video chips */}
              {day.videoRefs.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
                  {day.videoRefs.map((vr) => (
                    <button
                      key={`${vr.videoId}-${vr.startSeconds}`}
                      type="button"
                      onClick={() => onOpenVideo(vr)}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--rose)] hover:text-[var(--rose)]"
                    >
                      <Play className="h-3 w-3 fill-current text-[var(--rose)]" />
                      <span className="font-mono">{vr.timeLabel}</span>
                      <span className="truncate max-w-[180px]">{vr.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
