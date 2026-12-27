import type { CourseLesson } from "@/data/course-types";
import { cybersecurityUnit1Part1Lessons } from "@/data/courses/cybersecurity-foundations/unit-1-part-1";
import { cybersecurityUnit1Part2Lessons } from "@/data/courses/cybersecurity-foundations/unit-1-part-2";

export const cybersecurityUnit1Lessons: CourseLesson[] = [
  ...cybersecurityUnit1Part1Lessons,
  ...cybersecurityUnit1Part2Lessons,
];
