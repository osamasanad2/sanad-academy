import type { CourseLesson } from "@/data/course-types";
import { iosUnit2Part1Lessons } from "@/data/courses/ios-swift/unit-2-data-architecture-platform-part-1";
import { iosUnit2Part2Lessons } from "@/data/courses/ios-swift/unit-2-data-architecture-platform-part-2";

export const iosUnit2Lessons: CourseLesson[] = [
  ...iosUnit2Part1Lessons,
  ...iosUnit2Part2Lessons,
];
