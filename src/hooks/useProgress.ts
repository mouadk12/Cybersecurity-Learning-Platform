import { useCallback, useEffect, useMemo, useState } from 'react';
import { allTools, domains, Lesson, Tool, Domain } from '../data/curriculum';

const STORAGE_KEY = 'cybersecurity_platform_progress';
const EXPORT_APP_ID = 'cybersecurity-learning-platform';
const EXPORT_VERSION = 2;

export interface AssessmentRecord {
  score: number;
  passed: boolean;
  attempts: number;
  lastAttemptAt: string | null;
}

export interface ProgressRecord {
  completedLessons: string[];
  notesByLesson: Record<string, string>;
  bookmarks: string[];
  completedTools: string[];
  assessments: Record<string, AssessmentRecord>;
  totalStudyTimeSeconds: number;
  streakDays: number;
  userName: string;
  lastStudiedAt: string | null;
  theme: 'dark' | 'light';
}

export type ImportResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

const defaultProgress: ProgressRecord = {
  completedLessons: [],
  notesByLesson: {},
  bookmarks: [],
  completedTools: [],
  assessments: {},
  totalStudyTimeSeconds: 0,
  streakDays: 0,
  userName: 'Learner',
  lastStudiedAt: null,
  theme: 'dark',
};

const allLessons: Lesson[] = allTools.flatMap(tool =>
  tool.modules.flatMap(module => module.lessons),
);

const lessonById = new Map(allLessons.map(lesson => [lesson.id, lesson]));
const validLessonIds = new Set(allLessons.map(lesson => lesson.id));
const validToolIds = new Set(allTools.map(tool => tool.id));
const lessonsByTool = new Map<string, Lesson[]>();

allLessons.forEach(lesson => {
  const toolLessons = lessonsByTool.get(lesson.toolId) || [];
  toolLessons.push(lesson);
  lessonsByTool.set(lesson.toolId, toolLessons);
});

const totalLessons = allLessons.length;

const toStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(value.filter((item): item is string => typeof item === 'string')),
  );
};

const toNonNegativeNumber = (value: unknown, fallback = 0): number => {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return fallback;
  }
  return value;
};

const sanitizeNotes = (value: unknown): Record<string, string> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};

  const notes: Record<string, string> = {};
  Object.entries(value as Record<string, unknown>).forEach(([lessonId, note]) => {
    if (validLessonIds.has(lessonId) && typeof note === 'string' && note.trim() !== '') {
      notes[lessonId] = note;
    }
  });
  return notes;
};

const sanitizeAssessments = (value: unknown): Record<string, AssessmentRecord> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};

  const assessments: Record<string, AssessmentRecord> = {};
  Object.entries(value as Record<string, unknown>).forEach(([toolId, record]) => {
    if (!validToolIds.has(toolId) || !record || typeof record !== 'object') return;

    const data = record as Record<string, unknown>;
    const score = Math.min(100, toNonNegativeNumber(data.score));
    assessments[toolId] = {
      score: Math.round(score),
      passed: data.passed === true || score >= 80,
      attempts: Math.max(1, Math.floor(toNonNegativeNumber(data.attempts, 1))),
      lastAttemptAt:
        typeof data.lastAttemptAt === 'string' ? data.lastAttemptAt : null,
    };
  });
  return assessments;
};

const sanitizeProgress = (value: unknown): ProgressRecord => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ...defaultProgress };
  }

  const raw = value as Record<string, unknown>;
  const completedLessons = toStringArray(raw.completedLessons).filter(id =>
    validLessonIds.has(id),
  );
  const bookmarks = toStringArray(raw.bookmarks).filter(id =>
    validLessonIds.has(id),
  );
  const completedLessonSet = new Set(completedLessons);
  const completedTools = new Set<string>();

  // Tool completion must always match actual lesson completion. This keeps
  // imported or older progress files internally consistent.
  allTools.forEach(tool => {
    const toolLessons = lessonsByTool.get(tool.id) || [];
    if (
      toolLessons.length > 0 &&
      toolLessons.every(lesson => completedLessonSet.has(lesson.id))
    ) {
      completedTools.add(tool.id);
    }
  });

  return {
    completedLessons,
    notesByLesson: sanitizeNotes(raw.notesByLesson),
    bookmarks,
    completedTools: Array.from(completedTools),
    assessments: sanitizeAssessments(raw.assessments),
    totalStudyTimeSeconds: Math.floor(
      toNonNegativeNumber(raw.totalStudyTimeSeconds),
    ),
    streakDays: Math.floor(toNonNegativeNumber(raw.streakDays)),
    userName:
      typeof raw.userName === 'string' && raw.userName.trim() !== ''
        ? raw.userName
        : defaultProgress.userName,
    lastStudiedAt:
      typeof raw.lastStudiedAt === 'string' ? raw.lastStudiedAt : null,
    theme: raw.theme === 'light' ? 'light' : 'dark',
  };
};

