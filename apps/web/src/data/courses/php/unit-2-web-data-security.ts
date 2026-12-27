import type { CourseLesson } from "@/data/course-types";
import { phpUnit2Part1Lessons } from "@/data/courses/php/unit-2-part-1";
import { phpUnit2Part2Lessons } from "@/data/courses/php/unit-2-part-2";

export const phpUnit2Lessons: CourseLesson[] = [
  ...phpUnit2Part1Lessons,
  ...phpUnit2Part2Lessons,
];
