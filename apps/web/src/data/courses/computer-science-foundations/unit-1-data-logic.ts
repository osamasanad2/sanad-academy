import type { CourseLesson } from "@/data/course-types";
import { csFoundationsUnit1Part1Lessons } from "@/data/courses/computer-science-foundations/unit-1-part-1";
import { csFoundationsUnit1Part2Lessons } from "@/data/courses/computer-science-foundations/unit-1-part-2";

export const csFoundationsUnit1Lessons: CourseLesson[] = [
  ...csFoundationsUnit1Part1Lessons,
  ...csFoundationsUnit1Part2Lessons,
];
