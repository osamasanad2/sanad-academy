import type { CourseLesson } from "@/data/course-types";
import { restOpenapiUnit2Part1Lessons } from "@/data/courses/rest-openapi/unit-2-part-1";
import { restOpenapiUnit2Part2Lessons } from "@/data/courses/rest-openapi/unit-2-part-2";

export const restOpenapiUnit2Lessons: CourseLesson[] = [
  ...restOpenapiUnit2Part1Lessons,
  ...restOpenapiUnit2Part2Lessons,
];
