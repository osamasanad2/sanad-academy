import type { CourseLesson } from "@/data/course-types";
import { calculusUnit1Part1Lessons } from "@/data/courses/calculus/unit-1-part-1";
import { calculusUnit1Part2Lessons } from "@/data/courses/calculus/unit-1-part-2";

export const calculusUnit1Lessons: CourseLesson[] = [
  ...calculusUnit1Part1Lessons,
  ...calculusUnit1Part2Lessons,
];
