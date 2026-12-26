import type { CourseLesson } from "@/data/course-types";
import { restOpenapiUnit3Part1Lessons } from "@/data/courses/rest-openapi/unit-3-part-1";
import { restOpenapiUnit3Part2Lessons } from "@/data/courses/rest-openapi/unit-3-part-2";

export const restOpenapiUnit3Lessons: CourseLesson[] = [
  ...restOpenapiUnit3Part1Lessons,
  ...restOpenapiUnit3Part2Lessons,
];
