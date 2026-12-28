import type { CourseLesson } from "@/data/course-types";
import { ccnpUnit1Part1Lessons } from "@/data/courses/ccnp/unit-1-part-1";
import { ccnpUnit1Part2Lessons } from "@/data/courses/ccnp/unit-1-part-2";

export const ccnpUnit1Lessons: CourseLesson[] = [
  ...ccnpUnit1Part1Lessons,
  ...ccnpUnit1Part2Lessons,
];
