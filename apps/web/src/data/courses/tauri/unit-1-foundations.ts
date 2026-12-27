import type { CourseLesson } from "@/data/course-types";
import { tauriUnit1Part1Lessons } from "@/data/courses/tauri/unit-1-part-1";
import { tauriUnit1Part2Lessons } from "@/data/courses/tauri/unit-1-part-2";

export const tauriUnit1Lessons: CourseLesson[] = [
  ...tauriUnit1Part1Lessons,
  ...tauriUnit1Part2Lessons,
];
