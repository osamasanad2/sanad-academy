import type { CourseLesson } from "@/data/course-types";
import { tauriUnit2Part1Lessons } from "@/data/courses/tauri/unit-2-part-1";
import { tauriUnit2Part2Lessons } from "@/data/courses/tauri/unit-2-part-2";

export const tauriUnit2Lessons: CourseLesson[] = [
  ...tauriUnit2Part1Lessons,
  ...tauriUnit2Part2Lessons,
];
