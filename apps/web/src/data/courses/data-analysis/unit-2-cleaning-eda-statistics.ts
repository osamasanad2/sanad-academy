import type { CourseLesson } from "@/data/course-types";
import { dataAnalysisUnit2Part1Lessons } from "@/data/courses/data-analysis/unit-2-part-1";
import { dataAnalysisUnit2Part2Lessons } from "@/data/courses/data-analysis/unit-2-part-2";

export const dataAnalysisUnit2Lessons: CourseLesson[] = [
  ...dataAnalysisUnit2Part1Lessons,
  ...dataAnalysisUnit2Part2Lessons,
];
