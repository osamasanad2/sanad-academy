import type { CourseLesson } from "@/data/course-types";
import { archUnit3Part1Lessons } from "@/data/courses/computer-architecture/unit-3-part-1";
import { archUnit3Part2Lessons } from "@/data/courses/computer-architecture/unit-3-part-2";

export const archUnit3Lessons: CourseLesson[] = [
  ...archUnit3Part1Lessons,
  ...archUnit3Part2Lessons,
];
