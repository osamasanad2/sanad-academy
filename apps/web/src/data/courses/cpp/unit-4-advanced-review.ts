import type { CourseLesson } from "@/data/course-types";
import { cppUnit4Part1Lessons } from "@/data/courses/cpp/unit-4-part-1";
import { cppUnit4Part2Lessons } from "@/data/courses/cpp/unit-4-part-2";

export const cppUnit4Lessons: CourseLesson[] = [
  ...cppUnit4Part1Lessons,
  ...cppUnit4Part2Lessons,
];
