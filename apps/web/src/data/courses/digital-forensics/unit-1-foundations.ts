import type { CourseLesson } from "@/data/course-types";
import { digitalForensicsUnit1Part1Lessons } from "@/data/courses/digital-forensics/unit-1-part-1";
import { digitalForensicsUnit1Part2Lessons } from "@/data/courses/digital-forensics/unit-1-part-2";
import { digitalForensicsUnit1Part3Lessons } from "@/data/courses/digital-forensics/unit-1-part-3";

export const digitalForensicsUnit1Lessons: CourseLesson[] = [
  ...digitalForensicsUnit1Part1Lessons,
  ...digitalForensicsUnit1Part2Lessons,
  ...digitalForensicsUnit1Part3Lessons,
];
