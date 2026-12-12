import { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu, Search } from 'lucide-react';
import type { AppView, VideoChapterRef } from './types/study';
import { useStudyProgress } from './hooks/useStudyProgress';
import { STUDY_MODULES } from './data/modules';
import { ROADMAP_DAYS } from './data/roadmap';
import { Sidebar } from './components/Sidebar';
import { CommandSearch } from './components/CommandSearch';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { RoadmapView } from './views/RoadmapView';
import { ModulesView } from './views/ModulesView';
import { VideosView } from './views/VideosView';
import { FlashcardsView } from './views/FlashcardsView';
import { ExamAndSheetView } from './views/ExamAndSheetView';

export function App() {
  const {
    state,
    stats,
    toggleTheme,
    toggleChecklistItem,
    setExerciseStatus,
    setExerciseNote,
    markErrorSpotSolved,
    setFlashcardStatus,
    saveExamAttempt,
    exportProgressJson,
    importProgressJson,
  } = useStudyProgress();

  const [activeView, setActiveView] = useState<AppView>('roadmap');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(STUDY_MODULES[0].id);
  const [scrollToExerciseId, setScrollToExerciseId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeVideo, setActiveVideo] = useState<VideoChapterRef | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const roadmapIdSet = useMemo(
    () => new Set(ROADMAP_DAYS.flatMap((d) => d.checklist.map((c) => c.id))),
    [],
  );
  const totalChecklist = roadmapIdSet.size;
  const roadmapCompletedCount = useMemo(
    () => state.completedChecklistIds.filter((id) => roadmapIdSet.has(id)).length,
    [state.completedChecklistIds, roadmapIdSet],
  );
  const totalExercises = useMemo(
    () => STUDY_MODULES.reduce((acc, m) => acc + m.exercises.length, 0),
    [],
  );
  const overallPercent = totalChecklist
    ? Math.round((roadmapCompletedCount / totalChecklist) * 100)
    : 0;

  const handleNavigateModule = useCallback(
    (moduleId: string, exerciseId?: string) => {
      setSelectedModuleId(moduleId);
      setScrollToExerciseId(exerciseId ?? null);
      setActiveView('modules');
    },
    [],
  );

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        theme={state.theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        overallPercent={overallPercent}
        masteredCount={stats.masteredCount}
        totalExercises={totalExercises}
        onExportJson={exportProgressJson}
        onImportJson={importProgressJson}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Bar */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-4 py-2.5 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Mở menu điều hướng"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="truncate text-sm font-bold text-[var(--ink-primary)]">
            Giải tích MA006 · Ôn thi UIT
          </span>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Tìm kiếm nhanh"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            <Search className="h-5 w-5" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeView === 'roadmap' && (
            <RoadmapView
              progress={state}
              onToggleChecklist={toggleChecklistItem}
              onNavigateView={setActiveView}
              onNavigateModule={(id) => handleNavigateModule(id)}
              onOpenVideo={setActiveVideo}
            />
          )}

          {activeView === 'modules' && (
            <ModulesView
              selectedModuleId={selectedModuleId}
              scrollToExerciseId={scrollToExerciseId}
              onSelectModule={(id) => {
                setSelectedModuleId(id);
                setScrollToExerciseId(null);
              }}
              progress={state}
              onExerciseStatusChange={setExerciseStatus}
              onExerciseNoteChange={setExerciseNote}
              onMarkErrorSpotSolved={markErrorSpotSolved}
              onOpenVideo={setActiveVideo}
            />
          )}

          {activeView === 'videos' && (
            <VideosView
              onOpenVideo={setActiveVideo}
              onNavigateModule={(id) => handleNavigateModule(id)}
            />
          )}

          {activeView === 'flashcards' && (
            <FlashcardsView
              progress={state}
              onSetCardStatus={setFlashcardStatus}
            />
          )}

          {activeView === 'exam' && (
            <ExamAndSheetView
              progress={state}
              onSaveAttempt={saveExamAttempt}
              onToggleChecklist={toggleChecklistItem}
              onNavigateModule={(id) => handleNavigateModule(id)}
            />
          )}
        </main>
      </div>

      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateModule={handleNavigateModule}
        onNavigateView={setActiveView}
        onOpenVideo={setActiveVideo}
      />

      <VideoPlayerModal
        activeRef={activeVideo}
        onClose={() => setActiveVideo(null)}
        onSelectChapter={setActiveVideo}
      />
    </div>
  );
}

export default App;
