import type { CourseLesson } from "@/data/course-types";
import { reactNativeUnit1Part1Lessons } from "@/data/courses/react-native/unit-1-part-1";
import { reactNativeUnit1Part2Lessons } from "@/data/courses/react-native/unit-1-part-2";

export const reactNativeUnit1Lessons: CourseLesson[] = [
  ...reactNativeUnit1Part1Lessons,
  ...reactNativeUnit1Part2Lessons,
];
