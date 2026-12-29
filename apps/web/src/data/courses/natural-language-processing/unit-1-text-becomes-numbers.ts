import type { CourseLesson } from "@/data/course-types";
import { nlpUnit1Part1Lessons } from "@/data/courses/natural-language-processing/unit-1-part-1";
import { nlpUnit1Part2Lessons } from "@/data/courses/natural-language-processing/unit-1-part-2";

export const nlpUnit1Lessons: CourseLesson[] = [
  ...nlpUnit1Part1Lessons,
  ...nlpUnit1Part2Lessons,
];
