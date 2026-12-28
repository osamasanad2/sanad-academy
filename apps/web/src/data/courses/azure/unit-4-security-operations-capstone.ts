import type { CourseLesson } from "@/data/course-types";
import { azureUnit4Part1Lessons } from "@/data/courses/azure/unit-4-part-1";
import { azureUnit4Part2Lessons } from "@/data/courses/azure/unit-4-part-2";

export const azureUnit4Lessons: CourseLesson[] = [
  ...azureUnit4Part1Lessons,
  ...azureUnit4Part2Lessons,
];
