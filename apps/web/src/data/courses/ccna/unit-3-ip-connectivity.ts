import type { CourseLesson } from "@/data/course-types";
import { ccnaUnit3Part1Lessons } from "@/data/courses/ccna/unit-3-part-1";
import { ccnaUnit3Part2Lessons } from "@/data/courses/ccna/unit-3-part-2";

export const ccnaUnit3Lessons: CourseLesson[] = [
  ...ccnaUnit3Part1Lessons,
  ...ccnaUnit3Part2Lessons,
];
