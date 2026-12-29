import type { CourseLesson } from "@/data/course-types";
import { operatingSystemsUnit3Part1Lessons } from "@/data/courses/operating-systems/unit-3-part-1";
import { operatingSystemsUnit3Part2Lessons } from "@/data/courses/operating-systems/unit-3-part-2";

export const operatingSystemsUnit3Lessons: CourseLesson[] = [
  ...operatingSystemsUnit3Part1Lessons,
  ...operatingSystemsUnit3Part2Lessons,
];
