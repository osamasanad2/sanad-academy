import type { CourseLesson } from "@/data/course-types";
import { jsBeginnerStartLessons } from "@/data/courses/javascript/unit-1-beginner-start";
import { jsUnit1Part1 } from "@/data/courses/javascript/unit-1-part-1";
import { jsUnit1Part2 } from "@/data/courses/javascript/unit-1-part-2";
import { jsUnit1Part3 } from "@/data/courses/javascript/unit-1-part-3";
import {
  assembleBeginnerUnit1,
  enrichBeginnerUnit1,
} from "@/data/beginner-unit1-support";

// الدرس الأول القديم الضخم صار غوصًا عميقًا قبل مشروع الوحدة،
// وبدأت الوحدة بثلاثة دروس قصيرة أولها يحتفظ برابطه القديم.
const [jsDeepDive, ...jsRestPart1] = jsUnit1Part1;

export const jsUnit1Lessons: CourseLesson[] = enrichBeginnerUnit1(
  "javascript",
  assembleBeginnerUnit1(
    jsBeginnerStartLessons,
    [...jsRestPart1, ...jsUnit1Part2, ...jsUnit1Part3],
    jsDeepDive,
    "js-unit-1-project",
  ),
);
