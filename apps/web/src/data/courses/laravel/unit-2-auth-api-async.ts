import type { CourseLesson } from "@/data/course-types";
import { laravelUnit2Part1Lessons } from "@/data/courses/laravel/unit-2-part-1";
import { laravelUnit2Part2Lessons } from "@/data/courses/laravel/unit-2-part-2";

export const laravelUnit2Lessons: CourseLesson[] = [
  ...laravelUnit2Part1Lessons,
  ...laravelUnit2Part2Lessons,
];
