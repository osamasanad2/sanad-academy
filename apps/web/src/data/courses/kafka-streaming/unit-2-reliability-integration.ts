import type { CourseLesson } from "@/data/course-types";
import { kafkaStreamingUnit2Part1Lessons } from "@/data/courses/kafka-streaming/unit-2-part-1";
import { kafkaStreamingUnit2Part2Lessons } from "@/data/courses/kafka-streaming/unit-2-part-2";
import { kafkaStreamingUnit2Part3Lessons } from "@/data/courses/kafka-streaming/unit-2-part-3";

export const kafkaStreamingUnit2Lessons: CourseLesson[] = [
  ...kafkaStreamingUnit2Part1Lessons,
  ...kafkaStreamingUnit2Part2Lessons,
  ...kafkaStreamingUnit2Part3Lessons,
];
