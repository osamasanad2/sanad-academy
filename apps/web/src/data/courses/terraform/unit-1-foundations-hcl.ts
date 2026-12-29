import type { CourseLesson } from "@/data/course-types";
import { terraformUnit1Part1Lessons } from "@/data/courses/terraform/unit-1-part-1";
import { terraformUnit1Part2Lessons } from "@/data/courses/terraform/unit-1-part-2";

export const terraformUnit1Lessons: CourseLesson[] = [
  ...terraformUnit1Part1Lessons,
  ...terraformUnit1Part2Lessons,
];
