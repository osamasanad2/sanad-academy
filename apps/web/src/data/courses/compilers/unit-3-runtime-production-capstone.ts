import type { CourseLesson } from "@/data/course-types";
import { compilersUnit3Part1Lessons } from "@/data/courses/compilers/unit-3-part-1";
import { compilersUnit3Part2Lessons } from "@/data/courses/compilers/unit-3-part-2";

export const compilersUnit3Lessons: CourseLesson[] = [
  ...compilersUnit3Part1Lessons,
  ...compilersUnit3Part2Lessons,
];
