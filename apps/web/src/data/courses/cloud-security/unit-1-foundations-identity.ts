import type { CourseLesson } from "@/data/course-types";
import { cloudSecurityUnit1Part1Lessons } from "@/data/courses/cloud-security/unit-1-part-1";
import { cloudSecurityUnit1Part2Lessons } from "@/data/courses/cloud-security/unit-1-part-2";

export const cloudSecurityUnit1Lessons: CourseLesson[] = [
  ...cloudSecurityUnit1Part1Lessons,
  ...cloudSecurityUnit1Part2Lessons,
];
