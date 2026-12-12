import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import type { ErrorSpotExercise } from '../types/study';
import { MathText } from './MathText';

interface ErrorSpotCardProps {
  item: ErrorSpotExercise;
  isSolved: boolean;
  onSolved: (id: string) => void;
}

export const ErrorSpotCard: React.FC<ErrorSpotCardProps> = ({
  item,
  isSolved,
  onSolved,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<boolean>(isSolved);

  const handleSelectStep = (idx: number) => {
    setSelectedIdx(idx);
    if (item.buggyStepIndices.includes(idx)) {
      setRevealed(true);
      onSolved(item.id);
    }
  };

  const isHit = selectedIdx !== null && item.buggyStepIndices.includes(selectedIdx);

  return (
    <article className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 shrink-0 text-[var(--amber)]" />
          <h4 className="text-sm sm:text-base font-semibold text-[var(--ink-primary)]">
            {item.title}
          </h4>
        </div>
        {isSolved && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--emerald)]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Đã phát hiện bẫy
          </span>
        )}
      </div>

      <div className="mt-2 rounded-lg bg-[var(--bg-surface)] px-3 py-2 text-sm border border-[var(--border-hairline)]">
        <MathText text={item.problemStatement} />
      </div>

      <p className="mt-3 text-xs font-medium text-[var(--ink-muted)]">
        Bấm vào bước giải bạn nghi ngờ bị sai (thường khiến sinh viên UIT mất điểm oan):
      </p>

      <div className="mt-2 space-y-2">
        {item.steps.map((step, idx) => {
          const isBug = item.buggyStepIndices.includes(idx);
          const isSelected = selectedIdx === idx;
          let borderClass = 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent)]';
          if (revealed && isBug) {
            borderClass = 'border-[var(--rose)] bg-[var(--rose-soft)]';
          } else if (isSelected && !isBug) {
            borderClass = 'border-[var(--amber)] bg-[var(--amber-soft)]';
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectStep(idx)}
              className={`w-full min-h-[44px] rounded-lg border p-3 text-left transition-colors ${borderClass}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {step.label}
                </span>
                {revealed && isBug && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--rose)]">
                    <XCircle className="h-3.5 w-3.5" />
                    Lỗi sai ở đây
                  </span>
                )}
              </div>
              <div className="mt-1 text-sm text-[var(--ink-primary)]">
                <MathText text={step.content} />
              </div>
            </button>
          );
        })}
      </div>

      {selectedIdx !== null && !isHit && !revealed && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--amber)] bg-[var(--amber-soft)] px-3 py-2 text-xs text-[var(--ink-primary)]">
          <span>Bước này đúng rồi! Lỗi nằm ở bước khác, bạn thử kiểm tra lại xem.</span>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="font-semibold text-[var(--accent)] underline"
          >
            Xem đáp án luôn
          </button>
        </div>
      )}

      {revealed && (
        <div className="mt-3 space-y-2 rounded-lg border border-[var(--emerald)] bg-[var(--emerald-soft)] p-3.5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-[var(--emerald)]">Giải thích lỗi sai</span>
            <span className="rounded bg-[var(--rose-soft)] px-2 py-0.5 text-xs font-medium text-[var(--rose)]">
              {item.deductedPoints}
            </span>
          </div>
          <MathText text={item.explanation} />
          <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2.5">
            <div className="text-xs font-semibold text-[var(--emerald)] mb-1">Sửa lại cho chuẩn điểm:</div>
            <MathText text={item.correctedStep} />
          </div>
        </div>
      )}
    </article>
  );
};
