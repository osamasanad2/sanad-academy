import type { CourseLesson } from "@/data/course-types";
import { softwareTestingUnit3Part1Lessons } from "@/data/courses/software-testing/unit-3-part-1";
import { softwareTestingUnit3Part2Lessons } from "@/data/courses/software-testing/unit-3-part-2";

export const softwareTestingUnit3Lessons: CourseLesson[] = [
  ...softwareTestingUnit3Part1Lessons,
  ...softwareTestingUnit3Part2Lessons,
];
