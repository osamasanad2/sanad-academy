import type { CourseLesson } from "@/data/course-types";
import { sqlBeginnerStartLessons } from "@/data/courses/sql/unit-1-beginner-start";
import { sqlUnit1Part1Lessons } from "@/data/courses/sql/unit-1-part-1";
import { sqlUnit1Part2Lessons } from "@/data/courses/sql/unit-1-part-2";
import {
  assembleBeginnerUnit1,
  enrichBeginnerUnit1,
} from "@/data/beginner-unit1-support";

// الدرس الأول القديم الضخم صار غوصًا عميقًا في نهاية الوحدة،
// وبدأت الوحدة بثلاثة دروس قصيرة أولها يحتفظ برابطه القديم.
const [sqlDeepDive, ...sqlRestPart1] = sqlUnit1Part1Lessons;

export const sqlUnit1Lessons: CourseLesson[] = enrichBeginnerUnit1(
  "sql",
  assembleBeginnerUnit1(
    sqlBeginnerStartLessons,
    [...sqlRestPart1, ...sqlUnit1Part2Lessons],
    sqlDeepDive,
  ),
);
