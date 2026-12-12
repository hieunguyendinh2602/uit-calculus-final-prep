import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ExternalLink,
  Filter,
  Play,
  Sparkles,
} from 'lucide-react';
import { STUDY_MODULES } from '../data/modules';
import type {
  ExerciseConfidence,
  StudyProgressState,
  VideoChapterRef,
} from '../types/study';
import { MathBlock, MathText } from '../components/MathText';
import { Coord3DDiagram, RegionVisualizer } from '../components/RegionVisualizer';
import { ExerciseCard } from '../components/ExerciseCard';
import { ErrorSpotCard } from '../components/ErrorSpotCard';

interface ModulesViewProps {
  selectedModuleId: string;
  scrollToExerciseId?: string | null;
  onSelectModule: (id: string) => void;
  progress: StudyProgressState;
  onExerciseStatusChange: (id: string, status: ExerciseConfidence) => void;
  onExerciseNoteChange: (id: string, note: string) => void;
  onMarkErrorSpotSolved: (id: string) => void;
  onOpenVideo: (ref: VideoChapterRef) => void;
}

export const ModulesView: React.FC<ModulesViewProps> = ({
  selectedModuleId,
  scrollToExerciseId,
  onSelectModule,
  progress,
  onExerciseStatusChange,
  onExerciseNoteChange,
  onMarkErrorSpotSolved,
  onOpenVideo,
}) => {
  const [exFilter, setExFilter] = useState<'all' | 'weak' | 'mastered'>('all');

  const mod = useMemo(
    () => STUDY_MODULES.find((m) => m.id === selectedModuleId) ?? STUDY_MODULES[0],
    [selectedModuleId],
  );

  useEffect(() => {
    if (!scrollToExerciseId) return;
    const el = document.getElementById(scrollToExerciseId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollToExerciseId, selectedModuleId]);

  const filteredExercises = useMemo(() => {
    return mod.exercises.filter((ex) => {
      const st = progress.exerciseStatus[ex.id] ?? 'todo';
      if (exFilter === 'weak') return st === 'todo' || st === 'hinted';
      if (exFilter === 'mastered') return st === 'mastered';
      return true;
    });
  }, [mod.exercises, exFilter, progress.exerciseStatus]);

  return (
    <div className="space-y-6">
      {/* Module Switcher Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {STUDY_MODULES.map((m) => {
          const active = m.id === mod.id;
          const masteredInMod = m.exercises.filter(
            (e) => progress.exerciseStatus[e.id] === 'mastered',
          ).length;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                onSelectModule(m.id);
                setExFilter('all');
              }}
              className={`shrink-0 rounded-xl border px-3.5 py-2.5 text-left transition-colors min-h-[54px] ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs font-semibold ${
                    active ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {m.code}
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {masteredInMod}/{m.exercises.length}
                </span>
              </div>
              <div className="mt-0.5 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] whitespace-nowrap">
                {m.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Module Header */}
      <header className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                {mod.code}
              </span>
              <span className="rounded-md bg-[var(--emerald-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--emerald)]">
                {mod.examWeight}
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                Thời lượng gợi ý: {mod.estimatedTime}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
              {mod.title}
            </h1>
            <p className="text-sm text-[var(--ink-secondary)]">{mod.subtitle}</p>
          </div>
        </div>

        {/* Source Refs & Video Chips */}
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2 border-t border-[var(--border-hairline)] pt-3.5">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[var(--ink-muted)]">
              Nguồn giáo trình & Đề gốc (Courses UIT MA006.R19):
            </div>
            {mod.sourceRefs.map((sr) => (
              <a
                key={sr.title}
                href={sr.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--ink-primary)] hover:border-[var(--accent)]"
              >
                <span className="truncate font-medium">{sr.title}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
              </a>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[var(--ink-muted)]">
              Video giảng & chữa bài theo mốc thời gian:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {mod.videoRefs.map((vr) => (
                <button
                  key={`${vr.videoId}-${vr.startSeconds}`}
                  type="button"
                  onClick={() => onOpenVideo(vr)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--rose)] hover:text-[var(--rose)]"
                >
                  <Play className="h-3 w-3 fill-current text-[var(--rose)]" />
                  <span className="font-mono">{vr.timeLabel}</span>
                  <span>{vr.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Interactive SVG Visualizers */}
      {mod.hasRegionVisualizer && <RegionVisualizer />}
      {mod.has3DCoordDiagram && <Coord3DDiagram />}

      {/* Theory Sections */}
      <section aria-label="Lý thuyết & Khung trình bày UIT" className="space-y-4">
        {mod.sections.map((sec) => (
          <div
            key={sec.id}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-4"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[var(--accent)] shrink-0" />
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                {sec.title}
              </h2>
            </div>

            {/* Intuition */}
            <div className="rounded-lg border-l-4 border-[var(--accent)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--ink-secondary)]">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                Hiểu bản chất trong 2 phút
              </div>
              <MathText text={sec.intuition} />
            </div>

            {/* Formulas */}
            <div className="grid grid-cols-1 gap-3">
              {sec.formulas.map((f) => (
                <div
                  key={f.id}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {f.name}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                        f.priority === 'bat-buoc'
                          ? 'bg-[var(--rose-soft)] text-[var(--rose)]'
                          : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      }`}
                    >
                      {f.priority === 'bat-buoc' ? 'Bắt buộc thuộc' : 'Ăn điểm cao'}
                    </span>
                  </div>
                  <MathBlock tex={f.formula} display />
                  <div className="text-xs text-[var(--ink-secondary)]">
                    <MathText text={`**Khi nào dùng:** ${f.whenToUse}`} />
                  </div>
                  {f.trapNote && (
                    <div className="mt-2 flex items-start gap-1.5 rounded-md bg-[var(--amber-soft)] px-2.5 py-1.5 text-xs text-[var(--amber)]">
                      <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                      <MathText text={f.trapNote} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* UIT Template */}
            <div className="rounded-lg border border-[var(--emerald)] bg-[var(--emerald-soft)] p-3.5 sm:p-4">
              <h3 className="text-sm font-semibold text-[var(--emerald)] mb-2">
                {sec.uitTemplateTitle}
              </h3>
              <ol className="space-y-2 text-sm text-[var(--ink-primary)]">
                {sec.uitTemplateSteps.map((st, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <MathText text={st} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </section>

      {/* Practice Exercises */}
      <section aria-label="Bài tập tự luyện theo tầng" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[var(--ink-primary)]">
            Bài tập tự luyện ({filteredExercises.length}/{mod.exercises.length})
          </h2>
          <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
            <Filter className="ml-2 h-3.5 w-3.5 text-[var(--ink-muted)]" />
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'weak', label: 'Cần luyện lại' },
                { id: 'mastered', label: 'Đã trơn tru' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setExFilter(f.id)}
                className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium ${
                  exFilter === f.id
                    ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filteredExercises.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 text-center text-sm text-[var(--ink-muted)]">
            Không có bài nào trong bộ lọc này.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredExercises.map((ex) => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                status={progress.exerciseStatus[ex.id] ?? 'todo'}
                note={progress.exerciseNotes[ex.id] ?? ''}
                onStatusChange={onExerciseStatusChange}
                onNoteChange={onExerciseNoteChange}
                onOpenVideo={onOpenVideo}
              />
            ))}
          </div>
        )}
      </section>

      {/* Error Spotting Challenges */}
      {mod.errorSpots.length > 0 && (
        <section aria-label="Tìm lỗi sai trong bài giải mẫu" className="space-y-3">
          <div>
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">
              Tìm lỗi sai trong bài giải mẫu (Chống mất điểm tự luận)
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Tự kiểm tra xem bạn có nhận ra ngay các lỗi trừ điểm kinh điển của sinh viên UIT không.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {mod.errorSpots.map((es) => (
              <ErrorSpotCard
                key={es.id}
                item={es}
                isSolved={progress.solvedErrorSpotIds.includes(es.id)}
                onSolved={onMarkErrorSpotSolved}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
