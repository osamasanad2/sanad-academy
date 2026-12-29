import type { CourseLesson } from "@/data/course-types";
import { iosUnit1Part1Lessons } from "@/data/courses/ios-swift/unit-1-swift-swiftui-foundations-part-1";
import { iosUnit1Part2Lessons } from "@/data/courses/ios-swift/unit-1-swift-swiftui-foundations-part-2";

export const iosUnit1Lessons: CourseLesson[] = [
  ...iosUnit1Part1Lessons,
  ...iosUnit1Part2Lessons,
];
