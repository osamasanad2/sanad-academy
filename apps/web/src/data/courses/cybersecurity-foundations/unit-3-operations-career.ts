import type { CourseLesson } from "@/data/course-types";
import { cybersecurityUnit3Part1Lessons } from "@/data/courses/cybersecurity-foundations/unit-3-part-1";
import { cybersecurityUnit3Part2Lessons } from "@/data/courses/cybersecurity-foundations/unit-3-part-2";

export const cybersecurityUnit3Lessons: CourseLesson[] = [
  ...cybersecurityUnit3Part1Lessons,
  ...cybersecurityUnit3Part2Lessons,
];
