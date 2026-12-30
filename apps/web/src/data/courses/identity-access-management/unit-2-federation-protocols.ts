import type { CourseLesson } from "@/data/course-types";
import { iamUnit2Part1Lessons } from "@/data/courses/identity-access-management/unit-2-part-1";
import { iamUnit2Part2Lessons } from "@/data/courses/identity-access-management/unit-2-part-2";

export const iamUnit2Lessons: CourseLesson[] = [
  ...iamUnit2Part1Lessons,
  ...iamUnit2Part2Lessons,
];
