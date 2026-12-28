import { linearAlgebraUnit1Part1Lessons } from "@/data/courses/linear-algebra/unit-1-part-1";
import { linearAlgebraUnit1Part2Lessons } from "@/data/courses/linear-algebra/unit-1-part-2";
import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit1Lessons: CourseLesson[] = [
  ...linearAlgebraUnit1Part1Lessons,
  ...linearAlgebraUnit1Part2Lessons,
];
