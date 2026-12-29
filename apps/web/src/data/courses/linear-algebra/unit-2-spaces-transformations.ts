import { linearAlgebraUnit2Part1Lessons } from "@/data/courses/linear-algebra/unit-2-part-1";
import { linearAlgebraUnit2Part2Lessons } from "@/data/courses/linear-algebra/unit-2-part-2";
import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit2Lessons: CourseLesson[] = [
  ...linearAlgebraUnit2Part1Lessons,
  ...linearAlgebraUnit2Part2Lessons,
];
