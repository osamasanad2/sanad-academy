import type { CourseLesson } from "@/data/course-types";
import { operatingSystemsUnit1Part1Lessons } from "@/data/courses/operating-systems/unit-1-part-1";
import { operatingSystemsUnit1Part2Lessons } from "@/data/courses/operating-systems/unit-1-part-2";

export const operatingSystemsUnit1Lessons: CourseLesson[] = [
  ...operatingSystemsUnit1Part1Lessons,
  ...operatingSystemsUnit1Part2Lessons,
];
