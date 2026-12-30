import type { CourseLesson } from "@/data/course-types";
import { blueTeamDetectionUnit1Part1Lessons } from "@/data/courses/blue-team-detection/unit-1-part-1";
import { blueTeamDetectionUnit1Part2Lessons } from "@/data/courses/blue-team-detection/unit-1-part-2";
import { blueTeamDetectionUnit1Part3Lessons } from "@/data/courses/blue-team-detection/unit-1-part-3";

export const blueTeamDetectionUnit1Lessons: CourseLesson[] = [
  ...blueTeamDetectionUnit1Part1Lessons,
  ...blueTeamDetectionUnit1Part2Lessons,
  ...blueTeamDetectionUnit1Part3Lessons,
];
