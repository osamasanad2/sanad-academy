import type { CourseLesson } from "@/data/course-types";
import { observabilityUnit1Part1Lessons } from "@/data/courses/observability/unit-1-part-1";
import { observabilityUnit1Part2Lessons } from "@/data/courses/observability/unit-1-part-2";

export const observabilityUnit1Lessons: CourseLesson[] = [
  ...observabilityUnit1Part1Lessons,
  ...observabilityUnit1Part2Lessons,
];
