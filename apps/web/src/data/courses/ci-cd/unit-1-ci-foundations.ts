import type { CourseLesson } from "@/data/course-types";
import { cicdUnit1Part1Lessons } from "@/data/courses/ci-cd/unit-1-part-1";
import { cicdUnit1Part2Lessons } from "@/data/courses/ci-cd/unit-1-part-2";

export const cicdUnit1Lessons: CourseLesson[] = [
  ...cicdUnit1Part1Lessons,
  ...cicdUnit1Part2Lessons,
];