const loadProgress = (): ProgressRecord => {
  if (typeof window === 'undefined') return { ...defaultProgress };

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { ...defaultProgress };
    return sanitizeProgress(JSON.parse(stored));
  } catch (error) {
    console.error('Failed to load learning progress:', error);
    return { ...defaultProgress };
  }
};

const localDateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;

const streakUpdate = (
  previous: ProgressRecord,
): Pick<ProgressRecord, 'streakDays' | 'lastStudiedAt'> => {
  const now = new Date();
  const today = localDateKey(now);

  if (!previous.lastStudiedAt) {
    return { streakDays: Math.max(1, previous.streakDays), lastStudiedAt: now.toISOString() };
  }

  const lastDate = new Date(previous.lastStudiedAt);
  if (Number.isNaN(lastDate.getTime())) {
    return { streakDays: Math.max(1, previous.streakDays), lastStudiedAt: now.toISOString() };
  }

  const lastDay = localDateKey(lastDate);
  if (lastDay === today) {
    return { streakDays: Math.max(1, previous.streakDays), lastStudiedAt: now.toISOString() };
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const wasYesterday = localDateKey(yesterday) === lastDay;

  return {
    streakDays: wasYesterday ? Math.max(1, previous.streakDays + 1) : 1,
    lastStudiedAt: now.toISOString(),
  };
};

export interface RecommendedLesson {
  lesson: Lesson;
  tool: Tool | undefined;
  domain: Domain | undefined;
}

export const useProgress = () => {
  const [progress, setProgress] = useState<ProgressRecord>(loadProgress);

  // Persist every change so progress survives reloads.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error('Failed to save learning progress:', error);
    }
  }, [progress]);

  // Apply the saved theme to the document whenever it changes.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(progress.theme);
    root.style.colorScheme = progress.theme;
  }, [progress.theme]);

  const completedLessonSet = useMemo(
    () => new Set(progress.completedLessons),
    [progress.completedLessons],
  );

  const bookmarkSet = useMemo(
    () => new Set(progress.bookmarks),
    [progress.bookmarks],
  );

  const completedToolSet = useMemo(
    () => new Set(progress.completedTools),
    [progress.completedTools],
  );

  const completedSessions = useMemo(
    () => allLessons.filter(lesson => completedLessonSet.has(lesson.id)).length,
    [completedLessonSet],
  );

  const overallProgress =
    totalLessons > 0 ? Math.round((completedSessions / totalLessons) * 100) : 0;

  const toolProgressFor = useCallback(
    (toolId: string): number => {
      const toolLessons = lessonsByTool.get(toolId) || [];
      if (toolLessons.length === 0) {
        return completedToolSet.has(toolId) ? 100 : 0;
      }

      const completed = toolLessons.filter(lesson =>
        completedLessonSet.has(lesson.id),
      ).length;
      return Math.round((completed / toolLessons.length) * 100);
    },
    [completedLessonSet, completedToolSet],
  );

  const isLessonComplete = useCallback(
    (lessonId: string): boolean => completedLessonSet.has(lessonId),
    [completedLessonSet],
  );

  const isBookmarked = useCallback(
    (lessonId: string): boolean => bookmarkSet.has(lessonId),
    [bookmarkSet],
  );

  const isToolCompleted = useCallback(
    (toolId: string): boolean => completedToolSet.has(toolId),
    [completedToolSet],
  );

  const getAssessment = useCallback(
    (toolId: string): AssessmentRecord | null =>
      progress.assessments[toolId] || null,
    [progress.assessments],
  );

  const toggleBookmark = useCallback((lessonId: string) => {
    if (!validLessonIds.has(lessonId)) return;

    setProgress(previous => {
      const bookmarks = previous.bookmarks.includes(lessonId)
        ? previous.bookmarks.filter(id => id !== lessonId)
        : [...previous.bookmarks, lessonId];
      return { ...previous, bookmarks };
    });
  }, []);

  const setNote = useCallback((lessonId: string, note: string) => {
    if (!validLessonIds.has(lessonId)) return;

    setProgress(previous => ({
      ...previous,
      notesByLesson: {
        ...previous.notesByLesson,
        [lessonId]: note,
      },
    }));
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    const lesson = lessonById.get(lessonId);
    if (!lesson) return;

    setProgress(previous => {
      const wasComplete = previous.completedLessons.includes(lessonId);
      const completedLessons = wasComplete
        ? previous.completedLessons.filter(id => id !== lessonId)
        : [...previous.completedLessons, lessonId];

      const nextCompleted = new Set(completedLessons);
      const toolLessons = lessonsByTool.get(lesson.toolId) || [];
      const toolFinished =
        toolLessons.length > 0 &&
        toolLessons.every(toolLesson => nextCompleted.has(toolLesson.id));

      let completedTools = previous.completedTools;
      if (toolFinished && !completedTools.includes(lesson.toolId)) {
        completedTools = [...completedTools, lesson.toolId];
      } else if (!toolFinished) {
        completedTools = completedTools.filter(id => id !== lesson.toolId);
      }

      return {
        ...previous,
        completedLessons,
        completedTools,
        ...(wasComplete ? {} : streakUpdate(previous)),
      };
    });
  }, []);

  const markToolCompleted = useCallback((toolId: string) => {
    if (!validToolIds.has(toolId)) return;

    setProgress(previous =>
      previous.completedTools.includes(toolId)
        ? previous
        : { ...previous, completedTools: [...previous.completedTools, toolId] },
    );
  }, []);

  const addStudyTime = useCallback((seconds: number) => {
    if (!Number.isFinite(seconds) || seconds <= 0) return;

    setProgress(previous => ({
      ...previous,
      totalStudyTimeSeconds: Math.round(
        previous.totalStudyTimeSeconds + seconds,
      ),
    }));
  }, []);

  const recordAssessment = useCallback(
    (toolId: string, score: number, passed: boolean) => {
      if (!validToolIds.has(toolId)) return;

      const normalizedScore = Math.max(0, Math.min(100, Math.round(score)));

      setProgress(previous => {
        const existing = previous.assessments[toolId];
        const assessment: AssessmentRecord = {
          score: normalizedScore,
          passed: passed || normalizedScore >= 80,
          attempts: (existing?.attempts || 0) + 1,
          lastAttemptAt: new Date().toISOString(),
        };

        const toolLessons = lessonsByTool.get(toolId) || [];
        const curriculumComplete =
          toolLessons.length > 0 &&
          toolLessons.every(lesson =>
            previous.completedLessons.includes(lesson.id),
          );

        // Passing an assessment does not complete a tool on its own; the
        // curriculum must also be finished.
        const completedTools =
          assessment.passed &&
          curriculumComplete &&
          !previous.completedTools.includes(toolId)
            ? [...previous.completedTools, toolId]
            : previous.completedTools;

        return {
          ...previous,
          assessments: { ...previous.assessments, [toolId]: assessment },
          completedTools,
          ...streakUpdate(previous),
        };
      });
    },
    [],
  );

  const setTheme = useCallback((theme: 'dark' | 'light') => {
    setProgress(previous => ({ ...previous, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress(previous => ({
      ...previous,
      theme: previous.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const formatStudyTime = useCallback((seconds: number): string => {
    const safeSeconds = Math.max(0, Math.floor(seconds));
    if (safeSeconds < 60) return `${safeSeconds}s`;

    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);

    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }, []);

  const nextRecommendedLesson = useMemo<RecommendedLesson | null>(() => {
    const lesson = allLessons.find(item => !completedLessonSet.has(item.id));
    if (!lesson) return null;

    const tool = allTools.find(item => item.id === lesson.toolId);
    const domain = tool
      ? domains.find(item => item.id === tool.domainId)
      : undefined;

    return { lesson, tool, domain };
  }, [completedLessonSet]);

  const exportProgress = useCallback(
    (): string =>
      JSON.stringify(
        {
          app: EXPORT_APP_ID,
          version: EXPORT_VERSION,
          exportedAt: new Date().toISOString(),
          progress,
        },
        null,
        2,
      ),
    [progress],
  );

  const importProgress = useCallback((json: string): ImportResult => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(json);
    } catch {
      return { ok: false, error: 'The selected file is not valid JSON.' };
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'The selected file does not contain a progress object.' };
    }

    const wrapper = parsed as Record<string, unknown>;
    const candidate =
      wrapper.progress && typeof wrapper.progress === 'object'
        ? wrapper.progress
        : wrapper;

    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
      return { ok: false, error: 'The selected file does not contain a progress object.' };
    }

    const knownKeys = [
      'completedLessons',
      'bookmarks',
      'notesByLesson',
      'completedTools',
      'assessments',
      'totalStudyTimeSeconds',
      'streakDays',
      'lastStudiedAt',
    ];
    const hasKnownField = knownKeys.some(key =>
      Object.prototype.hasOwnProperty.call(candidate, key),
    );

    if (!hasKnownField) {
      return {
        ok: false,
        error: 'No recognizable learning progress fields were found in the file.',
      };
    }

    const next = sanitizeProgress(candidate);
    setProgress(next);

    const sessionCount = next.completedLessons.length;
    const bookmarkCount = next.bookmarks.length;
    return {
      ok: true,
      message: `Imported ${sessionCount} completed session${
        sessionCount === 1 ? '' : 's'
      } and ${bookmarkCount} bookmark${bookmarkCount === 1 ? '' : 's'}.`,
    };
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({ ...defaultProgress });
  }, []);

  return {
    ...progress,
    completedSessions,
    overallProgress,
    totalLessons,
    completedLessonSet,
    bookmarkSet,
    toolProgressFor,
    isLessonComplete,
    isBookmarked,
    isToolCompleted,
    getAssessment,
    nextRecommendedLesson,
    toggleBookmark,
    setNote,
    toggleLessonComplete,
    markToolCompleted,
    addStudyTime,
    recordAssessment,
    setTheme,
    toggleTheme,
    formatStudyTime,
    exportProgress,
    importProgress,
    resetProgress,
  };
};
