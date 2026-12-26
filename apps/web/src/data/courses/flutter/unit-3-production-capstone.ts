import type { CourseLesson } from "@/data/course-types";
import { flutterUnit3Part1Lessons } from "@/data/courses/flutter/unit-3-part-1";
import { flutterUnit3Part2Lessons } from "@/data/courses/flutter/unit-3-part-2";

export const flutterUnit3Lessons: CourseLesson[] = [
  ...flutterUnit3Part1Lessons,
  ...flutterUnit3Part2Lessons,
];
