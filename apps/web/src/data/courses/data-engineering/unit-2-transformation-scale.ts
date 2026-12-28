import type { CourseLesson } from "@/data/course-types";
import { dataEngineeringUnit2Part1Lessons } from "@/data/courses/data-engineering/unit-2-part-1";
import { dataEngineeringUnit2Part2Lessons } from "@/data/courses/data-engineering/unit-2-part-2";

export const dataEngineeringUnit2Lessons: CourseLesson[] = [
  ...dataEngineeringUnit2Part1Lessons,
  ...dataEngineeringUnit2Part2Lessons,
];
