import type { CourseLesson } from "@/data/course-types";
import { ctUnit2Part1Lessons } from "@/data/courses/computational-thinking/unit-2-part-1";
import { ctUnit2Part2Lessons } from "@/data/courses/computational-thinking/unit-2-part-2";

export const ctUnit2Lessons: CourseLesson[] = [
  ...ctUnit2Part1Lessons,
  ...ctUnit2Part2Lessons,
];
