import type { CourseLesson } from "@/data/course-types";
import { generativeAiUnit1Part1Lessons } from "@/data/courses/generative-ai/unit-1-part-1";
import { generativeAiUnit1Part2Lessons } from "@/data/courses/generative-ai/unit-1-part-2";

export const generativeAiUnit1Lessons: CourseLesson[] = [
  ...generativeAiUnit1Part1Lessons,
  ...generativeAiUnit1Part2Lessons,
];
