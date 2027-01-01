import type { HtmlLesson } from "@/data/courses/html/types";
import { htmlBeginnerStartLessons } from "@/data/courses/html/unit-1-beginner-start";
import { htmlUnit1Part1 } from "@/data/courses/html/unit-1-part-1";
import { htmlUnit1Part2 } from "@/data/courses/html/unit-1-part-2";
import {
  assembleBeginnerUnit1,
  enrichBeginnerUnit1,
} from "@/data/beginner-unit1-support";

// الدرس الأول القديم الضخم صار غوصًا عميقًا في نهاية الوحدة،
// وبدأت الوحدة بثلاثة دروس قصيرة أولها يحتفظ برابطه القديم.
const [htmlDeepDive, ...htmlRestPart1] = htmlUnit1Part1;

export const htmlUnit1Lessons: HtmlLesson[] = enrichBeginnerUnit1(
  "html",
  assembleBeginnerUnit1(
    htmlBeginnerStartLessons,
    [...htmlRestPart1, ...htmlUnit1Part2],
    htmlDeepDive,
  ),
);
