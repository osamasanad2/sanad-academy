import type { CourseLesson } from "@/data/course-types";
import { ccnpUnit4Part1Lessons } from "@/data/courses/ccnp/unit-4-part-1";
import { ccnpUnit4Part2Lessons } from "@/data/courses/ccnp/unit-4-part-2";

export const ccnpUnit4Lessons: CourseLesson[] = [
  ...ccnpUnit4Part1Lessons,
  ...ccnpUnit4Part2Lessons,
];
