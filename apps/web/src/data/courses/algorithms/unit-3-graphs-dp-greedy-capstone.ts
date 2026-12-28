import type { CourseLesson } from "@/data/course-types";
import { algorithmsUnit3Part1Lessons } from "@/data/courses/algorithms/unit-3-part-1";
import { algorithmsUnit3Part2Lessons } from "@/data/courses/algorithms/unit-3-part-2";

export const algorithmsUnit3Lessons: CourseLesson[] = [
  ...algorithmsUnit3Part1Lessons,
  ...algorithmsUnit3Part2Lessons,
];
