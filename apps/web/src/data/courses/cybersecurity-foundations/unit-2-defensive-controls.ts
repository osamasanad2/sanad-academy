import type { CourseLesson } from "@/data/course-types";
import { cybersecurityUnit2Part1Lessons } from "@/data/courses/cybersecurity-foundations/unit-2-part-1";
import { cybersecurityUnit2Part2Lessons } from "@/data/courses/cybersecurity-foundations/unit-2-part-2";

export const cybersecurityUnit2Lessons: CourseLesson[] = [
  ...cybersecurityUnit2Part1Lessons,
  ...cybersecurityUnit2Part2Lessons,
];
