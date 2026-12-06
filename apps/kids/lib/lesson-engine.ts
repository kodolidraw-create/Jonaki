import corePack from "@/data/content-packs/core.json";

export type LearningPath = "bn" | "en";
export type ExerciseType = "choice" | "listen";

export type BilingualCopy = {
  bn: string;
  en: string;
};

export type ExerciseOption = {
  id: string;
  label: BilingualCopy;
};

export type LessonExercise = {
  id: string;
  type: ExerciseType;
  prompt: BilingualCopy;
  helper?: BilingualCopy;
  audioText?: BilingualCopy;
  options?: ExerciseOption[];
  answerId?: string;
};

export type LessonDefinition = {
  id: string;
  order: number;
  title: BilingualCopy;
  objective: BilingualCopy;
  imageKey: "jonaki-mascot";
  exercises: LessonExercise[];
};

export type PathDefinition = {
  id: LearningPath;
  label: BilingualCopy;
  description: BilingualCopy;
  lessons: LessonDefinition[];
};

export type ContentPack = {
  schemaVersion: 1;
  packId: string;
  version: string;
  updatedAt: string;
  paths: Record<LearningPath, PathDefinition>;
};

export const contentPack = corePack as ContentPack;

export function getPath(pathId: LearningPath): PathDefinition {
  return contentPack.paths[pathId] ?? contentPack.paths.bn;
}

export function getLesson(pathId: LearningPath, lessonId?: string): LessonDefinition {
  const lessons = getPath(pathId).lessons;
  return lessons.find((lesson) => lesson.id === lessonId) ?? lessons[0];
}

export function getNextLesson(pathId: LearningPath, lessonId: string): LessonDefinition | undefined {
  const lessons = getPath(pathId).lessons;
  const currentIndex = lessons.findIndex((lesson) => lesson.id === lessonId);
  return currentIndex >= 0 ? lessons[currentIndex + 1] : lessons[0];
}

export function getExercise(lesson: LessonDefinition, exerciseId?: string): LessonExercise {
  return lesson.exercises.find((exercise) => exercise.id === exerciseId) ?? lesson.exercises[0];
}

export function getExerciseAnswer(exercise: LessonExercise, optionId: string): BilingualCopy {
  const selected = exercise.options?.find((option) => option.id === optionId);
  return selected?.label ?? { bn: "আবার দেখি", en: "Let's look again" };
}
