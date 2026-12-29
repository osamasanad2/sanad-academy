import type { CourseLesson } from "@/data/course-types";
import { dataVisualizationUnit3Part1Lessons } from "@/data/courses/data-visualization/unit-3-part-1";
import { dataVisualizationUnit3Part2Lessons } from "@/data/courses/data-visualization/unit-3-part-2";

export const dataVisualizationUnit3Lessons: CourseLesson[] = [
  ...dataVisualizationUnit3Part1Lessons,
  ...dataVisualizationUnit3Part2Lessons,
];
