import type { CourseLesson } from "@/data/course-types";
import { iosUnit3Part1Lessons } from "@/data/courses/ios-swift/unit-3-production-release-capstone-part-1";
import { iosUnit3Part2Lessons } from "@/data/courses/ios-swift/unit-3-production-release-capstone-part-2";

export const iosUnit3Lessons: CourseLesson[] = [
  ...iosUnit3Part1Lessons,
  ...iosUnit3Part2Lessons,
];
