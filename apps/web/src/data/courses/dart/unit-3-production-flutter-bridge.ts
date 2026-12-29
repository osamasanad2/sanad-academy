import type { CourseLesson } from "@/data/course-types";
import { dartUnit3Part1Lessons } from "@/data/courses/dart/unit-3-part-1";
import { dartUnit3Part2Lessons } from "@/data/courses/dart/unit-3-part-2";

export const dartUnit3Lessons: CourseLesson[] = [
  ...dartUnit3Part1Lessons,
  ...dartUnit3Part2Lessons,
];
