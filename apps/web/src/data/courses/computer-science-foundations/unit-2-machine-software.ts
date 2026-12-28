import type { CourseLesson } from "@/data/course-types";
import { csFoundationsUnit2Part1Lessons } from "@/data/courses/computer-science-foundations/unit-2-part-1";
import { csFoundationsUnit2Part2Lessons } from "@/data/courses/computer-science-foundations/unit-2-part-2";

export const csFoundationsUnit2Lessons: CourseLesson[] = [
  ...csFoundationsUnit2Part1Lessons,
  ...csFoundationsUnit2Part2Lessons,
];
