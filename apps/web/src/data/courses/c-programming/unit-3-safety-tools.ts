import type { CourseLesson } from "@/data/course-types";
import { cUnit3Part1Lessons } from "@/data/courses/c-programming/unit-3-safety-tools-part-1";
import { cUnit3Part2Lessons } from "@/data/courses/c-programming/unit-3-safety-tools-part-2";

export const cUnit3Lessons: CourseLesson[] = [
  ...cUnit3Part1Lessons,
  ...cUnit3Part2Lessons,
];
