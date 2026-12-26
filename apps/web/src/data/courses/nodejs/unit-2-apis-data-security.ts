import type { CourseLesson } from "@/data/course-types";
import { nodejsUnit2Part1Lessons } from "@/data/courses/nodejs/unit-2-part-1";
import { nodejsUnit2Part2Lessons } from "@/data/courses/nodejs/unit-2-part-2";

export const nodejsUnit2Lessons: CourseLesson[] = [
  ...nodejsUnit2Part1Lessons,
  ...nodejsUnit2Part2Lessons,
];
