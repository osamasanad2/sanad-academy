import type { CourseLesson } from "@/data/course-types";
import { nodejsUnit3Part1Lessons } from "@/data/courses/nodejs/unit-3-part-1";
import { nodejsUnit3Part2Lessons } from "@/data/courses/nodejs/unit-3-part-2";

export const nodejsUnit3Lessons: CourseLesson[] = [
  ...nodejsUnit3Part1Lessons,
  ...nodejsUnit3Part2Lessons,
];
