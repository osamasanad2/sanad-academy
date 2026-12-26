import type { CourseLesson } from "@/data/course-types";
import { djangoUnit3Part1Lessons } from "@/data/courses/django/unit-3-part-1";
import { djangoUnit3Part2Lessons } from "@/data/courses/django/unit-3-part-2";

export const djangoUnit3Lessons: CourseLesson[] = [
  ...djangoUnit3Part1Lessons,
  ...djangoUnit3Part2Lessons,
];
