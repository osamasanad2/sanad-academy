import type { CourseLesson } from "@/data/course-types";
import { dockerUnit2Part1Lessons } from "@/data/courses/docker/unit-2-part-1";
import { dockerUnit2Part2Lessons } from "@/data/courses/docker/unit-2-part-2";

export const dockerUnit2Lessons: CourseLesson[] = [
  ...dockerUnit2Part1Lessons,
  ...dockerUnit2Part2Lessons,
];
