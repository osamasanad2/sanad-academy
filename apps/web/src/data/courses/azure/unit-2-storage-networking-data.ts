import type { CourseLesson } from "@/data/course-types";
import { azureUnit2Part1Lessons } from "@/data/courses/azure/unit-2-part-1";
import { azureUnit2Part2Lessons } from "@/data/courses/azure/unit-2-part-2";

export const azureUnit2Lessons: CourseLesson[] = [
  ...azureUnit2Part1Lessons,
  ...azureUnit2Part2Lessons,
];
