import type { CourseLesson } from "@/data/course-types";
import { nodejsUnit1Part1Lessons } from "@/data/courses/nodejs/unit-1-part-1";
import { nodejsUnit1Part2Lessons } from "@/data/courses/nodejs/unit-1-part-2";

export const nodejsUnit1Lessons: CourseLesson[] = [
  ...nodejsUnit1Part1Lessons,
  ...nodejsUnit1Part2Lessons,
];
