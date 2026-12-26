import type { CourseLesson } from "@/data/course-types";
import { cppUnit1Part1Lessons } from "@/data/courses/cpp/unit-1-part-1";
import { cppUnit1Part2Lessons } from "@/data/courses/cpp/unit-1-part-2";

export const cppUnit1Lessons: CourseLesson[] = [
  ...cppUnit1Part1Lessons,
  ...cppUnit1Part2Lessons,
];
