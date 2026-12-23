import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Layers,
  Menu,
  PlaySquare,
  Search,
} from 'lucide-react';
import type { AppView, StudyBookmark, VideoChapterRef } from './types/study';
import { useStudyProgress } from './hooks/useStudyProgress';
import { getDaysUntilExam, useUiSettings } from './hooks/useUiSettings';
import { STUDY_MODULES } from './data/modules';
import { ROADMAP_DAYS } from './data/roadmap';
import { Sidebar } from './components/Sidebar';
import { UiCustomizer } from './components/UiCustomizer';
import { BookmarksModal } from './components/BookmarksModal';
import { CommandSearch } from './components/CommandSearch';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { RoadmapView } from './views/RoadmapView';
import { ModulesView } from './views/ModulesView';
import { VideosView } from './views/VideosView';
import { FlashcardsView } from './views/FlashcardsView';
import { ExamAndSheetView } from './views/ExamAndSheetView';

const MOBILE_NAV: { id: AppView; label: string; icon: typeof CalendarDays }[] = [
  { id: 'roadmap', label: 'Lộ trình', icon: CalendarDays },
  { id: 'modules', label: 'Chuyên đề', icon: BookOpen },
  { id: 'videos', label: 'Video', icon: PlaySquare },
  { id: 'flashcards', label: 'Flashcard', icon: Layers },
  { id: 'exam', label: 'Thi thử', icon: ClipboardCheck },
];

export function App() {
  const {
    state,
    stats,
    toggleChecklistItem,
    setExerciseStatus,
    setExerciseNote,
    markErrorSpotSolved,
    setFlashcardStatus,
    saveExamAttempt,
    toggleBookmark,
    exportProgressJson,
    importProgressJson,
  } = useStudyProgress();

  const { settings, updateSettings, resetUiSettings } = useUiSettings();

  const [activeView, setActiveView] = useState<AppView>('roadmap');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(STUDY_MODULES[0].id);
  const [scrollToExerciseId, setScrollToExerciseId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [bookmarksOpen, setBookmarksOpen] = useState<boolean>(false);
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

  const bookmarks = state.bookmarks ?? [];
  const daysLeft = getDaysUntilExam(settings.examDate);

  const handleNavigateModule = useCallback(
    (moduleId: string, exerciseId?: string) => {
      setSelectedModuleId(moduleId);
      setScrollToExerciseId(exerciseId ?? null);
      setActiveView('modules');
    },
    [],
  );

  const handleJumpBookmark = useCallback(
    (item: StudyBookmark) => {
      handleNavigateModule(item.moduleId, item.exerciseId);
    },
    [handleNavigateModule],
  );

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row text-[var(--ink-primary)]">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        settings={settings}
        onUpdateSettings={updateSettings}
        onResetSettings={resetUiSettings}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        bookmarkCount={bookmarks.length}
        overallPercent={overallPercent}
        masteredCount={stats.masteredCount}
        totalExercises={totalExercises}
        onExportJson={exportProgressJson}
        onImportJson={importProgressJson}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile / Tablet Top Bar */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between gap-2 glass-surface-strong !border-x-0 !border-t-0 rounded-none px-3.5 sm:px-5 py-2.5 lg:hidden">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 text-[var(--ink-primary)] shrink-0 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-[var(--ink-primary)]">
                Giải tích MA006
              </div>
              {daysLeft !== null && (
                <div className="truncate text-[11px] font-medium accent-text">
                  {daysLeft > 0 ? `Còn ${daysLeft} ngày thi CK` : daysLeft === 0 ? 'Hôm nay thi CK' : 'Đã qua ngày thi'}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setBookmarksOpen(true)}
              aria-label="Mở danh sách đã lưu"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 text-[var(--amber)] cursor-pointer"
            >
              <Bookmark className="h-4 w-4" />
              {bookmarks.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[var(--amber)] text-white text-[10px] font-bold flex items-center justify-center">
                  {bookmarks.length}
                </span>
              )}
            </button>
            <UiCustomizer
              settings={settings}
              onUpdate={updateSettings}
              onReset={resetUiSettings}
              placement="down"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm nhanh"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 text-[var(--ink-primary)] cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 pb-24 sm:px-6 sm:pb-8 lg:px-8">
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
              onToggleBookmark={toggleBookmark}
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

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Điều hướng di động"
        className="no-print sm:hidden fixed bottom-0 inset-x-0 z-40 glass-surface-strong !border-x-0 !border-b-0 rounded-none pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5">
          {MOBILE_NAV.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`flex flex-col items-center justify-center gap-1 min-h-[56px] px-1 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'accent-text'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateModule={handleNavigateModule}
        onNavigateView={setActiveView}
        onOpenVideo={setActiveVideo}
      />

      <BookmarksModal
        open={bookmarksOpen}
        bookmarks={bookmarks}
        onClose={() => setBookmarksOpen(false)}
        onRemove={toggleBookmark}
        onJump={handleJumpBookmark}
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
