import type { CourseLesson } from "@/data/course-types";
import { goUnit1Part1Lessons } from "@/data/courses/go/unit-1-part-1";
import { goUnit1Part2Lessons } from "@/data/courses/go/unit-1-part-2";

export const goUnit1Lessons: CourseLesson[] = [
  ...goUnit1Part1Lessons,
  ...goUnit1Part2Lessons,
];
