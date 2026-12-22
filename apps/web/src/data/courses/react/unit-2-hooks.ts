import type { CourseLesson } from "@/data/course-types";
import { reactUnit2Part1 } from "@/data/courses/react/unit-2-part-1";
import { reactUnit2Part2 } from "@/data/courses/react/unit-2-part-2";
import { reactUnit2Part3 } from "@/data/courses/react/unit-2-part-3";

export const reactUnit2Lessons: CourseLesson[] = [
  ...reactUnit2Part1,
  ...reactUnit2Part2,
  ...reactUnit2Part3,
];
