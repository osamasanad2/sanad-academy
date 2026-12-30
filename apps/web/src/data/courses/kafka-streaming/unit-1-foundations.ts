import type { CourseLesson } from "@/data/course-types";
import { kafkaStreamingUnit1Part1Lessons } from "@/data/courses/kafka-streaming/unit-1-part-1";
import { kafkaStreamingUnit1Part2Lessons } from "@/data/courses/kafka-streaming/unit-1-part-2";
import { kafkaStreamingUnit1Part3Lessons } from "@/data/courses/kafka-streaming/unit-1-part-3";

export const kafkaStreamingUnit1Lessons: CourseLesson[] = [
  ...kafkaStreamingUnit1Part1Lessons,
  ...kafkaStreamingUnit1Part2Lessons,
  ...kafkaStreamingUnit1Part3Lessons,
];
