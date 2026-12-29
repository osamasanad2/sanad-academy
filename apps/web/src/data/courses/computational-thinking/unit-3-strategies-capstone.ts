import type { CourseLesson } from "@/data/course-types";
import { ctUnit3Part1Lessons } from "@/data/courses/computational-thinking/unit-3-part-1";
import { ctUnit3Part2Lessons } from "@/data/courses/computational-thinking/unit-3-part-2";

export const ctUnit3Lessons: CourseLesson[] = [
  ...ctUnit3Part1Lessons,
  ...ctUnit3Part2Lessons,
];
