import type { CourseLesson } from "@/data/course-types";
import { dataAnalysisUnit1Part1Lessons } from "@/data/courses/data-analysis/unit-1-part-1";
import { dataAnalysisUnit1Part2Lessons } from "@/data/courses/data-analysis/unit-1-part-2";

export const dataAnalysisUnit1Lessons: CourseLesson[] = [
  ...dataAnalysisUnit1Part1Lessons,
  ...dataAnalysisUnit1Part2Lessons,
];
