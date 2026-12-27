import type { CourseLesson } from "@/data/course-types";
import { linuxUnit3Part1Lessons } from "@/data/courses/linux/unit-3-part-1";
import { linuxUnit3Part2Lessons } from "@/data/courses/linux/unit-3-part-2";

export const linuxUnit3Lessons: CourseLesson[] = [
  ...linuxUnit3Part1Lessons,
  ...linuxUnit3Part2Lessons,
];
