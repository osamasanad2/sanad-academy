import type { CourseLesson } from "@/data/course-types";
import { mongodbUnit3Part1Lessons } from "@/data/courses/mongodb/unit-3-part-1";
import { mongodbUnit3Part2Lessons } from "@/data/courses/mongodb/unit-3-part-2";

export const mongodbUnit3Lessons: CourseLesson[] = [
  ...mongodbUnit3Part1Lessons,
  ...mongodbUnit3Part2Lessons,
];
