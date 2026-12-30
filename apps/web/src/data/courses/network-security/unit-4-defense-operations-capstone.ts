import type { CourseLesson } from "@/data/course-types";
import { networkSecurityUnit4Part1Lessons } from "@/data/courses/network-security/unit-4-part-1";
import { networkSecurityUnit4Part2Lessons } from "@/data/courses/network-security/unit-4-part-2";

export const networkSecurityUnit4Lessons: CourseLesson[] = [
  ...networkSecurityUnit4Part1Lessons,
  ...networkSecurityUnit4Part2Lessons,
];
