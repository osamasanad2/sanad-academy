import type { CourseLesson } from "@/data/course-types";
import { systemDesignUnit2Part1Lessons } from "@/data/courses/system-design/unit-2-part-1";
import { systemDesignUnit2Part2Lessons } from "@/data/courses/system-design/unit-2-part-2";

export const systemDesignUnit2Lessons: CourseLesson[] = [
  ...systemDesignUnit2Part1Lessons,
  ...systemDesignUnit2Part2Lessons,
];
