import type { CourseLesson } from "@/data/course-types";
import { ethicalUnit1Part1Lessons } from "@/data/courses/ethical-security-labs/unit-1-part-1";
import { ethicalUnit1Part2Lessons } from "@/data/courses/ethical-security-labs/unit-1-part-2";

export const ethicalUnit1Lessons: CourseLesson[] = [
  ...ethicalUnit1Part1Lessons,
  ...ethicalUnit1Part2Lessons,
];
