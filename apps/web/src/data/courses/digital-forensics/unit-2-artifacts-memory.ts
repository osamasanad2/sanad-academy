import type { CourseLesson } from "@/data/course-types";
import { digitalForensicsUnit2Part1Lessons } from "@/data/courses/digital-forensics/unit-2-part-1";
import { digitalForensicsUnit2Part2Lessons } from "@/data/courses/digital-forensics/unit-2-part-2";
import { digitalForensicsUnit2Part3Lessons } from "@/data/courses/digital-forensics/unit-2-part-3";

export const digitalForensicsUnit2Lessons: CourseLesson[] = [
  ...digitalForensicsUnit2Part1Lessons,
  ...digitalForensicsUnit2Part2Lessons,
  ...digitalForensicsUnit2Part3Lessons,
];
