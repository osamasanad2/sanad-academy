import type { CourseLesson } from "@/data/course-types";
import { dockerUnit1Part1Lessons } from "@/data/courses/docker/unit-1-part-1";
import { dockerUnit1Part2Lessons } from "@/data/courses/docker/unit-1-part-2";

export const dockerUnit1Lessons: CourseLesson[] = [
  ...dockerUnit1Part1Lessons,
  ...dockerUnit1Part2Lessons,
];
