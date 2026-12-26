import type { CourseLesson } from "@/data/course-types";
import { reactNativeUnit2Part1Lessons } from "@/data/courses/react-native/unit-2-part-1";
import { reactNativeUnit2Part2Lessons } from "@/data/courses/react-native/unit-2-part-2";

export const reactNativeUnit2Lessons: CourseLesson[] = [
  ...reactNativeUnit2Part1Lessons,
  ...reactNativeUnit2Part2Lessons,
];
