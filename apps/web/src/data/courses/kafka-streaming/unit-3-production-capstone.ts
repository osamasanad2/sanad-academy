import type { CourseLesson } from "@/data/course-types";
import { kafkaStreamingUnit3Part1Lessons } from "@/data/courses/kafka-streaming/unit-3-part-1";
import { kafkaStreamingUnit3Part2Lessons } from "@/data/courses/kafka-streaming/unit-3-part-2";
import { kafkaStreamingUnit3Part3Lessons } from "@/data/courses/kafka-streaming/unit-3-part-3";

export const kafkaStreamingUnit3Lessons: CourseLesson[] = [
  ...kafkaStreamingUnit3Part1Lessons,
  ...kafkaStreamingUnit3Part2Lessons,
  ...kafkaStreamingUnit3Part3Lessons,
];
