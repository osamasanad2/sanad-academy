import type { CourseLesson } from "@/data/course-types";
import { phpUnit3Part1Lessons } from "@/data/courses/php/unit-3-part-1";
import { phpUnit3Part2Lessons } from "@/data/courses/php/unit-3-part-2";

export const phpUnit3Lessons: CourseLesson[] = [
  ...phpUnit3Part1Lessons,
  ...phpUnit3Part2Lessons,
];
