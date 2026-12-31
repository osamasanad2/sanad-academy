import type { CourseLesson } from "@/data/course-types";
import { blueTeamDetectionUnit3Part1Lessons } from "@/data/courses/blue-team-detection/unit-3-part-1";
import { blueTeamDetectionUnit3Part2Lessons } from "@/data/courses/blue-team-detection/unit-3-part-2";
import { blueTeamDetectionUnit3Part3Lessons } from "@/data/courses/blue-team-detection/unit-3-part-3";

export const blueTeamDetectionUnit3Lessons: CourseLesson[] = [
  ...blueTeamDetectionUnit3Part1Lessons,
  ...blueTeamDetectionUnit3Part2Lessons,
  ...blueTeamDetectionUnit3Part3Lessons,
];
