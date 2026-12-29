import type { CourseLesson } from "@/data/course-types";
import { softwareEngineeringUnit2Part1Lessons } from "@/data/courses/software-engineering/unit-2-part-1";
import { softwareEngineeringUnit2Part2Lessons } from "@/data/courses/software-engineering/unit-2-part-2";

export const softwareEngineeringUnit2Lessons: CourseLesson[] = [
  ...softwareEngineeringUnit2Part1Lessons,
  ...softwareEngineeringUnit2Part2Lessons,
];
