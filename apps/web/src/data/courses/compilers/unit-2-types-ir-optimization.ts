import type { CourseLesson } from "@/data/course-types";
import { compilersUnit2Part1Lessons } from "@/data/courses/compilers/unit-2-part-1";
import { compilersUnit2Part2Lessons } from "@/data/courses/compilers/unit-2-part-2";

export const compilersUnit2Lessons: CourseLesson[] = [
  ...compilersUnit2Part1Lessons,
  ...compilersUnit2Part2Lessons,
];
