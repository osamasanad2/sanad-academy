import type { CourseLesson } from "@/data/course-types";
import { dataStructuresUnit2Part1Lessons } from "@/data/courses/data-structures/unit-2-part-1";
import { dataStructuresUnit2Part2Lessons } from "@/data/courses/data-structures/unit-2-part-2";

export const dataStructuresUnit2Lessons: CourseLesson[] = [
  ...dataStructuresUnit2Part1Lessons,
  ...dataStructuresUnit2Part2Lessons,
];
