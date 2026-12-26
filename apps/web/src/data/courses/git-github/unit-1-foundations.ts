import type { CourseLesson } from "@/data/course-types";
import { gitGithubUnit1Part1Lessons } from "@/data/courses/git-github/unit-1-part-1";
import { gitGithubUnit1Part2Lessons } from "@/data/courses/git-github/unit-1-part-2";

export const gitGithubUnit1Lessons: CourseLesson[] = [
  ...gitGithubUnit1Part1Lessons,
  ...gitGithubUnit1Part2Lessons,
];
