import type { HtmlLesson } from "@/data/courses/html/types";
import { htmlUnit1Lessons } from "@/data/courses/html/unit-1-foundations";
import { htmlUnit2Lessons } from "@/data/courses/html/unit-2-structure-media";
import { htmlUnit3Lessons } from "@/data/courses/html/unit-3-advanced-projects";
import { htmlUnit4Lessons } from "@/data/courses/html/unit-4-mastery-capstone";

export type { HtmlLesson };

export const htmlLessons: HtmlLesson[] = [
  ...htmlUnit1Lessons,
  ...htmlUnit2Lessons,
  ...htmlUnit3Lessons,
  ...htmlUnit4Lessons,
];
