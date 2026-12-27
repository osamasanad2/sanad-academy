import type { CourseLesson } from "@/data/course-types";
import { csharpUnit2Part1Lessons } from "@/data/courses/csharp/unit-2-part-1";
import { csharpUnit2Part2Lessons } from "@/data/courses/csharp/unit-2-part-2";

export const csharpUnit2Lessons: CourseLesson[] = [
  ...csharpUnit2Part1Lessons,
  ...csharpUnit2Part2Lessons,
];
