import type { CourseLesson } from "@/data/course-types";
import { iamUnit1Part1Lessons } from "@/data/courses/identity-access-management/unit-1-part-1";
import { iamUnit1Part2Lessons } from "@/data/courses/identity-access-management/unit-1-part-2";

export const iamUnit1Lessons: CourseLesson[] = [
  ...iamUnit1Part1Lessons,
  ...iamUnit1Part2Lessons,
];
