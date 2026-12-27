import type { CourseLesson } from "@/data/course-types";
import { laravelUnit1Part1Lessons } from "@/data/courses/laravel/unit-1-part-1";
import { laravelUnit1Part2Lessons } from "@/data/courses/laravel/unit-1-part-2";

export const laravelUnit1Lessons: CourseLesson[] = [
  ...laravelUnit1Part1Lessons,
  ...laravelUnit1Part2Lessons,
];
