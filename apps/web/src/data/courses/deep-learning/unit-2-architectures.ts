import type { CourseLesson } from "@/data/course-types";
import { deepLearningUnit2Part1Lessons } from "@/data/courses/deep-learning/unit-2-part-1";
import { deepLearningUnit2Part2Lessons } from "@/data/courses/deep-learning/unit-2-part-2";

export const deepLearningUnit2Lessons: CourseLesson[] = [
  ...deepLearningUnit2Part1Lessons,
  ...deepLearningUnit2Part2Lessons,
];
