import type { CourseLesson } from "@/data/course-types";
import { nextjsUnit2Part1Lessons } from "@/data/courses/nextjs/unit-2-part-1";
import { nextjsUnit2Part2Lessons } from "@/data/courses/nextjs/unit-2-part-2";

export const nextjsUnit2Lessons: CourseLesson[] = [
  ...nextjsUnit2Part1Lessons,
  ...nextjsUnit2Part2Lessons,
];
