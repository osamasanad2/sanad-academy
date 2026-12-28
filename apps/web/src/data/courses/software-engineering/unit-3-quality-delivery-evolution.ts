import type { CourseLesson } from "@/data/course-types";
import { softwareEngineeringUnit3Part1Lessons } from "@/data/courses/software-engineering/unit-3-part-1";
import { softwareEngineeringUnit3Part2Lessons } from "@/data/courses/software-engineering/unit-3-part-2";

export const softwareEngineeringUnit3Lessons: CourseLesson[] = [
  ...softwareEngineeringUnit3Part1Lessons,
  ...softwareEngineeringUnit3Part2Lessons,
];
