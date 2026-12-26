import type { CourseLesson } from "@/data/course-types";
import { djangoUnit1Part1Lessons } from "@/data/courses/django/unit-1-part-1";
import { djangoUnit1Part2Lessons } from "@/data/courses/django/unit-1-part-2";

export const djangoUnit1Lessons: CourseLesson[] = [
  ...djangoUnit1Part1Lessons,
  ...djangoUnit1Part2Lessons,
];
