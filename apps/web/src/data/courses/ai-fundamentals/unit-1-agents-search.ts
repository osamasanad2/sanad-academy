import type { CourseLesson } from "@/data/course-types";
import { aiUnit1Part1Lessons } from "@/data/courses/ai-fundamentals/unit-1-part-1";
import { aiUnit1Part2Lessons } from "@/data/courses/ai-fundamentals/unit-1-part-2";

export const aiUnit1Lessons: CourseLesson[] = [
  ...aiUnit1Part1Lessons,
  ...aiUnit1Part2Lessons,
];
