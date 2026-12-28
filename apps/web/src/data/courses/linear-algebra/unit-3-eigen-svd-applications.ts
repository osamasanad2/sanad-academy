import { linearAlgebraUnit3Part1Lessons } from "@/data/courses/linear-algebra/unit-3-part-1";
import { linearAlgebraUnit3Part2Lessons } from "@/data/courses/linear-algebra/unit-3-part-2";
import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit3Lessons: CourseLesson[] = [
  ...linearAlgebraUnit3Part1Lessons,
  ...linearAlgebraUnit3Part2Lessons,
];
