import type { CourseLesson } from "@/data/course-types";
import { systemDesignUnit3Part1Lessons } from "@/data/courses/system-design/unit-3-part-1";
import { systemDesignUnit3Part2Lessons } from "@/data/courses/system-design/unit-3-part-2";

export const systemDesignUnit3Lessons: CourseLesson[] = [
  ...systemDesignUnit3Part1Lessons,
  ...systemDesignUnit3Part2Lessons,
];
