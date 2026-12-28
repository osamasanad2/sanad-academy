import type { CourseLesson } from "@/data/course-types";
import { azureUnit1Part1Lessons } from "@/data/courses/azure/unit-1-part-1";
import { azureUnit1Part2Lessons } from "@/data/courses/azure/unit-1-part-2";

export const azureUnit1Lessons: CourseLesson[] = [
  ...azureUnit1Part1Lessons,
  ...azureUnit1Part2Lessons,
];
