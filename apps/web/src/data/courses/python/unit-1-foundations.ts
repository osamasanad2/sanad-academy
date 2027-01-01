import type { CourseLesson } from "@/data/course-types";
import { pythonBeginnerStartLessons } from "@/data/courses/python/unit-1-beginner-start";
import { pythonUnit1Part1 } from "@/data/courses/python/unit-1-part-1";
import { pythonUnit1Part2 } from "@/data/courses/python/unit-1-part-2";
import { pythonUnit1Part3 } from "@/data/courses/python/unit-1-part-3";
import {
  assembleBeginnerUnit1,
  enrichBeginnerUnit1,
} from "@/data/beginner-unit1-support";

// الدرس الأول القديم الضخم صار غوصًا عميقًا قبل مشروع الوحدة،
// وبدأت الوحدة بثلاثة دروس قصيرة أولها يحتفظ برابطه القديم.
const [pythonDeepDive, ...pythonRestPart1] = pythonUnit1Part1;

export const pythonUnit1Lessons: CourseLesson[] = enrichBeginnerUnit1(
  "python",
  assembleBeginnerUnit1(
    pythonBeginnerStartLessons,
    [...pythonRestPart1, ...pythonUnit1Part2, ...pythonUnit1Part3],
    pythonDeepDive,
    "python-unit-1-project",
  ),
);
