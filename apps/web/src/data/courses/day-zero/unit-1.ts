import type { CourseLesson } from "@/data/course-types";
import { dayZeroUnit1Part1Lessons } from "@/data/courses/day-zero/unit-1-part-1";
import { dayZeroUnit1Part2Lessons } from "@/data/courses/day-zero/unit-1-part-2";

export const dayZeroUnit1Lessons: CourseLesson[] = [
  ...dayZeroUnit1Part1Lessons,
  ...dayZeroUnit1Part2Lessons,
];
