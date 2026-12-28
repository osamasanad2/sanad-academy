import type { CourseLesson } from "@/data/course-types";
import { testAutomationUnit1Part1Lessons } from "@/data/courses/test-automation/unit-1-part-1";
import { testAutomationUnit1Part2Lessons } from "@/data/courses/test-automation/unit-1-part-2";

export const testAutomationUnit1Lessons: CourseLesson[] = [
  ...testAutomationUnit1Part1Lessons,
  ...testAutomationUnit1Part2Lessons,
];
