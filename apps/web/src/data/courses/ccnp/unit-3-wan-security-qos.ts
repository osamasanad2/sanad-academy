import type { CourseLesson } from "@/data/course-types";
import { ccnpUnit3Part1Lessons } from "@/data/courses/ccnp/unit-3-part-1";
import { ccnpUnit3Part2Lessons } from "@/data/courses/ccnp/unit-3-part-2";

export const ccnpUnit3Lessons: CourseLesson[] = [
  ...ccnpUnit3Part1Lessons,
  ...ccnpUnit3Part2Lessons,
];
