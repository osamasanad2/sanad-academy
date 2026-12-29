import type { CourseLesson } from "@/data/course-types";
import { terraformUnit3Part1Lessons } from "@/data/courses/terraform/unit-3-part-1";
import { terraformUnit3Part2Lessons } from "@/data/courses/terraform/unit-3-part-2";

export const terraformUnit3Lessons: CourseLesson[] = [
  ...terraformUnit3Part1Lessons,
  ...terraformUnit3Part2Lessons,
];
