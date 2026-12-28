import type { CourseLesson } from "@/data/course-types";
import { generativeAiUnit2Part1Lessons } from "@/data/courses/generative-ai/unit-2-part-1";
import { generativeAiUnit2Part2Lessons } from "@/data/courses/generative-ai/unit-2-part-2";

export const generativeAiUnit2Lessons: CourseLesson[] = [
  ...generativeAiUnit2Part1Lessons,
  ...generativeAiUnit2Part2Lessons,
];
