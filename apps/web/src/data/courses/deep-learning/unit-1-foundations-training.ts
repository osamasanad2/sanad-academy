import type { CourseLesson } from "@/data/course-types";
import { deepLearningUnit1Part1Lessons } from "@/data/courses/deep-learning/unit-1-part-1";
import { deepLearningUnit1Part2Lessons } from "@/data/courses/deep-learning/unit-1-part-2";

export const deepLearningUnit1Lessons: CourseLesson[] = [
  ...deepLearningUnit1Part1Lessons,
  ...deepLearningUnit1Part2Lessons,
];
