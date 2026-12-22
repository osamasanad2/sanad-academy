import type { CourseLesson } from "@/data/course-types";
import { angularUnit1Part1 } from "@/data/courses/angular/unit-1-part-1";
import { angularUnit1Part2 } from "@/data/courses/angular/unit-1-part-2";
import { angularUnit1Part3 } from "@/data/courses/angular/unit-1-part-3";

export const angularUnit1Lessons: CourseLesson[] = [
  ...angularUnit1Part1,
  ...angularUnit1Part2,
  ...angularUnit1Part3,
];
