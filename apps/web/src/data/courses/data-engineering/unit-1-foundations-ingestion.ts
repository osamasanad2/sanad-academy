import type { CourseLesson } from "@/data/course-types";
import { dataEngineeringUnit1Part1Lessons } from "@/data/courses/data-engineering/unit-1-part-1";
import { dataEngineeringUnit1Part2Lessons } from "@/data/courses/data-engineering/unit-1-part-2";

export const dataEngineeringUnit1Lessons: CourseLesson[] = [
  ...dataEngineeringUnit1Part1Lessons,
  ...dataEngineeringUnit1Part2Lessons,
];
