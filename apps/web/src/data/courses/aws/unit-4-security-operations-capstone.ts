import type { CourseLesson } from "@/data/course-types";
import { awsUnit4Part1Lessons } from "@/data/courses/aws/unit-4-part-1";
import { awsUnit4Part2Lessons } from "@/data/courses/aws/unit-4-part-2";

export const awsUnit4Lessons: CourseLesson[] = [
  ...awsUnit4Part1Lessons,
  ...awsUnit4Part2Lessons,
];
