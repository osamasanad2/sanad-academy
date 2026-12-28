import type { CourseLesson } from "@/data/course-types";
import { dataEngineeringUnit3Part1Lessons } from "@/data/courses/data-engineering/unit-3-part-1";
import { dataEngineeringUnit3Part2Lessons } from "@/data/courses/data-engineering/unit-3-part-2";

export const dataEngineeringUnit3Lessons: CourseLesson[] = [
  ...dataEngineeringUnit3Part1Lessons,
  ...dataEngineeringUnit3Part2Lessons,
];
