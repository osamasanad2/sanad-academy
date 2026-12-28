import type { CourseLesson } from "@/data/course-types";
import { mongodbUnit1Part1Lessons } from "@/data/courses/mongodb/unit-1-part-1";
import { mongodbUnit1Part2Lessons } from "@/data/courses/mongodb/unit-1-part-2";

export const mongodbUnit1Lessons: CourseLesson[] = [
  ...mongodbUnit1Part1Lessons,
  ...mongodbUnit1Part2Lessons,
];
