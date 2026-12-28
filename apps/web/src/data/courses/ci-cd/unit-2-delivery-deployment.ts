import type { CourseLesson } from "@/data/course-types";
import { cicdUnit2Part1Lessons } from "@/data/courses/ci-cd/unit-2-part-1";
import { cicdUnit2Part2Lessons } from "@/data/courses/ci-cd/unit-2-part-2";

export const cicdUnit2Lessons: CourseLesson[] = [
  ...cicdUnit2Part1Lessons,
  ...cicdUnit2Part2Lessons,
];
