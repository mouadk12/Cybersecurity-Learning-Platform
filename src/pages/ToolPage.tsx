import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, Search, Shield } from '../components/Icons';
import {
  getDomainById,
  getToolById,
  Lesson,
  Tool,
} from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';

interface ToolPageProps {
  toolId: string;
}

type DifficultyFilter = 'all' | 'Beginner' | 'Intermediate' | 'Advanced';
type CompletionFilter = 'all' | 'completed' | 'not-completed';
type ToolLesson = Lesson & { moduleTitle: string };

const estimateToolDuration = (tool: Tool): string => {
  const totalMinutes = tool.estimatedSessions * 75;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
};

const ToolPage: React.FC<ToolPageProps> = ({ toolId }) => {
  const progress = useProgress();
  const [searchParams, setSearchParams] = useSearchParams();

  const tool = useMemo(() => getToolById(toolId), [toolId]);
  const toolLessons = useMemo<ToolLesson[]>(() => {
    if (!tool) return [];
    return tool.modules.flatMap(module =>
      module.lessons.map(lesson => ({
        ...lesson,
        moduleTitle: module.title,
      })),
    );
  }, [tool]);

  const requestedLessonId = searchParams.get('lesson');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    requestedLessonId,
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] =
    useState<DifficultyFilter>('all');
  const [filterStatus, setFilterStatus] =
    useState<CompletionFilter>('all');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const [sessionTimer, setSessionTimer] = useState<{
    active: boolean;
    duration: '60' | '75' | '90';
    elapsed: number;
  }>({ active: false, duration: '75', elapsed: 0 });

  const elapsedRef = useRef(0);
  const committedSecondsRef = useRef(0);

  // Keep the selected lesson in sync with the URL (used by Continue Learning).
  useEffect(() => {
    if (
      requestedLessonId &&
      toolLessons.some(lesson => lesson.id === requestedLessonId)
    ) {
      setSelectedLessonId(requestedLessonId);
    } else {
      setSelectedLessonId(null);
    }
  }, [requestedLessonId, toolLessons]);

  // Tick the timer while it is active.
  useEffect(() => {
    if (!sessionTimer.active) return;

    const intervalId = window.setInterval(() => {
      setSessionTimer(previous =>
        previous.active
          ? { ...previous, elapsed: previous.elapsed + 1 }
          : previous,
      );
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [sessionTimer.active]);

  useEffect(() => {
    elapsedRef.current = sessionTimer.elapsed;
  }, [sessionTimer.elapsed]);

  const selectedLesson =
    toolLessons.find(lesson => lesson.id === selectedLessonId) || null;

  const filteredLessons = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return toolLessons.filter(lesson => {
      if (
        filterDifficulty !== 'all' &&
        lesson.difficulty !== filterDifficulty
      ) {
        return false;
      }

      const isComplete = progress.isLessonComplete(lesson.id);
      if (filterStatus === 'completed' && !isComplete) return false;
      if (filterStatus === 'not-completed' && isComplete) return false;

      if (showBookmarksOnly && !progress.isBookmarked(lesson.id)) return false;

      if (query === '') return true;

      return (
        lesson.title.toLowerCase().includes(query) ||
        lesson.moduleTitle.toLowerCase().includes(query) ||
        lesson.objectives.some(objective =>
          objective.toLowerCase().includes(query),
        )
      );
    });
  }, [
    toolLessons,
    filterDifficulty,
    filterStatus,
    showBookmarksOnly,
    searchQuery,
    progress.completedLessonSet,
    progress.bookmarkSet,
  ]);

  const commitTimerTime = () => {
    const delta = elapsedRef.current - committedSecondsRef.current;
    if (delta > 0) {
      committedSecondsRef.current = elapsedRef.current;
      progress.addStudyTime(delta);
    }
  };

  const startTimer = () => {
    setSessionTimer(previous => ({ ...previous, active: true }));
  };

  const pauseTimer = () => {
    commitTimerTime();
    setSessionTimer(previous => ({ ...previous, active: false }));
  };

  const resetTimer = () => {
    commitTimerTime();
    committedSecondsRef.current = 0;
    setSessionTimer(previous => ({
      active: false,
      duration: previous.duration,
      elapsed: 0,
    }));
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const openLesson = (lesson: ToolLesson) => {
    commitTimerTime();
    committedSecondsRef.current = 0;
    setSessionTimer({
      active: false,
      duration: lesson.sessionDuration,
      elapsed: 0,
    });
    setSelectedLessonId(lesson.id);
    setSearchParams({ lesson: lesson.id }, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeLesson = () => {
    commitTimerTime();
    setSessionTimer(previous => ({ ...previous, active: false }));
    setSelectedLessonId(null);
    setSearchParams({}, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLessonComplete = (lessonId: string) => {
    if (!progress.isLessonComplete(lessonId)) {
      commitTimerTime();
    }
    progress.toggleLessonComplete(lessonId);
  };

  if (!tool) {
    return (
      <div className="min-h-screen bg-background text-foreground p-8">
        <h1 className="text-2xl font-bold mb-3">Tool not found</h1>
        <p className="text-muted-foreground mb-4">
          The requested tool does not exist in the curriculum.
        </p>
        <Link to="/" className="text-primary hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const domain = getDomainById(tool.domainId);
  const assessment = progress.getAssessment(tool.id);
  const toolProgress = progress.toolProgressFor(tool.id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-header/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Shield className="h-5 w-5 text-accent shrink-0" />
            <div className="min-w-0">
              <Link
                to="/"
                className="text-xs text-primary hover:underline block"
              >
                ← Dashboard
              </Link>
              <h1 className="text-lg sm:text-xl font-bold truncate">
                {tool.name}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search this tool's lessons..."
                aria-label="Search this tool's lessons"
                value={searchQuery}
                onChange={event => setSearchQuery(event.target.value)}
                className="pl-9 w-full sm:w-64 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <button
              onClick={() => setShowBookmarksOnly(previous => !previous)}
              className="rounded-md bg-secondary/50 px-3 py-2 text-sm font-medium text-secondary hover:bg-secondary/60 inline-flex items-center gap-1"
            >
              <Bookmark className="h-3.5 w-3.5" />
              {showBookmarksOnly ? 'All lessons' : 'Bookmarks'}
            </button>

            <button
              onClick={progress.toggleTheme}
              className="rounded-md bg-muted px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/90"
            >
              {progress.theme === 'dark' ? 'Light theme' : 'Dark theme'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-2">{tool.name}</h2>
              <p className="text-muted-foreground">{tool.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  {tool.difficulty}
                </span>
                <span className="rounded-md bg-success/10 px-2 py-1 text-xs font-medium text-success">
                  {tool.estimatedSessions} sessions
                </span>
                <span className="rounded-md bg-muted/50 px-2 py-1 text-xs font-medium text-muted-foreground">
                  {estimateToolDuration(tool)}
                </span>
                <span className="rounded-md bg-muted/50 px-2 py-1 text-xs font-medium text-muted-foreground">
                  {tool.category}
                </span>
                <span className="rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent">
                  {domain?.title || 'Unknown Domain'}
                </span>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>Tool progress</span>
                  <span className="font-medium">{toolProgress}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-success"
                    style={{ width: `${toolProgress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-muted/10 p-4">
              <div
                className="h-10 w-10 rounded-md mb-3 border border-border"
                style={{
                  backgroundColor: tool.color || 'rgb(var(--border-rgb))',
                }}
              />
              <div className="text-sm text-muted-foreground mb-1">
                Assessment
              </div>
              {assessment ? (
                <p className="text-sm">
                  Last score: <strong>{assessment.score}%</strong>
                  {assessment.passed ? ' • Passed' : ' • Not passed'} (
                  {assessment.attempts} attempt
                  {assessment.attempts === 1 ? '' : 's'})
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Not attempted yet.
                </p>
              )}
              <Link
                to={`/tools/${tool.id}/assessment`}
                className="mt-3 inline-block rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Open Assessment
              </Link>
            </div>
          </div>
        </section>

        {selectedLesson ? (
          <section>
            <button
              onClick={closeLesson}
              className="text-sm text-primary hover:underline mb-4"
            >
              ← Back to lessons
            </button>

            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-xl font-bold">{selectedLesson.title}</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedLesson.moduleTitle} •{' '}
                  {selectedLesson.durationMinutes} minute session •{' '}
                  {selectedLesson.level}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => progress.toggleBookmark(selectedLesson.id)}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium inline-flex items-center gap-1 ${
                    progress.isBookmarked(selectedLesson.id)
                      ? 'bg-warning/20 text-warning'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  {progress.isBookmarked(selectedLesson.id)
                    ? 'Bookmarked'
                    : 'Bookmark'}
                </button>
                <button
                  onClick={() => toggleLessonComplete(selectedLesson.id)}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    progress.isLessonComplete(selectedLesson.id)
                      ? 'bg-success/20 text-success'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  {progress.isLessonComplete(selectedLesson.id)
                    ? 'Mark as not completed'
                    : 'Mark session complete'}
                </button>
              </div>
            </div>

            <div className="mb-6 p-4 rounded-lg border border-border bg-muted/20">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium">Session timer</span>
                <button
                  onClick={sessionTimer.active ? pauseTimer : startTimer}
                  className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  {sessionTimer.active ? 'Pause' : 'Start'}
                </button>
                <button
                  onClick={resetTimer}
                  className="rounded-md bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted/80"
                >
                  Reset
                </button>
                <select
                  value={sessionTimer.duration}
                  onChange={event =>
                    setSessionTimer(previous => ({
                      ...previous,
                      duration: event.target.value as '60' | '75' | '90',
                    }))
                  }
                  className="rounded-md border border-border bg-background px-2 py-1.5 text-sm"
                  aria-label="Session duration"
                >
                  <option value="60">60 min</option>
                  <option value="75">75 min</option>
                  <option value="90">90 min</option>
                </select>
                <span className="text-sm font-medium tabular-nums">
                  {formatTime(sessionTimer.elapsed)}
                </span>
                <span className="text-xs text-muted-foreground">
                  Total study time:{' '}
                  {progress.formatStudyTime(progress.totalStudyTimeSeconds)}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-sm mb-2">
                  A. Learning Objectives
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  {selectedLesson.objectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">B. Theory</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedLesson.theory}
                </p>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">C. Tool Overview</h3>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>
                    <strong>What it is:</strong>{' '}
                    {selectedLesson.toolOverview.whatItIs}
                  </p>
                  <p>
                    <strong>Why it exists:</strong>{' '}
                    {selectedLesson.toolOverview.whyItExists}
                  </p>
                  <p>
                    <strong>Domain:</strong>{' '}
                    {selectedLesson.toolOverview.domainBelongsTo}
                  </p>
                  <p>
                    <strong>Problems it solves:</strong>{' '}
                    {selectedLesson.toolOverview.problemsItSolves.join('; ')}
                  </p>
                  <p>
                    <strong>Major features:</strong>{' '}
                    {selectedLesson.toolOverview.majorFeatures.join('; ')}
                  </p>
                  <p>
                    <strong>Strengths:</strong>{' '}
                    {selectedLesson.toolOverview.strengths.join('; ')}
                  </p>
                  <p>
                    <strong>Limitations:</strong>{' '}
                    {selectedLesson.toolOverview.limitations.join('; ')}
                  </p>
                  <p>
                    <strong>Professional use:</strong>{' '}
                    {selectedLesson.toolOverview.professionalUse}
                  </p>
                  <p>
                    <strong>Similar tools:</strong>{' '}
                    {selectedLesson.toolOverview.comparisonWithSimilar}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">
                  D. Practical Demonstration
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Type: {selectedLesson.practicalDemonstration.type}
                </p>
                <div className="space-y-3">
                  {selectedLesson.practicalDemonstration.steps.map(step => (
                    <div
                      key={step.step}
                      className="rounded-md border border-border p-3"
                    >
                      <div className="font-medium text-sm">
                        Step {step.step}: {step.title}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {step.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        <strong>Purpose:</strong> {step.purpose}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-3">
                  <div className="text-sm font-medium mb-1">
                    Expected observations
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    {selectedLesson.practicalDemonstration.expectedObservations.map(
                      (observation, index) => (
                        <li key={index}>{observation}</li>
                      ),
                    )}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">
                  E. Independent Practice
                </h3>
                <p className="text-sm text-muted-foreground">
                  {selectedLesson.independentPractice.task}
                </p>
                {selectedLesson.independentPractice.hints.length > 0 && (
                  <div className="mt-2 text-sm text-muted-foreground">
                    <strong>Hints:</strong>{' '}
                    {selectedLesson.independentPractice.hints.join(' · ')}
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-2">
                  Work through this task independently before checking the
                  knowledge review answers.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">F. Verification</h3>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  {selectedLesson.verification.criteria.map(
                    (criterion, index) => (
                      <li key={index}>{criterion}</li>
                    ),
                  )}
                </ul>
                <p className="text-sm text-muted-foreground mt-2">
                  <strong>How to check:</strong>{' '}
                  {selectedLesson.verification.howToCheck}
                </p>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">
                  G. Common Mistakes
                </h3>
                <div className="space-y-2">
                  {selectedLesson.commonMistakes.map((mistake, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-md bg-warning/10"
                    >
                      <p className="font-medium text-warning mb-1">
                        {mistake.mistake}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <strong>Why it occurs:</strong> {mistake.whyItOccurs}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <strong>How to avoid:</strong> {mistake.howToAvoid}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">
                  H. Knowledge Review
                </h3>
                <div className="space-y-2">
                  {selectedLesson.knowledgeReview.questions.map(
                    (question, index) => (
                      <div
                        key={index}
                        className="p-3 rounded-md bg-muted/50"
                      >
                        <p className="font-medium">{question}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {selectedLesson.knowledgeReview.answers[index]}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-sm mb-2">I. Notes</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {selectedLesson.notesPrompt}
                </p>
                <textarea
                  value={progress.notesByLesson[selectedLesson.id] || ''}
                  onChange={event =>
                    progress.setNote(selectedLesson.id, event.target.value)
                  }
                  className="w-full min-h-32 rounded-md border border-border bg-background p-3 text-sm focus:outline-none focus:border-primary"
                  placeholder="Write your notes for this lesson..."
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Notes are saved automatically in this browser.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pb-6">
                <button
                  onClick={() => toggleLessonComplete(selectedLesson.id)}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    progress.isLessonComplete(selectedLesson.id)
                      ? 'bg-success/20 text-success'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  {progress.isLessonComplete(selectedLesson.id)
                    ? 'Session completed'
                    : 'Mark session complete'}
                </button>
                <Link
                  to={`/tools/${tool.id}/assessment`}
                  className="rounded-md bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted/80"
                >
                  Take tool assessment
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section className="mb-8">
              <h2 className="text-lg font-medium mb-3">Curriculum Overview</h2>
              <p className="text-muted-foreground mb-4">
                {tool.modules.length} modules with {toolLessons.length} lessons
              </p>
              {tool.modules.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {tool.modules.map(module => (
                    <div
                      key={module.id}
                      className="p-3 rounded-lg border border-border bg-muted/10"
                    >
                      <div className="font-medium">{module.title}</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {module.description}
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">
                        {module.lessons.length} lessons
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No modules have been authored for this tool yet.
                </p>
              )}
            </section>

            <section>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <h2 className="text-lg font-medium">Lessons</h2>
                <span className="text-sm text-muted-foreground">
                  {filteredLessons.length} of {toolLessons.length} shown
                </span>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                <button
                  onClick={() => setFilterDifficulty('all')}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    filterDifficulty === 'all'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 text-primary hover:bg-primary/20'
                  }`}
                >
                  All
                </button>
                {(['Beginner', 'Intermediate', 'Advanced'] as const).map(
                  difficulty => (
                    <button
                      key={difficulty}
                      onClick={() => setFilterDifficulty(difficulty)}
                      className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                        filterDifficulty === difficulty
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted/50 text-primary hover:bg-primary/20'
                      }`}
                    >
                      {difficulty}
                    </button>
                  ),
                )}
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    filterStatus === 'all'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 text-primary hover:bg-primary/20'
                  }`}
                >
                  All statuses
                </button>
                <button
                  onClick={() => setFilterStatus('completed')}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    filterStatus === 'completed'
                      ? 'bg-success text-success-foreground'
                      : 'bg-muted/50 text-primary hover:bg-success/20'
                  }`}
                >
                  Completed
                </button>
                <button
                  onClick={() => setFilterStatus('not-completed')}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                    filterStatus === 'not-completed'
                      ? 'bg-warning text-warning-foreground'
                      : 'bg-muted/50 text-primary hover:bg-warning/20'
                  }`}
                >
                  Not completed
                </button>
              </div>

              {filteredLessons.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredLessons.map(lesson => (
                    <div
                      key={lesson.id}
                      className="group rounded-lg border border-border hover:border-primary transition-colors p-3 bg-muted/10"
                    >
                      <button
                        type="button"
                        onClick={() => openLesson(lesson)}
                        className="text-left w-full"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-medium">{lesson.title}</div>
                          <span
                            className={`text-xs rounded px-1.5 py-0.5 whitespace-nowrap ${
                              progress.isLessonComplete(lesson.id)
                                ? 'bg-success/20 text-success'
                                : 'bg-muted/50 text-muted-foreground'
                            }`}
                          >
                            {progress.isLessonComplete(lesson.id)
                              ? 'Completed'
                              : 'Not started'}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {lesson.moduleTitle} • {lesson.durationMinutes} min •{' '}
                          {lesson.difficulty}
                        </div>
                      </button>
                      <div className="mt-2 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => progress.toggleBookmark(lesson.id)}
                          className={`text-xs inline-flex items-center gap-1 ${
                            progress.isBookmarked(lesson.id)
                              ? 'text-warning'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <Bookmark className="h-3 w-3" />
                          {progress.isBookmarked(lesson.id)
                            ? 'Bookmarked'
                            : 'Bookmark'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openLesson(lesson)}
                          className="text-xs text-primary hover:underline"
                        >
                          Open lesson →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No lessons match the current search and filters.
                </p>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default ToolPage;
