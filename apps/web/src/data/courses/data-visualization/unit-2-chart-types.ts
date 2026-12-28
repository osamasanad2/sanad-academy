import type { CourseLesson } from "@/data/course-types";
import { dataVisualizationUnit2Part1Lessons } from "@/data/courses/data-visualization/unit-2-part-1";
import { dataVisualizationUnit2Part2Lessons } from "@/data/courses/data-visualization/unit-2-part-2";

export const dataVisualizationUnit2Lessons: CourseLesson[] = [
  ...dataVisualizationUnit2Part1Lessons,
  ...dataVisualizationUnit2Part2Lessons,
];
