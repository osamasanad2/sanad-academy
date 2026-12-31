import type { CourseLesson } from "@/data/course-types";
import { redTeamUnit3Part1Lessons } from "@/data/courses/red-team/unit-3-part-1";
import { redTeamUnit3Part2Lessons } from "@/data/courses/red-team/unit-3-part-2";
import { redTeamUnit3Part3Lessons } from "@/data/courses/red-team/unit-3-part-3";

export const redTeamUnit3Lessons: CourseLesson[] = [
  ...redTeamUnit3Part1Lessons,
  ...redTeamUnit3Part2Lessons,
  ...redTeamUnit3Part3Lessons,
];
