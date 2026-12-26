import type { CourseLesson } from "@/data/course-types";
import { flutterUnit2Part1Lessons } from "@/data/courses/flutter/unit-2-part-1";
import { flutterUnit2Part2Lessons } from "@/data/courses/flutter/unit-2-part-2";

export const flutterUnit2Lessons: CourseLesson[] = [
  ...flutterUnit2Part1Lessons,
  ...flutterUnit2Part2Lessons,
];
