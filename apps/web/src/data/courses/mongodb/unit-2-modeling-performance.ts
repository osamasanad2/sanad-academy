import type { CourseLesson } from "@/data/course-types";
import { mongodbUnit2Part1Lessons } from "@/data/courses/mongodb/unit-2-part-1";
import { mongodbUnit2Part2Lessons } from "@/data/courses/mongodb/unit-2-part-2";

export const mongodbUnit2Lessons: CourseLesson[] = [
  ...mongodbUnit2Part1Lessons,
  ...mongodbUnit2Part2Lessons,
];
