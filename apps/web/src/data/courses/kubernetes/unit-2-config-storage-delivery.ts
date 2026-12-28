import type { CourseLesson } from "@/data/course-types";
import { kubernetesUnit2Part1Lessons } from "@/data/courses/kubernetes/unit-2-part-1";
import { kubernetesUnit2Part2Lessons } from "@/data/courses/kubernetes/unit-2-part-2";

export const kubernetesUnit2Lessons: CourseLesson[] = [
  ...kubernetesUnit2Part1Lessons,
  ...kubernetesUnit2Part2Lessons,
];
