import type { CourseLesson } from "@/data/course-types";
import { nextjsUnit3Part1Lessons } from "@/data/courses/nextjs/unit-3-part-1";
import { nextjsUnit3Part2Lessons } from "@/data/courses/nextjs/unit-3-part-2";

export const nextjsUnit3Lessons: CourseLesson[] = [
  ...nextjsUnit3Part1Lessons,
  ...nextjsUnit3Part2Lessons,
];
