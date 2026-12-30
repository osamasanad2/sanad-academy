import type { CourseLesson } from "@/data/course-types";
import { redTeamUnit2Part1Lessons } from "@/data/courses/red-team/unit-2-part-1";
import { redTeamUnit2Part2Lessons } from "@/data/courses/red-team/unit-2-part-2";
import { redTeamUnit2Part3Lessons } from "@/data/courses/red-team/unit-2-part-3";

export const redTeamUnit2Lessons: CourseLesson[] = [
  ...redTeamUnit2Part1Lessons,
  ...redTeamUnit2Part2Lessons,
  ...redTeamUnit2Part3Lessons,
];
