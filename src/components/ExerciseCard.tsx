import React, { useState } from 'react';
import {
  Bookmark,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  Play,
  Sparkles,
} from 'lucide-react';
import type {
  Difficulty,
  Exercise,
  ExerciseConfidence,
  VideoChapterRef,
} from '../types/study';
import { MathText } from './MathText';

interface ExerciseCardProps {
  exercise: Exercise;
  status: ExerciseConfidence;
  note: string;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  onStatusChange: (id: string, status: ExerciseConfidence) => void;
  onNoteChange: (id: string, note: string) => void;
  onOpenVideo: (ref: VideoChapterRef) => void;
}

const DIFFICULTY_META: Record<
  Difficulty,
  { label: string; className: string }
> = {
  basic: {
    label: 'Cơ bản vá gốc',
    className: 'bg-[var(--emerald-soft)] text-[var(--emerald)]',
  },
  medium: {
    label: 'Vận dụng chuẩn',
    className: 'bg-[var(--accent-soft)] text-[var(--accent)]',
  },
  'uit-exam': {
    label: 'Đề thi UIT',
    className: 'bg-[var(--amber-soft)] text-[var(--amber)]',
  },
};

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  status,
  note,
  bookmarked = false,
  onToggleBookmark,
  onStatusChange,
  onNoteChange,
  onOpenVideo,
}) => {
  const [selectedDirOpt, setSelectedDirOpt] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [solutionMode, setSolutionMode] = useState<'exam' | 'beginner'>('exam');
  const [showCasio, setShowCasio] = useState<boolean>(false);
  const [showNote, setShowNote] = useState<boolean>(Boolean(note));

  const diff = DIFFICULTY_META[exercise.difficulty];
  const dirCheck = exercise.directionCheck;
  const chosenDir = dirCheck?.options.find((o) => o.id === selectedDirOpt);

  return (
    <article
      id={exercise.id}
      className="glass-surface rounded-2xl p-4 sm:p-5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${diff.className}`}>
              {diff.label}
            </span>
            <span className="text-xs text-[var(--ink-muted)]">{exercise.sourceLabel}</span>
            {onToggleBookmark && (
              <button
                type="button"
                aria-pressed={bookmarked}
                aria-label={bookmarked ? `Bỏ lưu ${exercise.title}` : `Lưu bài ${exercise.title}`}
                onClick={onToggleBookmark}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold border transition-colors cursor-pointer ${
                  bookmarked
                    ? 'bg-[var(--amber-soft)] border-[var(--amber)]/50 text-[var(--amber)]'
                    : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:border-[var(--accent)]'
                }`}
              >
                <Bookmark className={`h-3 w-3 ${bookmarked ? 'fill-current' : ''}`} />
                {bookmarked ? 'Đã lưu' : 'Lưu'}
              </button>
            )}
          </div>
          <h4 className="text-base font-semibold text-[var(--ink-primary)]">
            {exercise.title}
          </h4>
        </div>

        {/* Confidence toggle */}
        <div className="flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          {(
            [
              { id: 'todo', label: 'Chưa làm' },
              { id: 'hinted', label: 'Cần gợi ý' },
              { id: 'mastered', label: 'Làm trơn tru' },
            ] as const
          ).map((opt) => {
            const active = status === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onStatusChange(exercise.id, opt.id)}
                className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? opt.id === 'mastered'
                      ? 'bg-[var(--emerald)] text-white'
                      : opt.id === 'hinted'
                      ? 'bg-[var(--amber)] text-white'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {opt.id === 'mastered' && active && (
                  <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" />
                )}
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Statement */}
      <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-sm sm:text-[15px] text-[var(--ink-primary)]">
        <MathText text={exercise.statement} />
      </div>

      {/* Step 1: Optional 1-tap direction check */}
      {dirCheck && (
        <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" />
            Kiểm tra hướng đi (1 chạm trước khi giải trên giấy)
          </div>
          <div className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
            <MathText text={dirCheck.prompt} />
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {dirCheck.options.map((opt) => {
              const isSelected = selectedDirOpt === opt.id;
              let cls =
                'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--accent)]';
              if (isSelected) {
                cls = opt.isCorrect
                  ? 'border-[var(--emerald)] bg-[var(--emerald-soft)]'
                  : 'border-[var(--rose)] bg-[var(--rose-soft)]';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedDirOpt(opt.id)}
                  className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition-colors ${cls}`}
                >
                  <MathText text={opt.label} />
                </button>
              );
            })}
          </div>
          {chosenDir && (
            <div
              className={`mt-2 rounded-md px-3 py-2 text-xs sm:text-sm ${
                chosenDir.isCorrect
                  ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                  : 'bg-[var(--rose-soft)] text-[var(--rose)]'
              }`}
            >
              <MathText text={chosenDir.feedback} />
            </div>
          )}
        </div>
      )}

      {/* Action toolbar */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {exercise.hints.length > 0 && revealedHints < exercise.hints.length && (
          <button
            type="button"
            onClick={() => {
              setRevealedHints((h) => h + 1);
              if (status === 'todo') onStatusChange(exercise.id, 'hinted');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--amber)]"
          >
            <Lightbulb className="h-4 w-4 text-[var(--amber)]" />
            Mở gợi ý ({revealedHints}/{exercise.hints.length})
          </button>
        )}

        <button
          type="button"
          onClick={() => setShowSolution((s) => !s)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
        >
          {showSolution ? (
            <>
              <ChevronUp className="h-4 w-4" />
              Ẩn lời giải
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" />
              Xem lời giải 2 chế độ
            </>
          )}
        </button>

        {exercise.casioTip && (
          <button
            type="button"
            onClick={() => setShowCasio((c) => !c)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--accent)]"
          >
            <Calculator className="h-4 w-4 text-[var(--accent)]" />
            Mẹo Casio 580/880
          </button>
        )}

        {exercise.videoRef && (
          <button
            type="button"
            onClick={() => onOpenVideo(exercise.videoRef!)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--rose)] hover:border-[var(--rose)]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Video chữa ({exercise.videoRef.timeLabel})
          </button>
        )}

        <button
          type="button"
          onClick={() => setShowNote((n) => !n)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          Ghi chú riêng
        </button>
      </div>

      {/* Progressive Hints */}
      {revealedHints > 0 && (
        <div className="mt-3 space-y-2 rounded-lg border border-[var(--amber)] bg-[var(--amber-soft)] p-3 text-sm">
          {exercise.hints.slice(0, revealedHints).map((hint, idx) => (
            <div key={idx} className="flex gap-2">
              <span className="font-mono text-xs font-semibold text-[var(--amber)] shrink-0 mt-0.5">
                Gợi ý {idx + 1}:
              </span>
              <div className="text-[var(--ink-primary)]">
                <MathText text={hint} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Casio Tip */}
      {showCasio && exercise.casioTip && (
        <div className="mt-3 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-3 text-sm text-[var(--ink-primary)]">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
            <Calculator className="h-4 w-4" />
            Mẹo kiểm tra nhanh bằng Casio fx-580VN X / 880BTG
          </div>
          <MathText text={exercise.casioTip} />
        </div>
      )}

      {/* 2-Mode Solution */}
      {showSolution && (
        <div className="mt-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
            <span className="text-xs font-semibold text-[var(--ink-secondary)]">
              Chế độ xem lời giải:
            </span>
            <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-0.5">
              <button
                type="button"
                onClick={() => setSolutionMode('exam')}
                className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  solutionMode === 'exam'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Trình bày vào giấy thi (Tối giản)
              </button>
              <button
                type="button"
                onClick={() => setSolutionMode('beginner')}
                className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  solutionMode === 'beginner'
                    ? 'bg-[var(--emerald)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Giải thích cho người mất gốc
              </button>
            </div>
          </div>

          <div className="space-y-2.5 text-sm text-[var(--ink-primary)]">
            {(solutionMode === 'exam'
              ? exercise.examSolution
              : exercise.beginnerSolution
            ).map((step, idx) => (
              <div key={idx} className="leading-relaxed">
                <MathText text={step} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scratchpad Note */}
      {showNote && (
        <div className="mt-3">
          <label
            htmlFor={`note-${exercise.id}`}
            className="block text-xs font-medium text-[var(--ink-muted)] mb-1"
          >
            Ghi chú riêng cho bài này (tự lưu trên trình duyệt):
          </label>
          <textarea
            id={`note-${exercise.id}`}
            rows={2}
            value={note}
            onChange={(e) => onNoteChange(exercise.id, e.target.value)}
            placeholder="Ví dụ: hay quên dấu trừ ở nguyên hàm..."
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>
      )}
    </article>
  );
};
