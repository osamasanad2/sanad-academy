import type { CourseLesson } from "@/data/course-types";
import { calculusUnit3Part1Lessons } from "@/data/courses/calculus/unit-3-part-1";
import { calculusUnit3Part2Lessons } from "@/data/courses/calculus/unit-3-part-2";

export const calculusUnit3Lessons: CourseLesson[] = [
  ...calculusUnit3Part1Lessons,
  ...calculusUnit3Part2Lessons,
];
