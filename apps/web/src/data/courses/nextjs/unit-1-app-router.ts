import type { CourseLesson } from "@/data/course-types";
import { nextjsUnit1Part1Lessons } from "@/data/courses/nextjs/unit-1-part-1";
import { nextjsUnit1Part2Lessons } from "@/data/courses/nextjs/unit-1-part-2";

export const nextjsUnit1Lessons: CourseLesson[] = [
  ...nextjsUnit1Part1Lessons,
  ...nextjsUnit1Part2Lessons,
];
