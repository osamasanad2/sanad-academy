import type { CourseLesson } from "@/data/course-types";
import { ethicalUnit3Part1Lessons } from "@/data/courses/ethical-security-labs/unit-3-part-1";
import { ethicalUnit3Part2Lessons } from "@/data/courses/ethical-security-labs/unit-3-part-2";

export const ethicalUnit3Lessons: CourseLesson[] = [
  ...ethicalUnit3Part1Lessons,
  ...ethicalUnit3Part2Lessons,
];
