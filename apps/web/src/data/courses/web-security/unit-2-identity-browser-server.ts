import type { CourseLesson } from "@/data/course-types";
import { webSecurityUnit2Part1Lessons } from "@/data/courses/web-security/unit-2-part-1";
import { webSecurityUnit2Part2Lessons } from "@/data/courses/web-security/unit-2-part-2";

export const webSecurityUnit2Lessons: CourseLesson[] = [
  ...webSecurityUnit2Part1Lessons,
  ...webSecurityUnit2Part2Lessons,
];
