import type { CourseLesson } from "@/data/course-types";
import { csharpUnit3Part1Lessons } from "@/data/courses/csharp/unit-3-part-1";
import { csharpUnit3Part2Lessons } from "@/data/courses/csharp/unit-3-part-2";

export const csharpUnit3Lessons: CourseLesson[] = [
  ...csharpUnit3Part1Lessons,
  ...csharpUnit3Part2Lessons,
];
