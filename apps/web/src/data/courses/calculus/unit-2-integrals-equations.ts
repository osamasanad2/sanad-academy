import type { CourseLesson } from "@/data/course-types";
import { calculusUnit2Part1Lessons } from "@/data/courses/calculus/unit-2-part-1";
import { calculusUnit2Part2Lessons } from "@/data/courses/calculus/unit-2-part-2";

export const calculusUnit2Lessons: CourseLesson[] = [
  ...calculusUnit2Part1Lessons,
  ...calculusUnit2Part2Lessons,
];
