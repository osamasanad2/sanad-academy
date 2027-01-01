"use client";

import { useSyncExternalStore } from "react";

/**
 * Course enrollments, stored locally like course progress
 * (see course-progress.ts). Shape is deliberately backend-ready:
 * one record per course slug with an enrollment timestamp, so a future
 * account sync can upload/merge it without a format change. Until then
 * this is per-browser only and makes no account-sync claim.
 */
export type Enrollment = {
  enrolledAt: string;
  /** Set on unenroll so prior progress does not silently re-enroll. */
  unenrolledAt?: string;
};

export function isEnrolledRecord(record: Enrollment | undefined): boolean {
  return Boolean(record && !record.unenrolledAt);
}

export type EnrollmentsMap = Record<string, Enrollment>;

const STORAGE_KEY = "sanad_academy_enrollments_v1";
const UPDATE_EVENT = "sanad-academy-enrollments-updated";

let memoryStore: EnrollmentsMap = {};
let cachedRaw = "";
let cachedSnapshot: EnrollmentsMap = {};

function readStore(): EnrollmentsMap {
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
        ? (parsed as EnrollmentsMap)
        : {};
    return cachedSnapshot;
  } catch {
    return memoryStore;
  }
}

function writeStore(next: EnrollmentsMap) {
  memoryStore = next;
  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedSnapshot = next;
    } catch {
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

function getServerSnapshot(): EnrollmentsMap {
  return {};
}

export function useEnrollments(): EnrollmentsMap {
  return useSyncExternalStore(subscribe, readStore, getServerSnapshot);
}

export function enrollCourse(courseSlug: string) {
  const store = readStore();
  if (isEnrolledRecord(store[courseSlug])) return;
  writeStore({
    ...store,
    [courseSlug]: { enrolledAt: new Date().toISOString() },
  });
}

/**
 * Removes the course from the dashboard only. Progress is untouched,
 * so re-enrolling restores the learner exactly where they left off.
 */
export function unenrollCourse(courseSlug: string) {
  const store = readStore();
  const current = store[courseSlug];
  if (!isEnrolledRecord(current)) return;
  writeStore({
    ...store,
    [courseSlug]: {
      enrolledAt: current?.enrolledAt ?? new Date().toISOString(),
      unenrolledAt: new Date().toISOString(),
    },
  });
}
