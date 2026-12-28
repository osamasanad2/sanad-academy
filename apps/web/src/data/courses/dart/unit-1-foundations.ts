import type { CourseLesson } from "@/data/course-types";
import { dartUnit1Part1Lessons } from "@/data/courses/dart/unit-1-part-1";
import { dartUnit1Part2Lessons } from "@/data/courses/dart/unit-1-part-2";

export const dartUnit1Lessons: CourseLesson[] = [
  ...dartUnit1Part1Lessons,
  ...dartUnit1Part2Lessons,
];
