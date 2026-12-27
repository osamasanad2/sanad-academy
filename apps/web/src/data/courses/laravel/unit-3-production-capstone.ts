import type { CourseLesson } from "@/data/course-types";
import { laravelUnit3Part1Lessons } from "@/data/courses/laravel/unit-3-part-1";
import { laravelUnit3Part2Lessons } from "@/data/courses/laravel/unit-3-part-2";

export const laravelUnit3Lessons: CourseLesson[] = [
  ...laravelUnit3Part1Lessons,
  ...laravelUnit3Part2Lessons,
];
