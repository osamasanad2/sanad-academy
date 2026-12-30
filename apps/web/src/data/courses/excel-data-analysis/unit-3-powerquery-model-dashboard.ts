import type { CourseLesson } from "@/data/course-types";
import { excelUnit3Part1Lessons } from "@/data/courses/excel-data-analysis/unit-3-part-1";
import { excelUnit3Part2Lessons } from "@/data/courses/excel-data-analysis/unit-3-part-2";

export const excelUnit3Lessons: CourseLesson[] = [
  ...excelUnit3Part1Lessons,
  ...excelUnit3Part2Lessons,
];
