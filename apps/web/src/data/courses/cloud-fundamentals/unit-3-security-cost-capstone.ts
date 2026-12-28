import type { CourseLesson } from "@/data/course-types";
import { cloudUnit3Part1Lessons } from "@/data/courses/cloud-fundamentals/unit-3-part-1";
import { cloudUnit3Part2Lessons } from "@/data/courses/cloud-fundamentals/unit-3-part-2";

export const cloudUnit3Lessons: CourseLesson[] = [
  ...cloudUnit3Part1Lessons,
  ...cloudUnit3Part2Lessons,
];
