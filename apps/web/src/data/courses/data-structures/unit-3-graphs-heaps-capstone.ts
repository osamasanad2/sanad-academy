import type { CourseLesson } from "@/data/course-types";
import { dataStructuresUnit3Part1Lessons } from "@/data/courses/data-structures/unit-3-part-1";
import { dataStructuresUnit3Part2Lessons } from "@/data/courses/data-structures/unit-3-part-2";

export const dataStructuresUnit3Lessons: CourseLesson[] = [
  ...dataStructuresUnit3Part1Lessons,
  ...dataStructuresUnit3Part2Lessons,
];
