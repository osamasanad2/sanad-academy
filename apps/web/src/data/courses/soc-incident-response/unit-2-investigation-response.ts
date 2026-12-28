import type { CourseLesson } from "@/data/course-types";
import { socUnit2Part1Lessons } from "@/data/courses/soc-incident-response/unit-2-part-1";
import { socUnit2Part2Lessons } from "@/data/courses/soc-incident-response/unit-2-part-2";

export const socUnit2Lessons: CourseLesson[] = [
  ...socUnit2Part1Lessons,
  ...socUnit2Part2Lessons,
];
