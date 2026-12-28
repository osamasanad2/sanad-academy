import type { CourseLesson } from "@/data/course-types";
import { probabilityUnit2Part1Lessons } from "@/data/courses/probability-statistics/unit-2-part-1";
import { probabilityUnit2Part2Lessons } from "@/data/courses/probability-statistics/unit-2-part-2";

export const probabilityUnit2Lessons: CourseLesson[] = [
  ...probabilityUnit2Part1Lessons,
  ...probabilityUnit2Part2Lessons,
];
