import type { CourseLesson } from "@/data/course-types";
import { ethicalUnit2Part1Lessons } from "@/data/courses/ethical-security-labs/unit-2-part-1";
import { ethicalUnit2Part2Lessons } from "@/data/courses/ethical-security-labs/unit-2-part-2";

export const ethicalUnit2Lessons: CourseLesson[] = [
  ...ethicalUnit2Part1Lessons,
  ...ethicalUnit2Part2Lessons,
];
