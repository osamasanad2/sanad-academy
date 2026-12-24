import type { CourseLesson } from "@/data/course-types";
import { vueUnit2Part1Lessons } from "@/data/courses/vue/unit-2-part-1";
import { vueUnit2Part2Lessons } from "@/data/courses/vue/unit-2-part-2";

export const vueUnit2Lessons: CourseLesson[] = [
  ...vueUnit2Part1Lessons,
  ...vueUnit2Part2Lessons,
];
