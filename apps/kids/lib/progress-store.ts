import AsyncStorage from "@react-native-async-storage/async-storage";

import type { LearningPath } from "@/lib/lesson-engine";

const PROGRESS_KEY = "jonaki.progress.v1";

export type LessonProgress = {
  lessonId: string;
  startedAt?: string;
  completedAt?: string;
  completedExerciseIds: string[];
  lastExerciseId?: string;
};

export type ProgressState = {
  schemaVersion: 1;
  activePath: LearningPath;
  lessons: Partial<Record<LearningPath, Record<string, LessonProgress>>>;
  updatedAt: string;
};

const emptyProgress = (): ProgressState => ({
  schemaVersion: 1,
  activePath: "bn",
  lessons: {},
  updatedAt: new Date(0).toISOString(),
});

export async function loadProgress(): Promise<ProgressState> {
  const stored = await AsyncStorage.getItem(PROGRESS_KEY);
  if (!stored) return emptyProgress();
  try {
    const parsed = JSON.parse(stored) as Partial<ProgressState>;
    return {
      ...emptyProgress(),
      ...parsed,
      schemaVersion: 1,
      lessons: parsed.lessons ?? {},
    };
  } catch {
    return emptyProgress();
  }
}

export async function saveProgress(progress: ProgressState): Promise<void> {
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export async function setActivePath(path: LearningPath): Promise<ProgressState> {
  const current = await loadProgress();
  const next = { ...current, activePath: path, updatedAt: new Date().toISOString() };
  await saveProgress(next);
  return next;
}

export async function recordExercise(
  path: LearningPath,
  lessonId: string,
  exerciseId: string,
  completed: boolean,
  lessonComplete = false,
): Promise<ProgressState> {
  const current = await loadProgress();
  const pathLessons = current.lessons[path] ?? {};
  const previous = pathLessons[lessonId] ?? { lessonId, completedExerciseIds: [] };
  const completedExerciseIds = completed
    ? Array.from(new Set([...previous.completedExerciseIds, exerciseId]))
    : previous.completedExerciseIds;
  const nextLesson: LessonProgress = {
    ...previous,
    lessonId,
    startedAt: previous.startedAt ?? new Date().toISOString(),
    lastExerciseId: exerciseId,
    completedExerciseIds,
    completedAt: lessonComplete ? new Date().toISOString() : previous.completedAt,
  };
  const next: ProgressState = {
    ...current,
    lessons: { ...current.lessons, [path]: { ...pathLessons, [lessonId]: nextLesson } },
    updatedAt: new Date().toISOString(),
  };
  await saveProgress(next);
  return next;
}

export function isLessonComplete(
  progress: ProgressState,
  path: LearningPath,
  lessonId: string,
  exerciseCount: number,
): boolean {
  const lesson = progress.lessons[path]?.[lessonId];
  return Boolean(lesson?.completedAt) || Boolean(lesson && lesson.completedExerciseIds.length >= exerciseCount);
}
