import type { CourseLesson } from "@/data/course-types";
import { softwareTestingUnit1Part1Lessons } from "@/data/courses/software-testing/unit-1-part-1";
import { softwareTestingUnit1Part2Lessons } from "@/data/courses/software-testing/unit-1-part-2";

export const softwareTestingUnit1Lessons: CourseLesson[] = [
  ...softwareTestingUnit1Part1Lessons,
  ...softwareTestingUnit1Part2Lessons,
];
