import type { CourseLesson } from "@/data/course-types";
import { awsUnit2Part1Lessons } from "@/data/courses/aws/unit-2-part-1";
import { awsUnit2Part2Lessons } from "@/data/courses/aws/unit-2-part-2";

export const awsUnit2Lessons: CourseLesson[] = [
  ...awsUnit2Part1Lessons,
  ...awsUnit2Part2Lessons,
];
