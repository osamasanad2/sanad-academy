import type { CourseLesson } from "@/data/course-types";
import { gitBeginnerStartLessons } from "@/data/courses/git-github/unit-1-beginner-start";
import { gitGithubUnit1Part1Lessons } from "@/data/courses/git-github/unit-1-part-1";
import { gitGithubUnit1Part2Lessons } from "@/data/courses/git-github/unit-1-part-2";
import {
  assembleBeginnerUnit1,
  enrichBeginnerUnit1,
} from "@/data/beginner-unit1-support";

// الدرس الأول القديم الضخم صار غوصًا عميقًا قبل مشروع الوحدة،
// وبدأت الوحدة بثلاثة دروس قصيرة أولها يحتفظ برابطه القديم.
const [gitDeepDive, ...gitRestPart1] = gitGithubUnit1Part1Lessons;

export const gitGithubUnit1Lessons: CourseLesson[] = enrichBeginnerUnit1(
  "git-github",
  assembleBeginnerUnit1(
    gitBeginnerStartLessons,
    [...gitRestPart1, ...gitGithubUnit1Part2Lessons],
    gitDeepDive,
    "git-unit-1-project",
  ),
);
