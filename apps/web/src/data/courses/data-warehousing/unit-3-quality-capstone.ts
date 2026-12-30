import type { CourseLesson } from "@/data/course-types";
import { dataWarehousingUnit3Part1Lessons } from "@/data/courses/data-warehousing/unit-3-part-1";
import { dataWarehousingUnit3Part2Lessons } from "@/data/courses/data-warehousing/unit-3-part-2";
import { dataWarehousingUnit3Part3Lessons } from "@/data/courses/data-warehousing/unit-3-part-3";

export const dataWarehousingUnit3Lessons: CourseLesson[] = [
  ...dataWarehousingUnit3Part1Lessons,
  ...dataWarehousingUnit3Part2Lessons,
  ...dataWarehousingUnit3Part3Lessons,
];
