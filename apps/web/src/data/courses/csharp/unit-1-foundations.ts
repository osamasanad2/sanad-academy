import type { CourseLesson } from "@/data/course-types";
import { csharpUnit1Part1Lessons } from "@/data/courses/csharp/unit-1-part-1";
import { csharpUnit1Part2Lessons } from "@/data/courses/csharp/unit-1-part-2";

export const csharpUnit1Lessons: CourseLesson[] = [
  ...csharpUnit1Part1Lessons,
  ...csharpUnit1Part2Lessons,
];
