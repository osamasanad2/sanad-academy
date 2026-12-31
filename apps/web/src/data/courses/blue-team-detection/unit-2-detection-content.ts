import type { CourseLesson } from "@/data/course-types";
import { blueTeamDetectionUnit2Part1Lessons } from "@/data/courses/blue-team-detection/unit-2-part-1";
import { blueTeamDetectionUnit2Part2Lessons } from "@/data/courses/blue-team-detection/unit-2-part-2";
import { blueTeamDetectionUnit2Part3Lessons } from "@/data/courses/blue-team-detection/unit-2-part-3";

export const blueTeamDetectionUnit2Lessons: CourseLesson[] = [
  ...blueTeamDetectionUnit2Part1Lessons,
  ...blueTeamDetectionUnit2Part2Lessons,
  ...blueTeamDetectionUnit2Part3Lessons,
];
