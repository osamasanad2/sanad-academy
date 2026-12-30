import type { CourseLesson } from "@/data/course-types";
import { dataWarehousingUnit1Part1Lessons } from "@/data/courses/data-warehousing/unit-1-part-1";
import { dataWarehousingUnit1Part2Lessons } from "@/data/courses/data-warehousing/unit-1-part-2";
import { dataWarehousingUnit1Part3Lessons } from "@/data/courses/data-warehousing/unit-1-part-3";

export const dataWarehousingUnit1Lessons: CourseLesson[] = [
  ...dataWarehousingUnit1Part1Lessons,
  ...dataWarehousingUnit1Part2Lessons,
  ...dataWarehousingUnit1Part3Lessons,
];
