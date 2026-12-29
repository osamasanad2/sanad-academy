import type { CourseLesson } from "@/data/course-types";
import { archUnit2Part1Lessons } from "@/data/courses/computer-architecture/unit-2-part-1";
import { archUnit2Part2Lessons } from "@/data/courses/computer-architecture/unit-2-part-2";

export const archUnit2Lessons: CourseLesson[] = [
  ...archUnit2Part1Lessons,
  ...archUnit2Part2Lessons,
];
