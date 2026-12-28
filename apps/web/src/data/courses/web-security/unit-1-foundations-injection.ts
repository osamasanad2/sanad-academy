import type { CourseLesson } from "@/data/course-types";
import { webSecurityUnit1Part1Lessons } from "@/data/courses/web-security/unit-1-part-1";
import { webSecurityUnit1Part2Lessons } from "@/data/courses/web-security/unit-1-part-2";

export const webSecurityUnit1Lessons: CourseLesson[] = [
  ...webSecurityUnit1Part1Lessons,
  ...webSecurityUnit1Part2Lessons,
];
