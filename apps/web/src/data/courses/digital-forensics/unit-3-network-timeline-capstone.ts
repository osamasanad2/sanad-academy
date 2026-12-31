import type { CourseLesson } from "@/data/course-types";
import { digitalForensicsUnit3Part1Lessons } from "@/data/courses/digital-forensics/unit-3-part-1";
import { digitalForensicsUnit3Part2Lessons } from "@/data/courses/digital-forensics/unit-3-part-2";
import { digitalForensicsUnit3Part3Lessons } from "@/data/courses/digital-forensics/unit-3-part-3";

export const digitalForensicsUnit3Lessons: CourseLesson[] = [
  ...digitalForensicsUnit3Part1Lessons,
  ...digitalForensicsUnit3Part2Lessons,
  ...digitalForensicsUnit3Part3Lessons,
];
