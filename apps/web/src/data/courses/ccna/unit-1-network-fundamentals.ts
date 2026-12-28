import type { CourseLesson } from "@/data/course-types";
import { ccnaUnit1Part1Lessons } from "@/data/courses/ccna/unit-1-part-1";
import { ccnaUnit1Part2Lessons } from "@/data/courses/ccna/unit-1-part-2";

export const ccnaUnit1Lessons: CourseLesson[] = [
  ...ccnaUnit1Part1Lessons,
  ...ccnaUnit1Part2Lessons,
];
