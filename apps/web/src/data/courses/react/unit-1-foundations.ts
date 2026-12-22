import type { CourseLesson } from "@/data/course-types";
import { reactUnit1Part1 } from "@/data/courses/react/unit-1-part-1";
import { reactUnit1Part2 } from "@/data/courses/react/unit-1-part-2";
import { reactUnit1Part3 } from "@/data/courses/react/unit-1-part-3";

export const reactUnit1Lessons: CourseLesson[] = [
  ...reactUnit1Part1,
  ...reactUnit1Part2,
  ...reactUnit1Part3,
];
