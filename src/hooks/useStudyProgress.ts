import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ExerciseConfidence,
  FlashcardMastery,
  MockExamAttempt,
  StudyBookmark,
  StudyProgressState,
} from '../types/study';

const STORAGE_KEY = 'uit_ma006_progress_v1';

const DEFAULT_STATE: StudyProgressState = {
  version: 1,
  theme: 'dark',
  completedChecklistIds: [],
  exerciseStatus: {},
  exerciseNotes: {},
  solvedErrorSpotIds: [],
  flashcardStatus: {},
  examAttempts: {},
  bookmarks: [],
};

function loadInitialState(): StudyProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      version: 1,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      completedChecklistIds: Array.isArray(parsed.completedChecklistIds)
        ? parsed.completedChecklistIds
        : [],
      exerciseStatus:
        parsed.exerciseStatus && typeof parsed.exerciseStatus === 'object'
          ? parsed.exerciseStatus
          : {},
      exerciseNotes:
        parsed.exerciseNotes && typeof parsed.exerciseNotes === 'object'
          ? parsed.exerciseNotes
          : {},
      solvedErrorSpotIds: Array.isArray(parsed.solvedErrorSpotIds)
        ? parsed.solvedErrorSpotIds
        : [],
      flashcardStatus:
        parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object'
          ? parsed.flashcardStatus
          : {},
      examAttempts:
        parsed.examAttempts && typeof parsed.examAttempts === 'object'
          ? parsed.examAttempts
          : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyProgress() {
  const [state, setState] = useState<StudyProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const toggleBookmark = useCallback((item: StudyBookmark) => {
    setState((prev) => {
      const list = prev.bookmarks ?? [];
      const exists = list.some((b) => b.id === item.id);
      return {
        ...prev,
        bookmarks: exists ? list.filter((b) => b.id !== item.id) : [item, ...list],
      };
    });
  }, []);

  const toggleChecklistItem = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.completedChecklistIds.includes(id);
      return {
        ...prev,
        completedChecklistIds: exists
          ? prev.completedChecklistIds.filter((x) => x !== id)
          : [...prev.completedChecklistIds, id],
      };
    });
  }, []);

  const setExerciseStatus = useCallback(
    (exerciseId: string, status: ExerciseConfidence) => {
      setState((prev) => ({
        ...prev,
        exerciseStatus: {
          ...prev.exerciseStatus,
          [exerciseId]: status,
        },
      }));
    },
    [],
  );

  const setExerciseNote = useCallback((exerciseId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      exerciseNotes: {
        ...prev.exerciseNotes,
        [exerciseId]: note,
      },
    }));
  }, []);

  const markErrorSpotSolved = useCallback((id: string) => {
    setState((prev) => {
      if (prev.solvedErrorSpotIds.includes(id)) return prev;
      return {
        ...prev,
        solvedErrorSpotIds: [...prev.solvedErrorSpotIds, id],
      };
    });
  }, []);

  const setFlashcardStatus = useCallback(
    (cardId: string, mastery: FlashcardMastery) => {
      setState((prev) => ({
        ...prev,
        flashcardStatus: {
          ...prev.flashcardStatus,
          [cardId]: mastery,
        },
      }));
    },
    [],
  );

  const saveExamAttempt = useCallback((attempt: MockExamAttempt) => {
    setState((prev) => ({
      ...prev,
      examAttempts: {
        ...prev.examAttempts,
        [attempt.examId]: attempt,
      },
    }));
  }, []);

  const exportProgressJson = useCallback(() => {
    const payload = {
      ...state,
      exportedAt: new Date().toISOString(),
      app: 'uit-ma006-final-prep',
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uit-giai-tich-ma006-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgressJson = useCallback((rawText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(rawText) as Partial<StudyProgressState>;
      if (
        !parsed ||
        typeof parsed !== 'object' ||
        !Array.isArray(parsed.completedChecklistIds)
      ) {
        return {
          ok: false,
          message: 'File JSON không đúng định dạng sao lưu của trang ôn tập MA006.',
        };
      }
      setState({
        version: 1,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        completedChecklistIds: parsed.completedChecklistIds,
        exerciseStatus:
          parsed.exerciseStatus && typeof parsed.exerciseStatus === 'object'
            ? parsed.exerciseStatus
            : {},
        exerciseNotes:
          parsed.exerciseNotes && typeof parsed.exerciseNotes === 'object'
            ? parsed.exerciseNotes
            : {},
        solvedErrorSpotIds: Array.isArray(parsed.solvedErrorSpotIds)
          ? parsed.solvedErrorSpotIds
          : [],
        flashcardStatus:
          parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object'
            ? parsed.flashcardStatus
            : {},
        examAttempts:
          parsed.examAttempts && typeof parsed.examAttempts === 'object'
            ? parsed.examAttempts
            : {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      });
      return { ok: true, message: 'Đã khôi phục toàn bộ tiến độ học tập thành công.' };
    } catch {
      return { ok: false, message: 'Không thể đọc file JSON. Vui lòng kiểm tra lại file.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
    }));
  }, []);

  const stats = useMemo(() => {
    const masteredCount = Object.values(state.exerciseStatus).filter(
      (s) => s === 'mastered',
    ).length;
    const hintedCount = Object.values(state.exerciseStatus).filter(
      (s) => s === 'hinted',
    ).length;
    const knownFlashcards = Object.values(state.flashcardStatus).filter(
      (s) => s === 'known',
    ).length;
    return {
      completedChecklistCount: state.completedChecklistIds.length,
      masteredCount,
      hintedCount,
      solvedErrorSpotCount: state.solvedErrorSpotIds.length,
      knownFlashcards,
      examAttemptCount: Object.keys(state.examAttempts).length,
    };
  }, [state]);

  return {
    state,
    stats,
    toggleTheme,
    toggleChecklistItem,
    setExerciseStatus,
    setExerciseNote,
    markErrorSpotSolved,
    setFlashcardStatus,
    saveExamAttempt,
    toggleBookmark,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
