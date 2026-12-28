import type { CourseLesson } from "@/data/course-types";
import { ethicalUnit4Part1Lessons } from "@/data/courses/ethical-security-labs/unit-4-part-1";
import { ethicalUnit4Part2Lessons } from "@/data/courses/ethical-security-labs/unit-4-part-2";

export const ethicalUnit4Lessons: CourseLesson[] = [
  ...ethicalUnit4Part1Lessons,
  ...ethicalUnit4Part2Lessons,
];
