import type { LessonQuizQuestion } from "@/data/course-types";

/**
 * Deterministic display order for quiz options.
 *
 * Course data historically placed correct answers in predictable positions
 * (rotating 0,1,2,3 or heavily biased to one slot), so learners could guess
 * the pattern instead of answering. Shuffling at render time — seeded by the
 * question text itself, so server and client agree and the order is stable
 * across visits — removes the pattern for every course at once without
 * rewriting thousands of option arrays. Grading still uses the original
 * option index, so callers map display position -> original index.
 *
 * Options that only make sense in a fixed place ("all of the above" and
 * friends) stay pinned at the end.
 */
const PINNED_LAST =
  /^(كل ما سبق|جميع ما سبق|لا شيء مما سبق|كل الإجابات|all of the above|none of the above)/i;

function hashSeed(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function shuffledOptionOrder(
  question: LessonQuizQuestion,
  salt: number,
): number[] {
  const count = question.optionsAr.length;
  const indices = Array.from({ length: count }, (_, index) => index);
  const pinned = indices.filter((index) =>
    PINNED_LAST.test(question.optionsAr[index]?.trim() ?? ""),
  );
  const movable = indices.filter((index) => !pinned.includes(index));

  let state =
    hashSeed(`${question.questionEn}|${question.questionAr}|${salt}`) || 1;
  const next = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  for (let i = movable.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [movable[i], movable[j]] = [movable[j], movable[i]];
  }
  return [...movable, ...pinned];
}
