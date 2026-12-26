import type { CourseLesson } from "@/data/course-types";
import { restOpenapiUnit1Part1Lessons } from "@/data/courses/rest-openapi/unit-1-part-1";
import { restOpenapiUnit1Part2Lessons } from "@/data/courses/rest-openapi/unit-1-part-2";

export const restOpenapiUnit1Lessons: CourseLesson[] = [
  ...restOpenapiUnit1Part1Lessons,
  ...restOpenapiUnit1Part2Lessons,
];
