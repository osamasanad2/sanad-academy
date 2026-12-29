import type { CourseLesson } from "@/data/course-types";
import { probabilityUnit1Part1Lessons } from "@/data/courses/probability-statistics/unit-1-part-1";
import { probabilityUnit1Part2Lessons } from "@/data/courses/probability-statistics/unit-1-part-2";

export const probabilityUnit1Lessons: CourseLesson[] = [
  ...probabilityUnit1Part1Lessons,
  ...probabilityUnit1Part2Lessons,
];
