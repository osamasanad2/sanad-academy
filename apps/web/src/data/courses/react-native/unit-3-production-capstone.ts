import type { CourseLesson } from "@/data/course-types";
import { reactNativeUnit3Part1Lessons } from "@/data/courses/react-native/unit-3-part-1";
import { reactNativeUnit3Part2Lessons } from "@/data/courses/react-native/unit-3-part-2";

export const reactNativeUnit3Lessons: CourseLesson[] = [
  ...reactNativeUnit3Part1Lessons,
  ...reactNativeUnit3Part2Lessons,
];
