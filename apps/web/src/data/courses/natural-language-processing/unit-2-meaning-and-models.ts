import type { CourseLesson } from "@/data/course-types";
import { nlpUnit2Part1Lessons } from "@/data/courses/natural-language-processing/unit-2-part-1";
import { nlpUnit2Part2Lessons } from "@/data/courses/natural-language-processing/unit-2-part-2";

export const nlpUnit2Lessons: CourseLesson[] = [
  ...nlpUnit2Part1Lessons,
  ...nlpUnit2Part2Lessons,
];
