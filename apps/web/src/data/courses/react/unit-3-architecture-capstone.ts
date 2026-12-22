import type { CourseLesson } from "@/data/course-types";
import { reactUnit3Part1 } from "@/data/courses/react/unit-3-part-1";
import { reactUnit3Part2 } from "@/data/courses/react/unit-3-part-2";
import { reactUnit3Part3 } from "@/data/courses/react/unit-3-part-3";

export const reactUnit3Lessons: CourseLesson[] = [
  ...reactUnit3Part1,
  ...reactUnit3Part2,
  ...reactUnit3Part3,
];
