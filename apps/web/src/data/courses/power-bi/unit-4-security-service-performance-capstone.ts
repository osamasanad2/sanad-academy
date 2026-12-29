import type { CourseLesson } from "@/data/course-types";
import { powerBiUnit4Part1Lessons } from "@/data/courses/power-bi/unit-4-part-1";
import { powerBiUnit4Part2Lessons } from "@/data/courses/power-bi/unit-4-part-2";

export const powerBiUnit4Lessons: CourseLesson[] = [
  ...powerBiUnit4Part1Lessons,
  ...powerBiUnit4Part2Lessons,
];
