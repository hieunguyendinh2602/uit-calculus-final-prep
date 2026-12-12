import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import type { FlashcardMastery, StudyProgressState } from '../types/study';
import { MathText } from '../components/MathText';

interface FlashcardsViewProps {
  progress: StudyProgressState;
  onSetCardStatus: (cardId: string, status: FlashcardMastery) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  progress,
  onSetCardStatus,
}) => {
  const [deck, setDeck] = useState<'formula' | 'pattern'>('formula');
  const [onlyLearning, setOnlyLearning] = useState<boolean>(false);
  const [idx, setIdx] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const deckCards = useMemo(() => {
    const base = FLASHCARDS.filter((c) => c.deck === deck);
    if (!onlyLearning) return base;
    return base.filter((c) => progress.flashcardStatus[c.id] !== 'known');
  }, [deck, onlyLearning, progress.flashcardStatus]);

  const safeIdx = deckCards.length > 0 ? Math.min(idx, deckCards.length - 1) : 0;
  const current = deckCards[safeIdx];

  const knownInDeck = useMemo(() => {
    const base = FLASHCARDS.filter((c) => c.deck === deck);
    return {
      total: base.length,
      known: base.filter((c) => progress.flashcardStatus[c.id] === 'known').length,
    };
  }, [deck, progress.flashcardStatus]);

  const goNext = useCallback(() => {
    if (deckCards.length === 0) return;
    setFlipped(false);
    setIdx((i) => (i + 1) % deckCards.length);
  }, [deckCards.length]);

  const goPrev = useCallback(() => {
    if (deckCards.length === 0) return;
    setFlipped(false);
    setIdx((i) => (i - 1 + deckCards.length) % deckCards.length);
  }, [deckCards.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)] mb-1">
          <Layers className="h-4 w-4" />
          Flashcard học thuộc cho kỳ thi đóng tài liệu
        </div>
        <h1 className="text-2xl font-bold text-[var(--ink-primary)]">
          Ghi nhớ Công thức &amp; Nhận diện Dạng bài trong 5 giây
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
          Vì phòng thi Giải tích UIT <strong>không được mang tài liệu</strong>, hãy dùng Bộ 1 để thuộc lòng công thức và Bộ 2 để phản xạ ngay bước đầu tiên khi đọc đề. (Phím tắt: <kbd className="rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-xs">Space</kbd> lật thẻ, <kbd className="rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-xs">←</kbd> <kbd className="rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-xs">→</kbd> chuyển thẻ.)
        </p>
      </header>

      {/* Deck controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => {
              setDeck('formula');
              setIdx(0);
              setFlipped(false);
            }}
            className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium ${
              deck === 'formula'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Bộ 1: Công thức bắt buộc thuộc (20 thẻ)
          </button>
          <button
            type="button"
            onClick={() => {
              setDeck('pattern');
              setIdx(0);
              setFlipped(false);
            }}
            className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium ${
              deck === 'pattern'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Bộ 2: Nhìn đề đoán phương pháp (16 thẻ)
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Đã thuộc: <strong className="text-[var(--emerald)]">{knownInDeck.known}/{knownInDeck.total}</strong>
          </span>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={onlyLearning}
              onChange={(e) => {
                setOnlyLearning(e.target.checked);
                setIdx(0);
                setFlipped(false);
              }}
              className="h-4 w-4 accent-[var(--accent)]"
            />
            Chỉ ôn thẻ chưa thuộc
          </label>
        </div>
      </div>

      {/* Card Stage */}
      {!current ? (
        <div className="rounded-xl border border-[var(--emerald)] bg-[var(--emerald-soft)] p-8 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-[var(--emerald)]" />
          <h2 className="mt-2 text-lg font-semibold text-[var(--ink-primary)]">
            Bạn đã thuộc hết toàn bộ thẻ trong bộ này!
          </h2>
          <button
            type="button"
            onClick={() => setOnlyLearning(false)}
            className="mt-3 min-h-[40px] rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white"
          >
            Hiển thị lại tất cả thẻ
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-4">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
            aria-label="Lật thẻ flashcard"
            className="min-h-[280px] cursor-pointer rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[var(--accent)]"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--accent)] border border-[var(--border-hairline)]">
                {current.moduleLabel}
              </span>
              <span className="font-mono">
                Thẻ {safeIdx + 1}/{deckCards.length} ·{' '}
                {flipped ? 'Mặt sau (Đáp án)' : 'Mặt trước (Câu hỏi)'}
              </span>
            </div>

            <div className="my-6 text-base sm:text-lg text-[var(--ink-primary)]">
              {flipped ? (
                <div className="space-y-3">
                  <MathText text={current.back} />
                  {current.trapNote && (
                    <div className="flex items-start gap-2 rounded-lg border border-[var(--amber)] bg-[var(--amber-soft)] px-3 py-2 text-xs text-[var(--amber)]">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <MathText text={current.trapNote} />
                    </div>
                  )}
                </div>
              ) : (
                <div className="font-medium">
                  <MathText text={current.front} />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] border-t border-[var(--border-hairline)] pt-3">
              <span className="inline-flex items-center gap-1.5">
                <RotateCw className="h-3.5 w-3.5" />
                Bấm vào thẻ hoặc nhấn Space để lật
              </span>
              {progress.flashcardStatus[current.id] === 'known' && (
                <span className="font-medium text-[var(--emerald)]">Đã đánh dấu thuộc</span>
              )}
            </div>
          </div>

          {/* Action bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)]"
              >
                <ChevronLeft className="h-4 w-4" />
                Thẻ trước
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)]"
              >
                Thẻ tiếp
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSetCardStatus(current.id, 'learning');
                  goNext();
                }}
                className="min-h-[44px] rounded-lg border border-[var(--amber)] bg-[var(--amber-soft)] px-4 py-2 text-xs font-semibold text-[var(--amber)] hover:opacity-90"
              >
                Cần ôn lại
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetCardStatus(current.id, 'known');
                  goNext();
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--emerald)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                <CheckCircle2 className="h-4 w-4" />
                Đã thuộc
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
