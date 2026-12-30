import type { CourseLesson } from "@/data/course-types";
import { excelUnit2Part1Lessons } from "@/data/courses/excel-data-analysis/unit-2-part-1";
import { excelUnit2Part2Lessons } from "@/data/courses/excel-data-analysis/unit-2-part-2";

export const excelUnit2Lessons: CourseLesson[] = [
  ...excelUnit2Part1Lessons,
  ...excelUnit2Part2Lessons,
];
