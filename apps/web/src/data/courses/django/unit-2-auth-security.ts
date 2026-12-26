import type { CourseLesson } from "@/data/course-types";
import { djangoUnit2Part1Lessons } from "@/data/courses/django/unit-2-part-1";
import { djangoUnit2Part2Lessons } from "@/data/courses/django/unit-2-part-2";

export const djangoUnit2Lessons: CourseLesson[] = [
  ...djangoUnit2Part1Lessons,
  ...djangoUnit2Part2Lessons,
];
