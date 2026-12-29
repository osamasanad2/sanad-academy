import type { CourseLesson } from "@/data/course-types";
import { reactUnit4Part1 } from "@/data/courses/react/unit-4-part-1";
import { reactUnit4Part2 } from "@/data/courses/react/unit-4-part-2";

export const reactUnit4Lessons: CourseLesson[] = [
  ...reactUnit4Part1,
  ...reactUnit4Part2,
];
