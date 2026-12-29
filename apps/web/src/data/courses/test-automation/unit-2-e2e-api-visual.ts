import type { CourseLesson } from "@/data/course-types";
import { testAutomationUnit2Part1Lessons } from "@/data/courses/test-automation/unit-2-part-1";
import { testAutomationUnit2Part2Lessons } from "@/data/courses/test-automation/unit-2-part-2";

export const testAutomationUnit2Lessons: CourseLesson[] = [
  ...testAutomationUnit2Part1Lessons,
  ...testAutomationUnit2Part2Lessons,
];
