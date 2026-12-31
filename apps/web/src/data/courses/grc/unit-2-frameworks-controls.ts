import type { CourseLesson } from "@/data/course-types";
import { grcUnit2LessonsPart1 } from "@/data/courses/grc/unit-2-part-1";
import { grcUnit2LessonsPart2 } from "@/data/courses/grc/unit-2-part-2";
import { grcUnit2LessonsPart3 } from "@/data/courses/grc/unit-2-part-3";

export const grcUnit2Lessons: CourseLesson[] = [
  ...grcUnit2LessonsPart1,
  ...grcUnit2LessonsPart2,
  ...grcUnit2LessonsPart3,
];
