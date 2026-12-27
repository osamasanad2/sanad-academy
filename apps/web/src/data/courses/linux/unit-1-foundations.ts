import type { CourseLesson } from "@/data/course-types";
import { linuxUnit1Part1Lessons } from "@/data/courses/linux/unit-1-part-1";
import { linuxUnit1Part2Lessons } from "@/data/courses/linux/unit-1-part-2";

export const linuxUnit1Lessons: CourseLesson[] = [
  ...linuxUnit1Part1Lessons,
  ...linuxUnit1Part2Lessons,
];
