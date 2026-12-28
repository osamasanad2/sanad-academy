import type { CourseLesson } from "@/data/course-types";
import { webSecurityUnit3Part1Lessons } from "@/data/courses/web-security/unit-3-part-1";
import { webSecurityUnit3Part2Lessons } from "@/data/courses/web-security/unit-3-part-2";

export const webSecurityUnit3Lessons: CourseLesson[] = [
  ...webSecurityUnit3Part1Lessons,
  ...webSecurityUnit3Part2Lessons,
];
