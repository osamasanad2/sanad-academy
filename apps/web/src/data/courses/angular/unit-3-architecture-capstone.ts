import type { CourseLesson } from "@/data/course-types";
import { angularUnit3Part1 } from "@/data/courses/angular/unit-3-part-1";
import { angularUnit3Part2 } from "@/data/courses/angular/unit-3-part-2";

export const angularUnit3Lessons: CourseLesson[] = [
  ...angularUnit3Part1,
  ...angularUnit3Part2,
];
