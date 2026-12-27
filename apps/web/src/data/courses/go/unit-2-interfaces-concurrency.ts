import type { CourseLesson } from "@/data/course-types";
import { goUnit2Part1Lessons } from "@/data/courses/go/unit-2-part-1";
import { goUnit2Part2Lessons } from "@/data/courses/go/unit-2-part-2";

export const goUnit2Lessons: CourseLesson[] = [
  ...goUnit2Part1Lessons,
  ...goUnit2Part2Lessons,
];
