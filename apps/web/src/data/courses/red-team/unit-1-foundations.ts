import type { CourseLesson } from "@/data/course-types";
import { redTeamUnit1Part1Lessons } from "@/data/courses/red-team/unit-1-part-1";
import { redTeamUnit1Part2Lessons } from "@/data/courses/red-team/unit-1-part-2";
import { redTeamUnit1Part3Lessons } from "@/data/courses/red-team/unit-1-part-3";

export const redTeamUnit1Lessons: CourseLesson[] = [
  ...redTeamUnit1Part1Lessons,
  ...redTeamUnit1Part2Lessons,
  ...redTeamUnit1Part3Lessons,
];
