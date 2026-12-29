import type { CourseLesson } from "@/data/course-types";
import { deepLearningUnit3Part1Lessons } from "@/data/courses/deep-learning/unit-3-part-1";
import { deepLearningUnit3Part2Lessons } from "@/data/courses/deep-learning/unit-3-part-2";

export const deepLearningUnit3Lessons: CourseLesson[] = [
  ...deepLearningUnit3Part1Lessons,
  ...deepLearningUnit3Part2Lessons,
];
