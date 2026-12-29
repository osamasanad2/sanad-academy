import type { CourseLesson } from "@/data/course-types";
import { aiUnit3Part1Lessons } from "@/data/courses/ai-fundamentals/unit-3-part-1";
import { aiUnit3Part2Lessons } from "@/data/courses/ai-fundamentals/unit-3-part-2";

export const aiUnit3Lessons: CourseLesson[] = [
  ...aiUnit3Part1Lessons,
  ...aiUnit3Part2Lessons,
];
