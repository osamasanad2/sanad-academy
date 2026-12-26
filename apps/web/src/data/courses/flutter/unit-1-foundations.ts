import type { CourseLesson } from "@/data/course-types";
import { flutterUnit1Part1Lessons } from "@/data/courses/flutter/unit-1-part-1";
import { flutterUnit1Part2Lessons } from "@/data/courses/flutter/unit-1-part-2";

export const flutterUnit1Lessons: CourseLesson[] = [
  ...flutterUnit1Part1Lessons,
  ...flutterUnit1Part2Lessons,
];
