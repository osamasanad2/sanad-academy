import type { CourseLesson } from "@/data/course-types";
import { softwareTestingUnit2Part1Lessons } from "@/data/courses/software-testing/unit-2-part-1";
import { softwareTestingUnit2Part2Lessons } from "@/data/courses/software-testing/unit-2-part-2";

export const softwareTestingUnit2Lessons: CourseLesson[] = [
  ...softwareTestingUnit2Part1Lessons,
  ...softwareTestingUnit2Part2Lessons,
];
