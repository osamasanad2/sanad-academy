import type { CourseLesson } from "@/data/course-types";
import { awsUnit1Part1Lessons } from "@/data/courses/aws/unit-1-part-1";
import { awsUnit1Part2Lessons } from "@/data/courses/aws/unit-1-part-2";

export const awsUnit1Lessons: CourseLesson[] = [
  ...awsUnit1Part1Lessons,
  ...awsUnit1Part2Lessons,
];
