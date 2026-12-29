import type { CourseLesson } from "@/data/course-types";
import { aiUnit2Part1Lessons } from "@/data/courses/ai-fundamentals/unit-2-part-1";
import { aiUnit2Part2Lessons } from "@/data/courses/ai-fundamentals/unit-2-part-2";

export const aiUnit2Lessons: CourseLesson[] = [
  ...aiUnit2Part1Lessons,
  ...aiUnit2Part2Lessons,
];
