import type { CourseLesson } from "@/data/course-types";
import { ccnpUnit2Part1Lessons } from "@/data/courses/ccnp/unit-2-part-1";
import { ccnpUnit2Part2Lessons } from "@/data/courses/ccnp/unit-2-part-2";

export const ccnpUnit2Lessons: CourseLesson[] = [
  ...ccnpUnit2Part1Lessons,
  ...ccnpUnit2Part2Lessons,
];
