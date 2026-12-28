import type { CourseLesson } from "@/data/course-types";
import { csFoundationsUnit3Part1Lessons } from "@/data/courses/computer-science-foundations/unit-3-part-1";
import { csFoundationsUnit3Part2Lessons } from "@/data/courses/computer-science-foundations/unit-3-part-2";

export const csFoundationsUnit3Lessons: CourseLesson[] = [
  ...csFoundationsUnit3Part1Lessons,
  ...csFoundationsUnit3Part2Lessons,
];
