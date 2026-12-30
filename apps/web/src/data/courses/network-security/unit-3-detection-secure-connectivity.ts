import type { CourseLesson } from "@/data/course-types";
import { networkSecurityUnit3Part1Lessons } from "@/data/courses/network-security/unit-3-part-1";
import { networkSecurityUnit3Part2Lessons } from "@/data/courses/network-security/unit-3-part-2";

export const networkSecurityUnit3Lessons: CourseLesson[] = [
  ...networkSecurityUnit3Part1Lessons,
  ...networkSecurityUnit3Part2Lessons,
];
