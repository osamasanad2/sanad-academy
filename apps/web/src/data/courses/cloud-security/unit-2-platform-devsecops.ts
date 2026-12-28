import type { CourseLesson } from "@/data/course-types";
import { cloudSecurityUnit2Part1Lessons } from "@/data/courses/cloud-security/unit-2-part-1";
import { cloudSecurityUnit2Part2Lessons } from "@/data/courses/cloud-security/unit-2-part-2";

export const cloudSecurityUnit2Lessons: CourseLesson[] = [
  ...cloudSecurityUnit2Part1Lessons,
  ...cloudSecurityUnit2Part2Lessons,
];
