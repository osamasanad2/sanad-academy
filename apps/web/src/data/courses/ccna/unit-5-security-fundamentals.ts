import type { CourseLesson } from "@/data/course-types";
import { ccnaUnit5Part1Lessons } from "@/data/courses/ccna/unit-5-part-1";
import { ccnaUnit5Part2Lessons } from "@/data/courses/ccna/unit-5-part-2";

export const ccnaUnit5Lessons: CourseLesson[] = [
  ...ccnaUnit5Part1Lessons,
  ...ccnaUnit5Part2Lessons,
];
