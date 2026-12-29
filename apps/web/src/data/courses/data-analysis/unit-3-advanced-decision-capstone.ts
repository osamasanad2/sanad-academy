import type { CourseLesson } from "@/data/course-types";
import { dataAnalysisUnit3Part1Lessons } from "@/data/courses/data-analysis/unit-3-part-1";
import { dataAnalysisUnit3Part2Lessons } from "@/data/courses/data-analysis/unit-3-part-2";

export const dataAnalysisUnit3Lessons: CourseLesson[] = [
  ...dataAnalysisUnit3Part1Lessons,
  ...dataAnalysisUnit3Part2Lessons,
];
