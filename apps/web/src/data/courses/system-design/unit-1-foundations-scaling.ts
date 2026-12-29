import type { CourseLesson } from "@/data/course-types";
import { systemDesignUnit1Part1Lessons } from "@/data/courses/system-design/unit-1-part-1";
import { systemDesignUnit1Part2Lessons } from "@/data/courses/system-design/unit-1-part-2";

export const systemDesignUnit1Lessons: CourseLesson[] = [
  ...systemDesignUnit1Part1Lessons,
  ...systemDesignUnit1Part2Lessons,
];
