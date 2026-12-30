import type { CourseLesson } from "@/data/course-types";
import { observabilityUnit3Part1Lessons } from "@/data/courses/observability/unit-3-part-1";
import { observabilityUnit3Part2Lessons } from "@/data/courses/observability/unit-3-part-2";

export const observabilityUnit3Lessons: CourseLesson[] = [
  ...observabilityUnit3Part1Lessons,
  ...observabilityUnit3Part2Lessons,
];
