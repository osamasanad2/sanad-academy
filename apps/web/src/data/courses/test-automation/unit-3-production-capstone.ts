import type { CourseLesson } from "@/data/course-types";
import { testAutomationUnit3Part1Lessons } from "@/data/courses/test-automation/unit-3-part-1";
import { testAutomationUnit3Part2Lessons } from "@/data/courses/test-automation/unit-3-part-2";

export const testAutomationUnit3Lessons: CourseLesson[] = [
  ...testAutomationUnit3Part1Lessons,
  ...testAutomationUnit3Part2Lessons,
];
