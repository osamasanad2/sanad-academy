import type { CourseLesson } from "@/data/course-types";
import { dataVisualizationUnit1Part1Lessons } from "@/data/courses/data-visualization/unit-1-part-1";
import { dataVisualizationUnit1Part2Lessons } from "@/data/courses/data-visualization/unit-1-part-2";

export const dataVisualizationUnit1Lessons: CourseLesson[] = [
  ...dataVisualizationUnit1Part1Lessons,
  ...dataVisualizationUnit1Part2Lessons,
];
