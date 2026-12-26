import type { CourseLesson } from "@/data/course-types";
import { cppUnit3Part1Lessons } from "./unit-3-part-1";
import { cppUnit3Part2Lessons } from "./unit-3-part-2";

export const cppUnit3Lessons: CourseLesson[] = [
  ...cppUnit3Part1Lessons,
  ...cppUnit3Part2Lessons,
];
