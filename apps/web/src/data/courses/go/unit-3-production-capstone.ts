import type { CourseLesson } from "@/data/course-types";
import { goUnit3Part1Lessons } from "@/data/courses/go/unit-3-part-1";
import { goUnit3Part2Lessons } from "@/data/courses/go/unit-3-part-2";

export const goUnit3Lessons: CourseLesson[] = [
  ...goUnit3Part1Lessons,
  ...goUnit3Part2Lessons,
];
