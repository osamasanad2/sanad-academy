import type { CourseLesson } from "@/data/course-types";
import { vueUnit3Part1Lessons } from "@/data/courses/vue/unit-3-part-1";
import { vueUnit3Part2Lessons } from "@/data/courses/vue/unit-3-part-2";

export const vueUnit3Lessons: CourseLesson[] = [
  ...vueUnit3Part1Lessons,
  ...vueUnit3Part2Lessons,
];
