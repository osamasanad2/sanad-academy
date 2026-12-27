import type { CourseLesson } from "@/data/course-types";
import { phpUnit1Part1Lessons } from "@/data/courses/php/unit-1-part-1";
import { phpUnit1Part2Lessons } from "@/data/courses/php/unit-1-part-2";

export const phpUnit1Lessons: CourseLesson[] = [
  ...phpUnit1Part1Lessons,
  ...phpUnit1Part2Lessons,
];
