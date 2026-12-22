import type { CourseLesson } from "@/data/course-types";
import { angularUnit2Part1 } from "@/data/courses/angular/unit-2-part-1";
import { angularUnit2Part2 } from "@/data/courses/angular/unit-2-part-2";

export const angularUnit2Lessons: CourseLesson[] = [
  ...angularUnit2Part1,
  ...angularUnit2Part2,
];
