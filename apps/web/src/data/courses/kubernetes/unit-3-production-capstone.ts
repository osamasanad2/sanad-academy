import type { CourseLesson } from "@/data/course-types";
import { kubernetesUnit3Part1Lessons } from "@/data/courses/kubernetes/unit-3-part-1";
import { kubernetesUnit3Part2Lessons } from "@/data/courses/kubernetes/unit-3-part-2";

export const kubernetesUnit3Lessons: CourseLesson[] = [
  ...kubernetesUnit3Part1Lessons,
  ...kubernetesUnit3Part2Lessons,
];
