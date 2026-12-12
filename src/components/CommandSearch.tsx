import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Layers, Play, Search, Sparkles, X } from 'lucide-react';
import { STUDY_MODULES } from '../data/modules';
import { FLASHCARDS } from '../data/flashcards';
import { VIDEO_RESOURCES } from '../data/videos';
import type { AppView, VideoChapterRef } from '../types/study';
import { MathText } from './MathText';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  onNavigateModule: (moduleId: string, exerciseId?: string) => void;
  onNavigateView: (view: AppView) => void;
  onOpenVideo: (ref: VideoChapterRef) => void;
}

interface SearchHit {
  id: string;
  kind: 'module' | 'formula' | 'exercise' | 'video' | 'flashcard';
  title: string;
  subtitle: string;
  action: () => void;
}

export const CommandSearch: React.FC<CommandSearchProps> = ({
  open,
  onClose,
  onNavigateModule,
  onNavigateView,
  onOpenVideo,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const allItems = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = [];

    for (const mod of STUDY_MODULES) {
      hits.push({
        id: `mod-${mod.id}`,
        kind: 'module',
        title: `${mod.code}: ${mod.title}`,
        subtitle: mod.subtitle,
        action: () => {
          onNavigateModule(mod.id);
          onClose();
        },
      });
      for (const sec of mod.sections) {
        for (const f of sec.formulas) {
          hits.push({
            id: `f-${f.id}`,
            kind: 'formula',
            title: f.name,
            subtitle: `${mod.code} · ${f.whenToUse}`,
            action: () => {
              onNavigateModule(mod.id);
              onClose();
            },
          });
        }
      }
      for (const ex of mod.exercises) {
        hits.push({
          id: `ex-${ex.id}`,
          kind: 'exercise',
          title: ex.title,
          subtitle: `${mod.code} · ${ex.sourceLabel}`,
          action: () => {
            onNavigateModule(mod.id, ex.id);
            onClose();
          },
        });
      }
    }

    for (const v of VIDEO_RESOURCES) {
      for (const ch of v.chapters) {
        hits.push({
          id: `vid-${v.id}-${ch.startSeconds}`,
          kind: 'video',
          title: `${ch.timeLabel} · ${ch.label}`,
          subtitle: `${v.title} (${v.channel})`,
          action: () => {
            onOpenVideo({
              videoId: v.id,
              label: ch.label,
              timeLabel: ch.timeLabel,
              startSeconds: ch.startSeconds,
              relevance: ch.relevantToNewSyllabus ? 'core' : 'legacy-skip',
            });
            onClose();
          },
        });
      }
    }

    for (const fc of FLASHCARDS) {
      hits.push({
        id: `fc-${fc.id}`,
        kind: 'flashcard',
        title: fc.front,
        subtitle: `Flashcard · ${fc.moduleLabel}`,
        action: () => {
          onNavigateView('flashcards');
          onClose();
        },
      });
    }

    return hits;
  }, [onClose, onNavigateModule, onNavigateView, onOpenVideo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q),
      )
      .slice(0, 16);
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].action();
    }
  };

  const iconFor = (kind: SearchHit['kind']) => {
    switch (kind) {
      case 'module':
        return <BookOpen className="h-4 w-4 text-[var(--accent)]" />;
      case 'formula':
        return <Sparkles className="h-4 w-4 text-[var(--emerald)]" />;
      case 'video':
        return <Play className="h-4 w-4 text-[var(--rose)]" />;
      default:
        return <Layers className="h-4 w-4 text-[var(--amber)]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh công thức, dạng bài, video"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border-hairline)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm công thức, dạng bài (VD: KKT, Armijo, đổi thứ tự, Bernoulli, cầu)..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="rounded p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-surface)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--ink-muted)]">
              Không tìm thấy nội dung phù hợp với "{query}".
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.action}
                    className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      idx === selectedIdx
                        ? 'bg-[var(--accent-soft)]'
                        : 'hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">{iconFor(item.kind)}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-[var(--ink-primary)]">
                        <MathText text={item.title} />
                      </div>
                      <div className="text-xs text-[var(--ink-muted)]">
                        <MathText text={item.subtitle} />
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
          <span>Dùng phím ↑ ↓ để chọn, Enter để mở</span>
          <span className="font-mono">Esc để đóng</span>
        </div>
      </div>
    </div>
  );
};
