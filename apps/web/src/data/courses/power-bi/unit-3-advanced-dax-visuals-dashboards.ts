import type { CourseLesson } from "@/data/course-types";
import { powerBiUnit3Part1Lessons } from "@/data/courses/power-bi/unit-3-part-1";
import { powerBiUnit3Part2Lessons } from "@/data/courses/power-bi/unit-3-part-2";

export const powerBiUnit3Lessons: CourseLesson[] = [
  ...powerBiUnit3Part1Lessons,
  ...powerBiUnit3Part2Lessons,
];
