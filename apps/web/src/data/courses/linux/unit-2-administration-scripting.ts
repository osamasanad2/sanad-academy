import type { CourseLesson } from "@/data/course-types";
import { linuxUnit2Part1Lessons } from "@/data/courses/linux/unit-2-part-1";
import { linuxUnit2Part2Lessons } from "@/data/courses/linux/unit-2-part-2";

export const linuxUnit2Lessons: CourseLesson[] = [
  ...linuxUnit2Part1Lessons,
  ...linuxUnit2Part2Lessons,
];
