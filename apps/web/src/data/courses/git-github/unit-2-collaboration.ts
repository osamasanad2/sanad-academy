import type { CourseLesson } from "@/data/course-types";
import { gitGithubUnit2Part1Lessons } from "@/data/courses/git-github/unit-2-part-1";
import { gitGithubUnit2Part2Lessons } from "@/data/courses/git-github/unit-2-part-2";

export const gitGithubUnit2Lessons: CourseLesson[] = [
  ...gitGithubUnit2Part1Lessons,
  ...gitGithubUnit2Part2Lessons,
];
