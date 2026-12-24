import type { CourseLesson } from "@/data/course-types";
import { vueUnit1Part1Lessons } from "@/data/courses/vue/unit-1-part-1";
import { vueUnit1Part2Lessons } from "@/data/courses/vue/unit-1-part-2";

export const vueUnit1Lessons: CourseLesson[] = [
  ...vueUnit1Part1Lessons,
  ...vueUnit1Part2Lessons,
];
