import type { CourseLesson } from "@/data/course-types";
import { cloudUnit1Part1Lessons } from "@/data/courses/cloud-fundamentals/unit-1-part-1";
import { cloudUnit1Part2Lessons } from "@/data/courses/cloud-fundamentals/unit-1-part-2";

export const cloudUnit1Lessons: CourseLesson[] = [
  ...cloudUnit1Part1Lessons,
  ...cloudUnit1Part2Lessons,
];
