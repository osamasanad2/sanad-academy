import type { CourseLesson } from "@/data/course-types";
import { powerBiUnit1Part1Lessons } from "@/data/courses/power-bi/unit-1-part-1";
import { powerBiUnit1Part2Lessons } from "@/data/courses/power-bi/unit-1-part-2";

export const powerBiUnit1Lessons: CourseLesson[] = [
  ...powerBiUnit1Part1Lessons,
  ...powerBiUnit1Part2Lessons,
];
