import type { CourseLesson } from "@/data/course-types";
import { ctUnit1Part1Lessons } from "@/data/courses/computational-thinking/unit-1-part-1";
import { ctUnit1Part2Lessons } from "@/data/courses/computational-thinking/unit-1-part-2";

export const ctUnit1Lessons: CourseLesson[] = [
  ...ctUnit1Part1Lessons,
  ...ctUnit1Part2Lessons,
];
