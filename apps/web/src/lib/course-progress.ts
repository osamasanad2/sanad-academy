"use client";

import { useSyncExternalStore } from "react";
import { PASS_SCORE_THRESHOLD, type CourseModule } from "@/data/course-modules";
import { apiClient, isApiConfigured } from "@/lib/api-client";
import type { CourseProgressOut, ExamRecordOut } from "@/lib/api-types";
import { enrollCourse } from "@/lib/enrollments";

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

export function useAllCourseProgress(): ProgressStoreMap {
  return useSyncExternalStore(subscribe, readStore, getServerSnapshot);
}

export function hasCourseProgress(progress: CourseProgress): boolean {
  return (
    progress.completedLessons.length > 0 ||
    Object.keys(progress.moduleExams).length > 0 ||
    Boolean(progress.finalExam)
  );
}

export function markLessonCompleted(courseSlug: string, lessonSlug: string) {
  enrollCourse(courseSlug);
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

  // Best-effort server sync; local progress stays authoritative offline and
  // for signed-out learners (the API call simply fails and is ignored).
  if (isApiConfigured()) {
    void apiClient.completeLesson(courseSlug, lessonSlug).catch(() => {});
  }
}

function mergeExamRecord(
  local: ExamResultRecord | undefined,
  server: ExamRecordOut,
): ExamResultRecord {
  return {
    bestScore: Math.max(local?.bestScore ?? 0, server.best_score),
    lastScore: server.last_score,
    correct: server.correct,
    total: server.total,
    attempts: Math.max(local?.attempts ?? 0, server.attempts),
    passed: Boolean(local?.passed) || server.passed,
    updatedAt: server.updated_at,
  };
}

/**
 * Pull server progress into the local store (union of completed lessons,
 * best exam outcomes). No-op when no API is configured or signed out.
 */
export async function syncProgressFromServer(): Promise<void> {
  if (!isApiConfigured()) return;
  let serverProgress: CourseProgressOut[];
  try {
    serverProgress = await apiClient.listProgress();
  } catch {
    return;
  }
  if (serverProgress.length === 0) return;
  const store = { ...readStore() };
  for (const remote of serverProgress) {
    const local = store[remote.course_slug] ?? {
      completedLessons: [],
      moduleExams: {},
    };
    const moduleExams = { ...local.moduleExams };
    for (const [moduleId, record] of Object.entries(remote.module_exams)) {
      moduleExams[moduleId] = mergeExamRecord(moduleExams[moduleId], record);
    }
    store[remote.course_slug] = {
      completedLessons: Array.from(
        new Set([...local.completedLessons, ...remote.completed_lessons]),
      ),
      moduleExams,
      finalExam: remote.final_exam
        ? mergeExamRecord(local.finalExam, remote.final_exam)
        : local.finalExam,
    };
  }
  writeStore(store);
}

export function recordModuleExamResult(
  courseSlug: string,
  moduleId: string,
  correct: number,
  total: number,
): ExamResultRecord {
  enrollCourse(courseSlug);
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
  enrollCourse(courseSlug);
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

export function isModuleUnlocked(
  progress: CourseProgress,
  modules: CourseModule[],
  moduleIndex: number,
): boolean {
  if (moduleIndex <= 0) return true;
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
