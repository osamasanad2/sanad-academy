import type { CourseLesson } from "@/data/course-types";
import { cUnit4Part1Lessons } from "@/data/courses/c-programming/unit-4-systems-capstone-part-1";
import { cUnit4Part2Lessons } from "@/data/courses/c-programming/unit-4-systems-capstone-part-2";

export const cUnit4Lessons: CourseLesson[] = [
  ...cUnit4Part1Lessons,
  ...cUnit4Part2Lessons,
];
