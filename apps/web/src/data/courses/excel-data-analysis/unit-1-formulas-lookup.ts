import type { CourseLesson } from "@/data/course-types";
import { excelUnit1Part1Lessons } from "@/data/courses/excel-data-analysis/unit-1-part-1";
import { excelUnit1Part2Lessons } from "@/data/courses/excel-data-analysis/unit-1-part-2";

export const excelUnit1Lessons: CourseLesson[] = [
  ...excelUnit1Part1Lessons,
  ...excelUnit1Part2Lessons,
];
