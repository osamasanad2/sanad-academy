import type { CourseLesson } from "@/data/course-types";
import { iamUnit3Part1Lessons } from "@/data/courses/identity-access-management/unit-3-part-1";
import { iamUnit3Part2Lessons } from "@/data/courses/identity-access-management/unit-3-part-2";

export const iamUnit3Lessons: CourseLesson[] = [
  ...iamUnit3Part1Lessons,
  ...iamUnit3Part2Lessons,
];
