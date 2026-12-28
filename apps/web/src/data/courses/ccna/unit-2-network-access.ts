import type { CourseLesson } from "@/data/course-types";
import { ccnaUnit2Part1Lessons } from "@/data/courses/ccna/unit-2-part-1";
import { ccnaUnit2Part2Lessons } from "@/data/courses/ccna/unit-2-part-2";

export const ccnaUnit2Lessons: CourseLesson[] = [
  ...ccnaUnit2Part1Lessons,
  ...ccnaUnit2Part2Lessons,
];
