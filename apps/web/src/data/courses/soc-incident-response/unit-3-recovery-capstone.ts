import type { CourseLesson } from "@/data/course-types";
import { socUnit3Part1Lessons } from "@/data/courses/soc-incident-response/unit-3-part-1";
import { socUnit3Part2Lessons } from "@/data/courses/soc-incident-response/unit-3-part-2";

export const socUnit3Lessons: CourseLesson[] = [
  ...socUnit3Part1Lessons,
  ...socUnit3Part2Lessons,
];
