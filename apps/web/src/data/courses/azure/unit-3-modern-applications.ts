import type { CourseLesson } from "@/data/course-types";
import { azureUnit3Part1Lessons } from "@/data/courses/azure/unit-3-part-1";
import { azureUnit3Part2Lessons } from "@/data/courses/azure/unit-3-part-2";

export const azureUnit3Lessons: CourseLesson[] = [
  ...azureUnit3Part1Lessons,
  ...azureUnit3Part2Lessons,
];
