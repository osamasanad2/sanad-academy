import type { CourseLesson } from "@/data/course-types";
import { cicdUnit3Part1Lessons } from "@/data/courses/ci-cd/unit-3-part-1";
import { cicdUnit3Part2Lessons } from "@/data/courses/ci-cd/unit-3-part-2";

export const cicdUnit3Lessons: CourseLesson[] = [
  ...cicdUnit3Part1Lessons,
  ...cicdUnit3Part2Lessons,
];
