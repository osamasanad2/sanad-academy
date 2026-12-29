import type { CourseLesson } from "@/data/course-types";
import { googleCloudUnit2Part1Lessons } from "@/data/courses/google-cloud/unit-2-part-1";
import { googleCloudUnit2Part2Lessons } from "@/data/courses/google-cloud/unit-2-part-2";

export const googleCloudUnit2Lessons: CourseLesson[] = [
  ...googleCloudUnit2Part1Lessons,
  ...googleCloudUnit2Part2Lessons,
];
