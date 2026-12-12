import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Target, XCircle } from 'lucide-react';
import type { StepCheckpoint } from '../types/study';
import { evaluateMathExpression } from '../utils/mathEval';
import { MathText } from './MathText';

interface StepCheckpointBoxProps {
  checkpoints: StepCheckpoint[];
}

interface CheckFeedback {
  ok: boolean;
  parsedValue: number | null;
  message: string;
}

export const StepCheckpointBox: React.FC<StepCheckpointBoxProps> = ({ checkpoints }) => {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, CheckFeedback>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  if (checkpoints.length === 0) return null;

  const handleCheck = (cp: StepCheckpoint) => {
    const raw = (inputs[cp.id] ?? '').trim();
    if (!raw) {
      setResults((prev) => ({
        ...prev,
        [cp.id]: {
          ok: false,
          parsedValue: null,
          message: 'Hãy nhập giá trị hoặc biểu thức (vd: 16/9, pi/4, 32*pi*(2-sqrt(2))/5).',
        },
      }));
      return;
    }

    const parsed = evaluateMathExpression(raw);
    if (parsed === null) {
      setResults((prev) => ({
        ...prev,
        [cp.id]: {
          ok: false,
          parsedValue: null,
          message:
            'Không đọc được biểu thức. Dùng số thập phân hoặc pi, e, sqrt(), +, -, *, /, ^.',
        },
      }));
      return;
    }

    const absTol = cp.tolerance ?? 1e-2;
    const relTol = Math.abs(cp.expectedValue) * 1e-3;
    const tol = Math.max(absTol, relTol);
    const ok = Math.abs(parsed - cp.expectedValue) <= tol;

    setResults((prev) => ({
      ...prev,
      [cp.id]: {
        ok,
        parsedValue: parsed,
        message: ok
          ? `Chính xác (≈ ${Number(parsed.toFixed(4))}).`
          : `Chưa khớp (giá trị bạn nhập ≈ ${Number(parsed.toFixed(4))}). Kiểm tra lại dấu, cận hoặc Jacobian!`,
      },
    }));
  };

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
          <Target className="h-3.5 w-3.5" />
          Kiểm tra đáp số trung gian (không lộ lời giải)
        </div>
        <span className="text-[11px] text-[var(--ink-muted)]">
          Hỗ trợ phân số, `pi`, `e`, `sqrt(...)`
        </span>
      </div>

      <div className="space-y-2">
        {checkpoints.map((cp) => {
          const fb = results[cp.id];
          const hintOpen = Boolean(openHints[cp.id]);
          return (
            <div
              key={cp.id}
              className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2.5 space-y-2"
            >
              <div className="text-xs font-medium text-[var(--ink-primary)]">
                <MathText text={cp.label} />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={inputs[cp.id] ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setInputs((prev) => ({ ...prev, [cp.id]: val }));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleCheck(cp);
                    }
                  }}
                  placeholder={cp.placeholder ?? 'Nhập đáp số hoặc biểu thức...'}
                  aria-label={cp.label}
                  className="min-h-[38px] flex-1 min-w-[160px] rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCheck(cp)}
                  className="min-h-[38px] rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
                >
                  Kiểm tra
                </button>
                {cp.hint && (
                  <button
                    type="button"
                    onClick={() => setOpenHints((prev) => ({ ...prev, [cp.id]: !hintOpen }))}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--ink-secondary)] hover:border-[var(--accent)]"
                  >
                    <HelpCircle className="h-3.5 w-3.5 text-[var(--amber)]" />
                    Gợi ý
                  </button>
                )}
              </div>

              {fb && (
                <div
                  className={`flex flex-wrap items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs ${
                    fb.ok
                      ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                      : 'bg-[var(--rose-soft)] text-[var(--rose)]'
                  }`}
                >
                  {fb.ok ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{fb.message}</span>
                  {fb.ok && (
                    <span className="ml-1 inline-flex items-center gap-1 font-medium">
                      Dạng chuẩn: <MathText text={cp.expectedDisplay} />
                    </span>
                  )}
                </div>
              )}

              {hintOpen && cp.hint && (
                <div className="rounded-md bg-[var(--amber-soft)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)]">
                  <MathText text={cp.hint} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
