import type { CourseLesson } from "@/data/course-types";
import { probabilityUnit3Part1Lessons } from "@/data/courses/probability-statistics/unit-3-part-1";
import { probabilityUnit3Part2Lessons } from "@/data/courses/probability-statistics/unit-3-part-2";

export const probabilityUnit3Lessons: CourseLesson[] = [
  ...probabilityUnit3Part1Lessons,
  ...probabilityUnit3Part2Lessons,
];
