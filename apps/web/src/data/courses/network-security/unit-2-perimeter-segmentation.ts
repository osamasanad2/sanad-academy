import type { CourseLesson } from "@/data/course-types";
import { networkSecurityUnit2Part1Lessons } from "@/data/courses/network-security/unit-2-part-1";
import { networkSecurityUnit2Part2Lessons } from "@/data/courses/network-security/unit-2-part-2";

export const networkSecurityUnit2Lessons: CourseLesson[] = [
  ...networkSecurityUnit2Part1Lessons,
  ...networkSecurityUnit2Part2Lessons,
];
