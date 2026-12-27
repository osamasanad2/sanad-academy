import type { CourseLesson } from "@/data/course-types";
import { tauriUnit3Part1Lessons } from "@/data/courses/tauri/unit-3-part-1";
import { tauriUnit3Part2Lessons } from "@/data/courses/tauri/unit-3-part-2";

export const tauriUnit3Lessons: CourseLesson[] = [
  ...tauriUnit3Part1Lessons,
  ...tauriUnit3Part2Lessons,
];
