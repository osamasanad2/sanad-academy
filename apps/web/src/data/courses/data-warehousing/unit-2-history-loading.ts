import type { CourseLesson } from "@/data/course-types";
import { dataWarehousingUnit2Part1Lessons } from "@/data/courses/data-warehousing/unit-2-part-1";
import { dataWarehousingUnit2Part2Lessons } from "@/data/courses/data-warehousing/unit-2-part-2";
import { dataWarehousingUnit2Part3Lessons } from "@/data/courses/data-warehousing/unit-2-part-3";

export const dataWarehousingUnit2Lessons: CourseLesson[] = [
  ...dataWarehousingUnit2Part1Lessons,
  ...dataWarehousingUnit2Part2Lessons,
  ...dataWarehousingUnit2Part3Lessons,
];
