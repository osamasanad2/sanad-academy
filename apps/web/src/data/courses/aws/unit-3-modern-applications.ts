import type { CourseLesson } from "@/data/course-types";
import { awsUnit3Part1Lessons } from "@/data/courses/aws/unit-3-part-1";
import { awsUnit3Part2Lessons } from "@/data/courses/aws/unit-3-part-2";

export const awsUnit3Lessons: CourseLesson[] = [
  ...awsUnit3Part1Lessons,
  ...awsUnit3Part2Lessons,
];
