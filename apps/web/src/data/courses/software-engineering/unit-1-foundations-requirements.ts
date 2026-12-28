import type { CourseLesson } from "@/data/course-types";
import { softwareEngineeringUnit1Part1Lessons } from "@/data/courses/software-engineering/unit-1-part-1";
import { softwareEngineeringUnit1Part2Lessons } from "@/data/courses/software-engineering/unit-1-part-2";

export const softwareEngineeringUnit1Lessons: CourseLesson[] = [
  ...softwareEngineeringUnit1Part1Lessons,
  ...softwareEngineeringUnit1Part2Lessons,
];
