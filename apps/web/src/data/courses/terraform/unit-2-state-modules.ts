import type { CourseLesson } from "@/data/course-types";
import { terraformUnit2Part1Lessons } from "@/data/courses/terraform/unit-2-part-1";
import { terraformUnit2Part2Lessons } from "@/data/courses/terraform/unit-2-part-2";

export const terraformUnit2Lessons: CourseLesson[] = [
  ...terraformUnit2Part1Lessons,
  ...terraformUnit2Part2Lessons,
];
