import type { CourseLesson } from "@/data/course-types";
import { nlpUnit3Part1Lessons } from "@/data/courses/natural-language-processing/unit-3-part-1";
import { nlpUnit3Part2Lessons } from "@/data/courses/natural-language-processing/unit-3-part-2";

export const nlpUnit3Lessons: CourseLesson[] = [
  ...nlpUnit3Part1Lessons,
  ...nlpUnit3Part2Lessons,
];
