import type { CourseLesson } from "@/data/course-types";
import { kubernetesUnit1Part1Lessons } from "@/data/courses/kubernetes/unit-1-part-1";
import { kubernetesUnit1Part2Lessons } from "@/data/courses/kubernetes/unit-1-part-2";

export const kubernetesUnit1Lessons: CourseLesson[] = [
  ...kubernetesUnit1Part1Lessons,
  ...kubernetesUnit1Part2Lessons,
];
