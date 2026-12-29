import type { CourseLesson } from "@/data/course-types";
import { dartUnit2Part1Lessons } from "@/data/courses/dart/unit-2-part-1";
import { dartUnit2Part2Lessons } from "@/data/courses/dart/unit-2-part-2";

export const dartUnit2Lessons: CourseLesson[] = [
  ...dartUnit2Part1Lessons,
  ...dartUnit2Part2Lessons,
];
