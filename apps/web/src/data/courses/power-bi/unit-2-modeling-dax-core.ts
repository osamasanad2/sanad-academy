import type { CourseLesson } from "@/data/course-types";
import { powerBiUnit2Part1Lessons } from "@/data/courses/power-bi/unit-2-part-1";
import { powerBiUnit2Part2Lessons } from "@/data/courses/power-bi/unit-2-part-2";

export const powerBiUnit2Lessons: CourseLesson[] = [
  ...powerBiUnit2Part1Lessons,
  ...powerBiUnit2Part2Lessons,
];
