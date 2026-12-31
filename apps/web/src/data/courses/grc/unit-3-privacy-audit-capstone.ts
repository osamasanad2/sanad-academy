import type { CourseLesson } from "@/data/course-types";
import { grcUnit3LessonsPart1 } from "@/data/courses/grc/unit-3-part-1";
import { grcUnit3LessonsPart2 } from "@/data/courses/grc/unit-3-part-2";
import { grcUnit3LessonsPart3 } from "@/data/courses/grc/unit-3-part-3";

export const grcUnit3Lessons: CourseLesson[] = [
  ...grcUnit3LessonsPart1,
  ...grcUnit3LessonsPart2,
  ...grcUnit3LessonsPart3,
];
