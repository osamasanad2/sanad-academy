import type { CourseLesson } from "@/data/course-types";
import { dataStructuresUnit1Part1Lessons } from "@/data/courses/data-structures/unit-1-part-1";
import { dataStructuresUnit1Part2Lessons } from "@/data/courses/data-structures/unit-1-part-2";

export const dataStructuresUnit1Lessons: CourseLesson[] = [
  ...dataStructuresUnit1Part1Lessons,
  ...dataStructuresUnit1Part2Lessons,
];
