import type { CourseLesson } from "@/data/course-types";
import { gitGithubUnit3Part1Lessons } from "./unit-3-part-1";
import { gitGithubUnit3Part2Lessons } from "./unit-3-part-2";

export const gitGithubUnit3Lessons: CourseLesson[] = [
  ...gitGithubUnit3Part1Lessons,
  ...gitGithubUnit3Part2Lessons,
];
