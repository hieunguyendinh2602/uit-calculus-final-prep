import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Flame,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Save,
} from 'lucide-react';
import { MOCK_EXAMS } from '../data/mockExams';
import { CHEAT_SHEET_BLOCKS, EXAM_90MIN_STRATEGY } from '../data/cheatSheet';
import { SPRINT_24H_PHASES, TOP_10_EXAM_TRAPS } from '../data/sprint24h';
import { STUDY_MODULES } from '../data/modules';
import type { MockExamAttempt, StudyProgressState } from '../types/study';
import { MathBlock, MathText } from '../components/MathText';
import { StepCheckpointBox } from '../components/StepCheckpointBox';

interface ExamAndSheetViewProps {
  progress: StudyProgressState;
  onSaveAttempt: (attempt: MockExamAttempt) => void;
  onToggleChecklist: (id: string) => void;
  onNavigateModule: (moduleId: string) => void;
}

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ExamAndSheetView: React.FC<ExamAndSheetViewProps> = ({
  progress,
  onSaveAttempt,
  onToggleChecklist,
  onNavigateModule,
}) => {
  const [subTab, setSubTab] = useState<'exam' | 'sprint24h' | 'cheatsheet'>('exam');
  const [examId, setExamId] = useState<string>(MOCK_EXAMS[0].id);

  const exam = useMemo(
    () => MOCK_EXAMS.find((e) => e.id === examId) ?? MOCK_EXAMS[0],
    [examId],
  );

  // Timer state (90 mins = 5400s)
  const [secondsLeft, setSecondsLeft] = useState<number>(exam.durationMinutes * 60);
  const [running, setRunning] = useState<boolean>(false);

  // Self-grading rubric state
  const [checkedIds, setCheckedIds] = useState<string[]>(
    () => progress.examAttempts[exam.id]?.checkedRubricIds ?? [],
  );
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [solMode, setSolMode] = useState<Record<string, 'exam' | 'beginner'>>({});
  const [savedBanner, setSavedBanner] = useState<boolean>(false);

  useEffect(() => {
    setCheckedIds(progress.examAttempts[exam.id]?.checkedRubricIds ?? []);
    setSecondsLeft(exam.durationMinutes * 60);
    setRunning(false);
    setSavedBanner(false);
  }, [exam.id, exam.durationMinutes, progress.examAttempts]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const toggleRubric = (id: string) => {
    setSavedBanner(false);
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const scoreInfo = useMemo(() => {
    let earned = 0;
    const byModule: Record<string, { earned: number; total: number }> = {};

    for (const q of exam.questions) {
      for (const r of q.rubric) {
        if (!byModule[r.moduleId]) {
          byModule[r.moduleId] = { earned: 0, total: 0 };
        }
        byModule[r.moduleId].total += r.points;
        if (checkedIds.includes(r.id)) {
          earned += r.points;
          byModule[r.moduleId].earned += r.points;
        }
      }
    }

    const weakModules = Object.entries(byModule)
      .map(([moduleId, val]) => {
        const mod = STUDY_MODULES.find((m) => m.id === moduleId);
        return {
          moduleId,
          title: mod ? `${mod.code}: ${mod.title}` : moduleId,
          earned: val.earned,
          total: val.total,
          lost: Number((val.total - val.earned).toFixed(2)),
        };
      })
      .filter((x) => x.lost > 0)
      .sort((a, b) => b.lost - a.lost);

    return {
      earned: Number(earned.toFixed(2)),
      weakModules,
    };
  }, [exam, checkedIds]);

  const weaknessAnalytics = useMemo(() => {
    const attemptList = Object.values(progress.examAttempts);
    const examByMod: Record<string, { earned: number; total: number }> = {};

    for (const att of attemptList) {
      const targetExam = MOCK_EXAMS.find((e) => e.id === att.examId);
      if (!targetExam) continue;
      for (const q of targetExam.questions) {
        for (const r of q.rubric) {
          if (!examByMod[r.moduleId]) examByMod[r.moduleId] = { earned: 0, total: 0 };
          examByMod[r.moduleId].total += r.points;
          if (att.checkedRubricIds.includes(r.id)) {
            examByMod[r.moduleId].earned += r.points;
          }
        }
      }
    }

    const moduleRows = STUDY_MODULES.map((mod) => {
      const totalEx = mod.exercises.length;
      const masteredEx = mod.exercises.filter(
        (ex) => progress.exerciseStatus[ex.id] === 'mastered',
      ).length;
      const examStat = examByMod[mod.id];
      const examRatio = examStat && examStat.total > 0 ? examStat.earned / examStat.total : null;
      const exRatio = totalEx > 0 ? masteredEx / totalEx : 1;
      const priorityScore = examRatio !== null ? examRatio * 0.65 + exRatio * 0.35 : exRatio;

      return {
        moduleId: mod.id,
        code: mod.code,
        title: mod.title,
        examWeight: mod.examWeight,
        masteredEx,
        totalEx,
        examEarned: examStat ? Number(examStat.earned.toFixed(2)) : null,
        examTotal: examStat ? Number(examStat.total.toFixed(2)) : null,
        examRatio,
        priorityScore,
      };
    }).sort((a, b) => a.priorityScore - b.priorityScore);

    const sprintItems = SPRINT_24H_PHASES.flatMap((p) => p.items);
    const sprintDone = sprintItems.filter((it) =>
      progress.completedChecklistIds.includes(it.id),
    ).length;

    return {
      attemptedCount: attemptList.length,
      moduleRows,
      sprintDone,
      sprintTotal: sprintItems.length,
    };
  }, [progress.examAttempts, progress.exerciseStatus, progress.completedChecklistIds]);

  const handleSaveScore = () => {
    onSaveAttempt({
      examId: exam.id,
      checkedRubricIds: checkedIds,
      score: scoreInfo.earned,
      totalPoints: exam.totalPoints,
      savedAt: new Date().toISOString(),
    });
    setSavedBanner(true);
  };

  return (
    <div className="space-y-6">
      {/* Sub-tab switch */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setSubTab('exam')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium ${
              subTab === 'exam'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            Thi thử 90 phút ({MOCK_EXAMS.length} đề)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('sprint24h')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium ${
              subTab === 'sprint24h'
                ? 'bg-[var(--amber)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Flame className="h-4 w-4" />
            Ôn cấp tốc 24h &amp; Điểm yếu
          </button>
          <button
            type="button"
            onClick={() => setSubTab('cheatsheet')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium ${
              subTab === 'cheatsheet'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <FileText className="h-4 w-4" />
            Bảng công thức 1 trang (Cheat Sheet)
          </button>
        </div>

        {subTab === 'cheatsheet' && (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)]"
          >
            <Printer className="h-4 w-4 text-[var(--accent)]" />
            In / Lưu PDF Cheat Sheet
          </button>
        )}
      </div>

      {subTab === 'exam' ? (
        <div className="space-y-5">
          {/* Exam picker + Timer */}
          <header className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {MOCK_EXAMS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setExamId(m.id)}
                  className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    exam.id === m.id
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {m.title}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  {exam.title}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {exam.subtitle} (Tự luận · Đóng tài liệu · Dùng Casio 580/880)
                </p>
              </div>

              {/* Countdown */}
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                <Clock
                  className={`h-4 w-4 ${
                    secondsLeft < 600 ? 'text-[var(--rose)]' : 'text-[var(--accent)]'
                  }`}
                />
                <span
                  className={`font-mono text-lg font-bold ${
                    secondsLeft < 600 ? 'text-[var(--rose)]' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {formatTimer(secondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white"
                >
                  {running ? (
                    <>
                      <Pause className="h-3.5 w-3.5" /> Tạm dừng
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> Bấm giờ
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(exam.durationMinutes * 60);
                  }}
                  aria-label="Đặt lại đồng hồ 90 phút"
                  className="inline-flex min-h-[34px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 text-xs text-[var(--ink-secondary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </header>

          {/* Questions */}
          <div className="space-y-4">
            {exam.questions.map((q) => {
              const isOpen = Boolean(openSolutions[q.id]);
              const mode = solMode[q.id] ?? 'exam';

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                        {q.numberLabel} ({q.points}đ)
                      </span>
                      <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                        {q.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSolutions((prev) => ({ ...prev, [q.id]: !isOpen }))
                      }
                      className="min-h-[36px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)]"
                    >
                      {isOpen ? 'Ẩn đáp án & barem' : 'Chấm điểm & Xem đáp án'}
                    </button>
                  </div>

                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-sm sm:text-[15px]">
                    <MathText text={q.statement} />
                  </div>

                  {q.checkpoints && q.checkpoints.length > 0 && (
                    <StepCheckpointBox key={q.id} checkpoints={q.checkpoints} />
                  )}

                  {/* Rubric Checklist */}
                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                    <div className="text-xs font-semibold text-[var(--ink-secondary)] mb-2">
                      Tự chấm theo barem từng ý (tick vào ý bạn làm đúng trên giấy):
                    </div>
                    <div className="space-y-1.5">
                      {q.rubric.map((r) => {
                        const checked = checkedIds.includes(r.id);
                        return (
                          <label
                            key={r.id}
                            className={`flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-xs sm:text-sm cursor-pointer transition-colors ${
                              checked
                                ? 'border-[var(--emerald)] bg-[var(--emerald-soft)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleRubric(r.id)}
                                className="h-4 w-4 accent-[var(--emerald)]"
                              />
                              <span className="text-[var(--ink-primary)]">{r.label}</span>
                            </span>
                            <span className="font-mono text-xs font-semibold text-[var(--emerald)] shrink-0">
                              +{r.points}đ
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
                        <span className="text-xs font-semibold text-[var(--ink-secondary)]">
                          Bài giải tham khảo:
                        </span>
                        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              setSolMode((p) => ({ ...p, [q.id]: 'exam' }))
                            }
                            className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium ${
                              mode === 'exam'
                                ? 'bg-[var(--accent)] text-white'
                                : 'text-[var(--ink-secondary)]'
                            }`}
                          >
                            Trình bày giấy thi
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setSolMode((p) => ({ ...p, [q.id]: 'beginner' }))
                            }
                            className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium ${
                              mode === 'beginner'
                                ? 'bg-[var(--emerald)] text-white'
                                : 'text-[var(--ink-secondary)]'
                            }`}
                          >
                            Giải thích chi tiết
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        {(mode === 'exam' ? q.examSolution : q.beginnerSolution).map(
                          (line, i) => (
                            <MathText key={i} text={line} />
                          ),
                        )}
                      </div>

                      {q.casioTip && (
                        <div className="flex items-start gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-2.5 text-xs">
                          <Calculator className="h-4 w-4 shrink-0 text-[var(--accent)] mt-0.5" />
                          <MathText text={q.casioTip} />
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Score Summary & Diagnostic */}
          <section
            aria-label="Kết quả tự chấm đề thi thử"
            className="rounded-xl border border-[var(--accent)] bg-[var(--bg-elevated)] p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[var(--accent)]">
                  Tổng điểm tự chấm
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-[var(--ink-primary)]">
                    {scoreInfo.earned}
                  </span>
                  <span className="font-mono text-base text-[var(--ink-muted)]">
                    / {exam.totalPoints} điểm
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveScore}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                <Save className="h-4 w-4" />
                Lưu điểm vào tiến độ
              </button>
            </div>

            {savedBanner && (
              <div className="flex items-center gap-2 rounded-lg bg-[var(--emerald-soft)] px-3 py-2 text-xs font-medium text-[var(--emerald)]">
                <CheckCircle2 className="h-4 w-4" />
                Đã lưu kết quả {scoreInfo.earned}/{exam.totalPoints} vào trình duyệt!
              </div>
            )}

            {scoreInfo.weakModules.length > 0 && (
              <div className="border-t border-[var(--border-hairline)] pt-3">
                <div className="text-xs font-semibold text-[var(--ink-secondary)] mb-2">
                  Chuyên đề bị mất điểm — nên ưu tiên vá ngay:
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {scoreInfo.weakModules.map((wm) => (
                    <button
                      key={wm.moduleId}
                      type="button"
                      onClick={() => onNavigateModule(wm.moduleId)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-left text-xs hover:border-[var(--accent)]"
                    >
                      <span className="font-medium text-[var(--ink-primary)] truncate">
                        {wm.title}
                      </span>
                      <span className="font-mono font-semibold text-[var(--rose)] shrink-0">
                        Mất {wm.lost}đ
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      ) : subTab === 'sprint24h' ? (
        <div className="space-y-6">
          <header className="rounded-xl border border-[var(--amber)] bg-[var(--bg-elevated)] p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                Chế độ Ôn cấp tốc 24h &amp; Phân tích điểm yếu
              </h1>
              <span className="rounded-full bg-[var(--amber-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--amber)]">
                {weaknessAnalytics.sprintDone}/{weaknessAnalytics.sprintTotal} mục hoàn thành
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
              Tổng hợp trực tiếp từ các lần lưu điểm thi thử và mức độ thành thạo bài tập để chỉ ra đúng chương cần vá trước giờ vào phòng thi.
            </p>
          </header>

          {/* Module Weakness Diagnostics */}
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                Bảng phân tích điểm yếu theo chuyên đề
              </h2>
              <span className="text-xs text-[var(--ink-muted)]">
                Đã chấm {weaknessAnalytics.attemptedCount}/{MOCK_EXAMS.length} đề thi thử
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {weaknessAnalytics.moduleRows.map((row) => {
                const isWeak =
                  (row.examRatio !== null && row.examRatio < 0.7) ||
                  row.masteredEx < Math.ceil(row.totalEx * 0.5);
                return (
                  <div
                    key={row.moduleId}
                    className={`rounded-lg border p-3 flex flex-col justify-between gap-2 ${
                      isWeak
                        ? 'border-[var(--amber)] bg-[var(--amber-soft)]/50'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-mono text-[var(--ink-muted)]">
                          {row.code} · {row.examWeight}
                        </div>
                        <div className="text-sm font-semibold text-[var(--ink-primary)]">
                          {row.title}
                        </div>
                      </div>
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-semibold shrink-0 ${
                          isWeak
                            ? 'bg-[var(--rose-soft)] text-[var(--rose)]'
                            : 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                        }`}
                      >
                        {isWeak ? 'Ưu tiên vá' : 'Khá ổn'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
                      <div className="space-x-3 font-mono">
                        <span>
                          Bài tập: {row.masteredEx}/{row.totalEx}
                        </span>
                        <span>
                          Đề thử:{' '}
                          {row.examEarned !== null && row.examTotal !== null
                            ? `${row.examEarned}/${row.examTotal}đ`
                            : 'Chưa chấm'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigateModule(row.moduleId)}
                        className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                      >
                        Ôn ngay <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 24h Sprint Phases */}
          <section className="space-y-4">
            {SPRINT_24H_PHASES.map((phase) => (
              <div
                key={phase.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-3"
              >
                <div>
                  <span className="inline-block rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {phase.windowLabel}
                  </span>
                  <h2 className="mt-1 text-base font-bold text-[var(--ink-primary)]">
                    {phase.title}
                  </h2>
                  <p className="text-xs text-[var(--ink-secondary)]">{phase.goal}</p>
                </div>

                <div className="space-y-2">
                  {phase.items.map((it) => {
                    const checked = progress.completedChecklistIds.includes(it.id);
                    return (
                      <div
                        key={it.id}
                        className={`flex flex-wrap items-start justify-between gap-2 rounded-lg border p-3 transition-colors ${
                          checked
                            ? 'border-[var(--emerald)] bg-[var(--emerald-soft)]/50'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        <label className="flex flex-1 cursor-pointer items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleChecklist(it.id)}
                            className="mt-1 h-4 w-4 accent-[var(--emerald)]"
                          />
                          <div className="space-y-0.5">
                            <div
                              className={`text-xs sm:text-sm font-medium ${
                                checked
                                  ? 'line-through text-[var(--ink-muted)]'
                                  : 'text-[var(--ink-primary)]'
                              }`}
                            >
                              <MathText text={it.label} />
                            </div>
                            <div className="text-xs text-[var(--ink-secondary)]">
                              <MathText text={it.detail} />
                            </div>
                          </div>
                        </label>
                        {it.targetModuleId && (
                          <button
                            type="button"
                            onClick={() => onNavigateModule(it.targetModuleId!)}
                            className="shrink-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)]"
                          >
                            Mở bài
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          {/* Top 10 Exam Traps */}
          <section className="rounded-xl border border-[var(--rose)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-[var(--rose)]" />
              <h2 className="text-base font-bold text-[var(--ink-primary)]">
                10 bẫy mất điểm oan nhất trong phòng thi UIT MA006
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {TOP_10_EXAM_TRAPS.map((trap, idx) => (
                <div
                  key={trap.id}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--rose)]">
                      Bẫy #{idx + 1} · {trap.moduleTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateModule(trap.moduleId)}
                      className="text-[11px] font-medium text-[var(--accent)] hover:underline"
                    >
                      Xem lại lý thuyết
                    </button>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                    <MathText text={trap.title} />
                  </div>
                  <div className="text-xs text-[var(--rose)]">
                    <strong>Hay sai:</strong> <MathText text={trap.wrongPattern} />
                  </div>
                  <div className="text-xs text-[var(--emerald)]">
                    <strong>Làm đúng:</strong> <MathText text={trap.correctPattern} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* Printable Cheat Sheet */
        <div className="print-only-full space-y-5">
          <header className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
            <h1 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
              Cheat Sheet 1 trang — Giải tích Cuối kỳ UIT (MA006.R19)
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
              Tổng hợp toàn bộ công thức theo đúng ký hiệu TS. Phùng Minh Đức (dùng để ôn nhanh trước giờ vào phòng thi đóng tài liệu).
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {CHEAT_SHEET_BLOCKS.map((block) => (
              <section
                key={block.id}
                className="print-break-avoid rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
                  <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    {block.title}
                  </h2>
                  <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                    {block.badge}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {block.items.map((it) => (
                    <div
                      key={it.label}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5"
                    >
                      <div className="text-xs font-semibold text-[var(--ink-primary)]">
                        <MathText text={it.label} />
                      </div>
                      <MathBlock tex={it.formula} display />
                      {it.note && (
                        <div className="text-[11px] text-[var(--ink-muted)]">
                          <MathText text={it.note} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section className="print-break-avoid rounded-xl border border-[var(--emerald)] bg-[var(--emerald-soft)] p-4">
            <h2 className="text-sm sm:text-base font-bold text-[var(--emerald)] mb-2">
              Chiến lược phân bổ 90 phút trong phòng thi UIT
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--ink-primary)]">
              {EXAM_90MIN_STRATEGY.map((s, idx) => (
                <li key={idx}>
                  <MathText text={s} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
};
