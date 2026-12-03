import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, Search, Shield } from '../components/Icons';
import { useProgress } from '../hooks/useProgress';
import { domains, Lesson, Tool } from '../data/curriculum';

interface DashboardProps {
  initialPath?: string;
}

type DifficultyFilter = 'all' | 'Beginner' | 'Intermediate' | 'Advanced';
type CompletionFilter = 'all' | 'completed' | 'not-completed';

const Dashboard: React.FC<DashboardProps> = () => {
  const progress = useProgress();
  const navigate = useNavigate();

  const [sessionTimer, setSessionTimer] = useState<{
    active: boolean;
    duration: '60' | '75' | '90';
    elapsed: number;
  }>({ active: false, duration: '75', elapsed: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [filterByDifficulty, setFilterByDifficulty] =
    useState<DifficultyFilter>('all');
  const [filterByCompletion, setFilterByCompletion] =
    useState<CompletionFilter>('all');
  const [filterByDomain, setFilterByDomain] = useState('all');
  const [importMessage, setImportMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const elapsedRef = useRef(0);
  const committedSecondsRef = useRef(0);

  // Keep the timer running while it is active.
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

  const allTools = useMemo(() => domains.flatMap(domain => domain.tools), []);

  const allLessons = useMemo(
    () =>
      domains.flatMap(domain =>
        domain.tools.flatMap(tool =>
          tool.modules.flatMap(module =>
            module.lessons.map(lesson => ({
              ...lesson,
              toolId: tool.id,
              toolName: tool.name,
              toolColor: tool.color,
              domainId: domain.id,
              domainTitle: domain.title,
            })),
          ),
        ),
      ),
    [],
  );

  const filteredLessons = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allLessons.filter(lesson => {
      if (filterByDomain !== 'all' && lesson.domainId !== filterByDomain) {
        return false;
      }

      if (
        filterByDifficulty !== 'all' &&
        lesson.difficulty !== filterByDifficulty
      ) {
        return false;
      }

      const isComplete = progress.isLessonComplete(lesson.id);
      if (filterByCompletion === 'completed' && !isComplete) return false;
      if (filterByCompletion === 'not-completed' && isComplete) return false;

      if (showBookmarksOnly && !progress.isBookmarked(lesson.id)) return false;

      if (query === '') return true;

      return (
        lesson.title.toLowerCase().includes(query) ||
        lesson.toolName.toLowerCase().includes(query) ||
        lesson.domainTitle.toLowerCase().includes(query) ||
        lesson.objectives.some(objective =>
          objective.toLowerCase().includes(query),
        )
      );
    });
  }, [
    allLessons,
    filterByDomain,
    filterByDifficulty,
    filterByCompletion,
    showBookmarksOnly,
    searchQuery,
    progress.completedLessonSet,
    progress.bookmarkSet,
  ]);

  const filteredTools = useMemo(
    () =>
      allTools.filter(tool => {
        if (filterByDomain !== 'all' && tool.domainId !== filterByDomain) {
          return false;
        }
        if (
          filterByDifficulty !== 'all' &&
          tool.difficulty !== filterByDifficulty
        ) {
          return false;
        }
        if (showBookmarksOnly) {
          const hasBookmarkedLesson = tool.modules.some(module =>
            module.lessons.some(lesson => progress.isBookmarked(lesson.id)),
          );
          if (!hasBookmarkedLesson) return false;
        }
        return true;
      }),
    [
      allTools,
      filterByDomain,
      filterByDifficulty,
      showBookmarksOnly,
      progress.bookmarkSet,
    ],
  );

  const toolsInProgress = filteredTools.filter(tool => {
    const percent = progress.toolProgressFor(tool.id);
    return percent > 0 && percent < 100;
  });

  const handleLessonOpen = (lesson: Lesson & { toolId: string }) => {
    navigate(`/tools/${lesson.toolId}?lesson=${encodeURIComponent(lesson.id)}`);
  };

  const handleContinueLearning = () => {
    const next = progress.nextRecommendedLesson;
    if (next?.tool) {
      navigate(
        `/tools/${next.tool.id}?lesson=${encodeURIComponent(next.lesson.id)}`,
      );
      return;
    }
    navigate('/domains');
  };

  const openDomain = (tools: Tool[]) => {
    if (tools[0]) {
      navigate(`/tools/${tools[0].id}`);
      return;
    }
    navigate('/domains');
  };

  const handleExport = () => {
    const blob = new Blob([progress.exportProgress()], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `cybersecurity-progress-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setImportMessage({
      type: 'success',
      text: 'Progress exported. Keep the JSON file somewhere safe.',
    });
  };

  const handleResetProgress = () => {
    const confirmed = window.confirm(
      'Reset all learning progress? This removes completed sessions, notes, bookmarks, assessment results, study time, and the saved theme. This cannot be undone.',
    );
    if (!confirmed) return;

    progress.resetProgress();
    setImportMessage({
      type: 'success',
      text: 'All learning progress has been reset.',
    });
  };

  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const result = progress.importProgress(text);
      setImportMessage(
        'error' in result
          ? { type: 'error', text: result.error }
          : { type: 'success', text: result.message },
      );
    } catch (error) {
      console.error('Failed to read progress file:', error);
      setImportMessage({
        type: 'error',
        text: 'The selected file could not be read.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-header/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-accent" />
            <h1 className="text-lg sm:text-xl font-bold">
              Cybersecurity Learning Platform
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search lessons..."
                aria-label="Search lessons"
                onChange={event => setSearchQuery(event.target.value)}
                value={searchQuery}
                className="pl-9 w-full sm:w-72 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <button
              onClick={() => setShowBookmarksOnly(previous => !previous)}
              className="rounded-md bg-secondary/50 px-3 py-2 text-sm font-medium text-secondary hover:bg-secondary/60 transition-colors inline-flex items-center gap-1"
              title={showBookmarksOnly ? 'Show all' : 'Show bookmarks only'}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {showBookmarksOnly ? 'All lessons' : 'Bookmarks'}
            </button>

            <button
              onClick={handleContinueLearning}
              className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Continue Learning
            </button>

            <button
              onClick={handleExport}
              className="rounded-md bg-muted px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/90"
            >
              Export
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="rounded-md bg-muted px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/90"
            >
              Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />

            <button
              onClick={handleResetProgress}
              className="rounded-md bg-error/10 px-3 py-2 text-sm font-medium text-error hover:bg-error/20"
            >
              Reset
            </button>

            <button
              onClick={progress.toggleTheme}
              className="rounded-md bg-muted px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/90"
              title="Toggle Theme"
            >
              {progress.theme === 'dark' ? 'Light theme' : 'Dark theme'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        {importMessage && (
          <div
            className={`mb-4 rounded-md px-3 py-2 text-sm ${
              importMessage.type === 'success'
                ? 'bg-success/10 text-success'
                : 'bg-error/20 text-error'
            }`}
            role="status"
          >
            {importMessage.text}
          </div>
        )}

        <section className="mb-6">
          <h2 className="text-lg font-medium mb-2">Welcome Back</h2>
          <p className="text-muted-foreground">
            {progress.userName || 'Learner'}, your learning journey continues.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-lg border border-border bg-muted/20">
            <div className="text-2xl font-bold">
              {progress.completedSessions}
            </div>
            <div className="text-sm text-muted-foreground">
              Completed Sessions
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border bg-muted/20">
            <div className="text-2xl font-bold">{progress.overallProgress}%</div>
            <div className="text-sm text-muted-foreground">
              Overall Progress
            </div>
          </div>
          <div className="p-4 rounded-lg border border-border bg-muted/20">
            <div className="text-2xl font-bold">
              {progress.streakDays}-day streak
            </div>
            <div className="text-sm text-muted-foreground">Study Streak</div>
          </div>
          <div className="p-4 rounded-lg border border-border bg-muted/20">
            <div className="text-2xl font-bold">
              {progress.bookmarks.length}
            </div>
            <div className="text-sm text-muted-foreground">Bookmarks</div>
          </div>
        </section>

        <section className="mb-6 p-4 rounded-lg border border-border bg-muted/20">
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
            {progress.totalStudyTimeSeconds > 0 && (
              <span className="text-xs text-muted-foreground">
                Total study time:{' '}
                {progress.formatStudyTime(progress.totalStudyTimeSeconds)}
              </span>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <label className="text-sm">
            <span className="block mb-1 text-muted-foreground">Domain</span>
            <select
              value={filterByDomain}
              onChange={event => setFilterByDomain(event.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2"
            >
              <option value="all">All domains</option>
              {domains.map(domain => (
                <option key={domain.id} value={domain.id}>
                  {domain.title}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="block mb-1 text-muted-foreground">
              Difficulty
            </span>
            <select
              value={filterByDifficulty}
              onChange={event =>
                setFilterByDifficulty(event.target.value as DifficultyFilter)
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2"
            >
              <option value="all">All difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>
          <label className="text-sm">
            <span className="block mb-1 text-muted-foreground">Completion</span>
            <select
              value={filterByCompletion}
              onChange={event =>
                setFilterByCompletion(event.target.value as CompletionFilter)
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2"
            >
              <option value="all">All sessions</option>
              <option value="completed">Completed</option>
              <option value="not-completed">Not completed</option>
            </select>
          </label>
        </section>

        {filteredLessons.length > 0 ? (
          <section className="mb-8">
            <h2 className="text-lg font-medium mb-3">Recommended Lessons</h2>
            <p className="text-muted-foreground mb-3">
              {filteredLessons.length} lessons matching your criteria
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredLessons.map(lesson => (
                <button
                  key={lesson.id}
                  type="button"
                  className="group text-left rounded-lg border border-border hover:border-primary transition-colors cursor-pointer p-3 bg-muted/10"
                  onClick={() => handleLessonOpen(lesson)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-medium">{lesson.title}</div>
                    <span
                      className={`text-xs rounded px-1.5 py-0.5 ${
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
                    {lesson.durationMinutes} min • {lesson.toolName} •{' '}
                    {lesson.domainTitle}
                  </div>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="mb-8">
            <h2 className="text-lg font-medium mb-3">Recommended Lessons</h2>
            <p className="text-muted-foreground">
              No lessons match your current search and filter criteria. Try
              adjusting the search query or filters.
            </p>
          </section>
        )}

        <section className="mb-8">
          <h2 className="text-lg font-medium mb-3">Tools in Progress</h2>
          {toolsInProgress.length > 0 ? (
            <ul className="space-y-2">
              {toolsInProgress.map(tool => (
                <li
                  key={tool.id}
                  className="flex flex-wrap items-center gap-3 p-3 rounded-lg border border-border"
                >
                  <div
                    className="w-8 h-8 rounded-md flex items-center justify-center border border-border"
                    style={{
                      backgroundColor: tool.color || 'rgb(var(--border-rgb))',
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{tool.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {progress.toolProgressFor(tool.id)}% complete
                      {progress.isToolCompleted(tool.id) ? ' • Completed' : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/tools/${tool.id}`)}
                    className="rounded-md bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/20"
                  >
                    Open
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              No tools in progress. Start with Security Fundamentals &amp; Linux.
            </p>
          )}
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-lg font-medium">Learning Domains</h2>
            <Link
              to="/domains"
              className="text-sm text-primary hover:underline"
            >
              Browse all domains →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {domains.map(domain => (
              <div
                key={domain.id}
                role="button"
                tabIndex={0}
                className="group rounded-lg border border-border hover:border-primary transition-colors cursor-pointer bg-muted/10"
                onClick={() => openDomain(domain.tools)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openDomain(domain.tools);
                  }
                }}
              >
                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-border"
                      style={{ backgroundColor: domain.color }}
                    />
                    <span className="text-lg font-bold text-foreground">
                      {domain.title}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {domain.tools.length} tools
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 line-clamp-3">
                    {domain.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
