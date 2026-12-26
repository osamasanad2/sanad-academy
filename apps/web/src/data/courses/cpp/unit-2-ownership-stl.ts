import type { CourseLesson } from "@/data/course-types";
import { cppUnit2Part1Lessons } from "@/data/courses/cpp/unit-2-part-1";
import { cppUnit2Part2Lessons } from "@/data/courses/cpp/unit-2-part-2";

export const cppUnit2Lessons: CourseLesson[] = [
  ...cppUnit2Part1Lessons,
  ...cppUnit2Part2Lessons,
];
