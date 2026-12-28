import type { CourseLesson } from "@/data/course-types";
import { googleCloudUnit1Part1Lessons } from "@/data/courses/google-cloud/unit-1-part-1";
import { googleCloudUnit1Part2Lessons } from "@/data/courses/google-cloud/unit-1-part-2";

export const googleCloudUnit1Lessons: CourseLesson[] = [
  ...googleCloudUnit1Part1Lessons,
  ...googleCloudUnit1Part2Lessons,
];
