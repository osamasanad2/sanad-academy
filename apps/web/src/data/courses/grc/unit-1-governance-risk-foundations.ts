import type { CourseLesson } from "@/data/course-types";
import { grcUnit1LessonsPart1 } from "@/data/courses/grc/unit-1-part-1";
import { grcUnit1LessonsPart2 } from "@/data/courses/grc/unit-1-part-2";
import { grcUnit1LessonsPart3 } from "@/data/courses/grc/unit-1-part-3";

export const grcUnit1Lessons: CourseLesson[] = [
  ...grcUnit1LessonsPart1,
  ...grcUnit1LessonsPart2,
  ...grcUnit1LessonsPart3,
];
