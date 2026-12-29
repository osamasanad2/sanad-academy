import type { CourseLesson } from "@/data/course-types";
import { googleCloudUnit3Part1Lessons } from "@/data/courses/google-cloud/unit-3-part-1";
import { googleCloudUnit3Part2Lessons } from "@/data/courses/google-cloud/unit-3-part-2";

export const googleCloudUnit3Lessons: CourseLesson[] = [
  ...googleCloudUnit3Part1Lessons,
  ...googleCloudUnit3Part2Lessons,
];
