import type { CourseLesson } from "@/data/course-types";
import { cloudUnit2Part1Lessons } from "@/data/courses/cloud-fundamentals/unit-2-part-1";
import { cloudUnit2Part2Lessons } from "@/data/courses/cloud-fundamentals/unit-2-part-2";

export const cloudUnit2Lessons: CourseLesson[] = [
  ...cloudUnit2Part1Lessons,
  ...cloudUnit2Part2Lessons,
];
