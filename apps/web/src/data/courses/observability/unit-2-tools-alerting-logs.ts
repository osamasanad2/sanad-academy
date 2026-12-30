import type { CourseLesson } from "@/data/course-types";
import { observabilityUnit2Part1Lessons } from "@/data/courses/observability/unit-2-part-1";
import { observabilityUnit2Part2Lessons } from "@/data/courses/observability/unit-2-part-2";

export const observabilityUnit2Lessons: CourseLesson[] = [
  ...observabilityUnit2Part1Lessons,
  ...observabilityUnit2Part2Lessons,
];
