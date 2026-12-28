import type { CourseLesson } from "@/data/course-types";
import { ccnaUnit6Part1Lessons } from "@/data/courses/ccna/unit-6-part-1";
import { ccnaUnit6Part2Lessons } from "@/data/courses/ccna/unit-6-part-2";

export const ccnaUnit6Lessons: CourseLesson[] = [
  ...ccnaUnit6Part1Lessons,
  ...ccnaUnit6Part2Lessons,
];
