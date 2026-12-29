import type { CourseLesson } from "@/data/course-types";
import { dockerUnit3Part1Lessons } from "@/data/courses/docker/unit-3-part-1";
import { dockerUnit3Part2Lessons } from "@/data/courses/docker/unit-3-part-2";

export const dockerUnit3Lessons: CourseLesson[] = [
  ...dockerUnit3Part1Lessons,
  ...dockerUnit3Part2Lessons,
];
