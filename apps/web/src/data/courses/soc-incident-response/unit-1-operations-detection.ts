import type { CourseLesson } from "@/data/course-types";
import { socUnit1Part1Lessons } from "@/data/courses/soc-incident-response/unit-1-part-1";
import { socUnit1Part2Lessons } from "@/data/courses/soc-incident-response/unit-1-part-2";

export const socUnit1Lessons: CourseLesson[] = [
  ...socUnit1Part1Lessons,
  ...socUnit1Part2Lessons,
];
