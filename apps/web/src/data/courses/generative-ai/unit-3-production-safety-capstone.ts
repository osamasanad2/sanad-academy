import type { CourseLesson } from "@/data/course-types";
import { generativeAiUnit3Part1Lessons } from "@/data/courses/generative-ai/unit-3-part-1";
import { generativeAiUnit3Part2Lessons } from "@/data/courses/generative-ai/unit-3-part-2";

export const generativeAiUnit3Lessons: CourseLesson[] = [
  ...generativeAiUnit3Part1Lessons,
  ...generativeAiUnit3Part2Lessons,
];
