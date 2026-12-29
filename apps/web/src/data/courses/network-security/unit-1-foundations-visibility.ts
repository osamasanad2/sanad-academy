import type { CourseLesson } from "@/data/course-types";
import { networkSecurityUnit1Part1Lessons } from "@/data/courses/network-security/unit-1-part-1";
import { networkSecurityUnit1Part2Lessons } from "@/data/courses/network-security/unit-1-part-2";

export const networkSecurityUnit1Lessons: CourseLesson[] = [
  ...networkSecurityUnit1Part1Lessons,
  ...networkSecurityUnit1Part2Lessons,
];
