import type { CourseLesson } from "@/data/course-types";
import { cloudSecurityUnit3Part1Lessons } from "@/data/courses/cloud-security/unit-3-part-1";
import { cloudSecurityUnit3Part2Lessons } from "@/data/courses/cloud-security/unit-3-part-2";

export const cloudSecurityUnit3Lessons: CourseLesson[] = [
  ...cloudSecurityUnit3Part1Lessons,
  ...cloudSecurityUnit3Part2Lessons,
];
