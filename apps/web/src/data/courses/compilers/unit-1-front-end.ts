import type { CourseLesson } from "@/data/course-types";
import { compilersUnit1Part1Lessons } from "@/data/courses/compilers/unit-1-part-1";
import { compilersUnit1Part2Lessons } from "@/data/courses/compilers/unit-1-part-2";

export const compilersUnit1Lessons: CourseLesson[] = [
  ...compilersUnit1Part1Lessons,
  ...compilersUnit1Part2Lessons,
];
