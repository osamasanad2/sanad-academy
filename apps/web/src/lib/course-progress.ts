"use client";

import { useSyncExternalStore } from "react";
import { PASS_SCORE_THRESHOLD, type CourseModule } from "@/data/course-modules";

export type ExamResultRecord = {
  bestScore: number;
  lastScore: number;
  correct: number;
  total: number;
  attempts: number;
  passed: boolean;
  updatedAt: string;
};

export type CourseProgress = {
  completedLessons: string[];
  moduleExams: Record<string, ExamResultRecord>;
  finalExam?: ExamResultRecord;
};

type ProgressStoreMap = Record<string, CourseProgress>;

const STORAGE_KEY = "sanad_academy_progress_v1";
const UPDATE_EVENT = "sanad-academy-progress-updated";

const EMPTY_COURSE_PROGRESS: CourseProgress = {
  completedLessons: [],
  moduleExams: {},
};

let memoryStore: ProgressStoreMap = {};
let cachedRaw = "";
let cachedSnapshot: ProgressStoreMap = {};

function readStore(): ProgressStoreMap {
  if (typeof window === "undefined") return memoryStore;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? "";
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = {};
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedSnapshot =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as ProgressStoreMap)
        : {};
    return cachedSnapshot;
  } catch {
    return memoryStore;
  }
}

function writeStore(next: ProgressStoreMap) {
  memoryStore = next;
  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedSnapshot = next;
    } catch {
      // Restricted contexts (private browsing / sandboxed iframes) stay in memory.
      cachedSnapshot = next;
    }
    window.dispatchEvent(new Event(UPDATE_EVENT));
  }
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(UPDATE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(UPDATE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getServerSnapshot(): ProgressStoreMap {
  return {};
}

export function useCourseProgress(courseSlug: string): CourseProgress {
  const store = useSyncExternalStore(subscribe, readStore, getServerSnapshot);
  return store[courseSlug] ?? EMPTY_COURSE_PROGRESS;
}

export function markLessonCompleted(courseSlug: string, lessonSlug: string) {
  const store = readStore();
  const current = store[courseSlug] ?? {
    completedLessons: [],
    moduleExams: {},
  };
  if (current.completedLessons.includes(lessonSlug)) return;

  writeStore({
    ...store,
    [courseSlug]: {
      ...current,
      completedLessons: [...current.completedLessons, lessonSlug],
    },
  });
}

export function recordModuleExamResult(
  courseSlug: string,
  moduleId: string,
  correct: number,
  total: number,
): ExamResultRecord {
  const score = total > 0 ? Math.round((correct / total) * 100) : 0;
  const store = readStore();
  const current = store[courseSlug] ?? {
    completedLessons: [],
    moduleExams: {},
  };
  const previous = current.moduleExams[moduleId];
  const passed = score >= PASS_SCORE_THRESHOLD || Boolean(previous?.passed);

  const record: ExamResultRecord = {
    bestScore: Math.max(previous?.bestScore ?? 0, score),
    lastScore: score,
    correct,
    total,
    attempts: (previous?.attempts ?? 0) + 1,
    passed,
    updatedAt: new Date().toISOString(),
  };

  writeStore({
    ...store,
    [courseSlug]: {
      ...current,
      moduleExams: {
        ...current.moduleExams,
        [moduleId]: record,
      },
    },
  });

  return record;
}

export function recordFinalExamResult(
  courseSlug: string,
  correct: number,
  total: number,
): ExamResultRecord {
  const score = total > 0 ? Math.round((correct / total) * 100) : 0;
  const store = readStore();
  const current = store[courseSlug] ?? {
    completedLessons: [],
    moduleExams: {},
  };
  const previous = current.finalExam;
  const passed = score >= PASS_SCORE_THRESHOLD || Boolean(previous?.passed);

  const record: ExamResultRecord = {
    bestScore: Math.max(previous?.bestScore ?? 0, score),
    lastScore: score,
    correct,
    total,
    attempts: (previous?.attempts ?? 0) + 1,
    passed,
    updatedAt: new Date().toISOString(),
  };

  writeStore({
    ...store,
    [courseSlug]: {
      ...current,
      finalExam: record,
    },
  });

  return record;
}

export function resetCourseProgress(courseSlug: string) {
  const store = readStore();
  const next = { ...store };
  delete next[courseSlug];
  writeStore(next);
}

/**
 * Temporary review switch: while true, the second module (index 1) of every
 * course is open without passing the first module exam, so its lessons can
 * be reviewed directly. Set back to false to restore the normal gate.
 * Later modules and the final exam keep their usual requirements.
 */
const TEMPORARILY_UNLOCK_SECOND_MODULE_FOR_REVIEW = true;

export function isModuleUnlocked(
  progress: CourseProgress,
  modules: CourseModule[],
  moduleIndex: number,
): boolean {
  if (moduleIndex <= 0) return true;
  if (TEMPORARILY_UNLOCK_SECOND_MODULE_FOR_REVIEW && moduleIndex === 1) {
    return true;
  }
  const prevModule = modules[moduleIndex - 1];
  if (!prevModule) return true;
  return Boolean(progress.moduleExams[prevModule.id]?.passed);
}

export function isFinalExamUnlocked(
  progress: CourseProgress,
  modules: CourseModule[],
): boolean {
  if (modules.length === 0) return false;
  return modules.every((mod) => Boolean(progress.moduleExams[mod.id]?.passed));
}

export function getPassedModulesCount(
  progress: CourseProgress,
  modules: CourseModule[],
): number {
  return modules.filter((mod) => Boolean(progress.moduleExams[mod.id]?.passed))
    .length;
}
