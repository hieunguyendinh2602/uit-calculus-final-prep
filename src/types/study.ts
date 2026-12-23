export type AppView = 'roadmap' | 'modules' | 'videos' | 'flashcards' | 'exam';

export type Difficulty = 'basic' | 'medium' | 'uit-exam';

export type ExerciseConfidence = 'todo' | 'hinted' | 'mastered';

export type FlashcardMastery = 'learning' | 'known';

export interface SourceRef {
  title: string;
  location: string;
  url: string;
}

export interface VideoChapterRef {
  videoId: string;
  label: string;
  timeLabel: string;
  startSeconds: number;
  relevance?: 'core' | 'legacy-skip' | 'strategy';
}

export interface VideoResource {
  id: string;
  title: string;
  channel: string;
  durationLabel: string;
  url: string;
  category: 'core-review' | 'past-exam' | 'bht-training' | 'strategy';
  summary: string;
  warningNote?: string;
  chapters: {
    label: string;
    timeLabel: string;
    startSeconds: number;
    moduleId?: string;
    relevantToNewSyllabus: boolean;
  }[];
}

export interface FormulaCard {
  id: string;
  name: string;
  formula: string;
  whenToUse: string;
  priority: 'bat-buoc' | 'an-diem-cao';
  trapNote?: string;
}

export interface DirectionCheck {
  prompt: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface StepCheckpoint {
  id: string;
  label: string;
  placeholder?: string;
  expectedValue: number;
  expectedDisplay: string;
  tolerance?: number;
  hint?: string;
}

export interface Exercise {
  id: string;
  moduleId: string;
  title: string;
  difficulty: Difficulty;
  sourceLabel: string;
  statement: string;
  directionCheck?: DirectionCheck;
  checkpoints?: StepCheckpoint[];
  hints: string[];
  examSolution: string[];
  beginnerSolution: string[];
  casioTip?: string;
  videoRef?: VideoChapterRef;
}

export interface ErrorSpotStep {
  label: string;
  content: string;
}

export interface ErrorSpotExercise {
  id: string;
  moduleId: string;
  title: string;
  problemStatement: string;
  steps: ErrorSpotStep[];
  buggyStepIndices: number[];
  deductedPoints: string;
  explanation: string;
  correctedStep: string;
}

export interface LessonSection {
  id: string;
  title: string;
  intuition: string;
  formulas: FormulaCard[];
  uitTemplateTitle: string;
  uitTemplateSteps: string[];
  casioChecks?: string[];
}

export interface StudyModule {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  examWeight: string;
  estimatedTime: string;
  hasRegionVisualizer?: boolean;
  has3DCoordDiagram?: boolean;
  sourceRefs: SourceRef[];
  videoRefs: VideoChapterRef[];
  sections: LessonSection[];
  exercises: Exercise[];
  errorSpots: ErrorSpotExercise[];
}

export interface RoadmapChecklistItem {
  id: string;
  label: string;
  type: 'lesson' | 'exercise' | 'video' | 'flashcard' | 'exam';
  targetView: AppView;
  targetId?: string;
}

export interface RoadmapDay {
  day: number;
  week: 1 | 2;
  title: string;
  goal: string;
  durationLabel: string;
  moduleIds: string[];
  checklist: RoadmapChecklistItem[];
  videoRefs: VideoChapterRef[];
}

export interface FlashcardItem {
  id: string;
  deck: 'formula' | 'pattern';
  moduleId: string;
  moduleLabel: string;
  front: string;
  back: string;
  trapNote?: string;
}

export interface MockRubricItem {
  id: string;
  label: string;
  points: number;
  moduleId: string;
}

export interface MockExamQuestion {
  id: string;
  numberLabel: string;
  title: string;
  points: number;
  moduleId: string;
  statement: string;
  checkpoints?: StepCheckpoint[];
  rubric: MockRubricItem[];
  examSolution: string[];
  beginnerSolution: string[];
  casioTip?: string;
}

export interface MockExam {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  totalPoints: number;
  questions: MockExamQuestion[];
}

export interface MockExamAttempt {
  examId: string;
  checkedRubricIds: string[];
  score: number;
  totalPoints: number;
  savedAt: string;
}

export interface StudyBookmark {
  id: string;
  kind: 'module' | 'exercise';
  moduleId: string;
  exerciseId?: string;
  title: string;
  badge: string;
}

export interface StudyProgressState {
  version: number;
  theme: 'light' | 'dark';
  completedChecklistIds: string[];
  exerciseStatus: Record<string, ExerciseConfidence>;
  exerciseNotes: Record<string, string>;
  solvedErrorSpotIds: string[];
  flashcardStatus: Record<string, FlashcardMastery>;
  examAttempts: Record<string, MockExamAttempt>;
  bookmarks?: StudyBookmark[];
}
