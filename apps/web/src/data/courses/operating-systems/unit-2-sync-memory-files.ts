import type { CourseLesson } from "@/data/course-types";
import { operatingSystemsUnit2Part1Lessons } from "@/data/courses/operating-systems/unit-2-part-1";
import { operatingSystemsUnit2Part2Lessons } from "@/data/courses/operating-systems/unit-2-part-2";

export const operatingSystemsUnit2Lessons: CourseLesson[] = [
  ...operatingSystemsUnit2Part1Lessons,
  ...operatingSystemsUnit2Part2Lessons,
];
