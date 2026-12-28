import type { CourseLesson } from "@/data/course-types";
import { ccnaUnit4Part1Lessons } from "@/data/courses/ccna/unit-4-part-1";
import { ccnaUnit4Part2Lessons } from "@/data/courses/ccna/unit-4-part-2";

export const ccnaUnit4Lessons: CourseLesson[] = [
  ...ccnaUnit4Part1Lessons,
  ...ccnaUnit4Part2Lessons,
];
