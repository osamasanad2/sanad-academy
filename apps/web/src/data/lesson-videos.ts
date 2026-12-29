// YouTube video IDs for lesson explainer videos, keyed by
// course slug -> lesson slug -> YouTube video ID.
// Adding a video is one line: add the lesson slug and its ID under its course.
// Videos are produced per lesson and uploaded to the Sanad Academy channel
// (https://www.youtube.com/@SanadAcademyCode); embedding uses
// youtube-nocookie so no tracking cookies are set before playback.
export const lessonVideos: Record<string, Record<string, string>> = {
  // Mini courses: add each YouTube ID here when its video is uploaded
  // (keys are the lesson slugs in mini-courses.ts, "intro" first).
  "mini-vibe-coding": {},
  "mini-antigravity": {},
  "mini-ai-website": {},
  "mini-ai-income": {},
  // Claude Code: intro is public on YouTube (playlist PLaO2grzucNZk).
  // Lessons 1-4 long videos are rendered locally but not yet uploaded to
  // YouTube (only Shorts are public); add their IDs here once uploaded.
  // After the 16-lesson expansion (PR #161) merges, re-check lesson slugs.
  "mini-claude-code": {
    intro: "RZqWrkoWzd0",
  },
  "mini-automation": {},
  "mini-ai-design": {},
  html: {
    "basic-html-syntax": "2fNawCDNUQQ",
    "document-metadata": "Cq4PFMfXxYw",
    "headings-paragraphs": "kGodNT9k3Fc",
    "emphasis-importance": "veqNKrVVJQc",
    lists: "XZnBeFd5gRM",
    links: "FmCuEUP9Z9M",
    images: "u9OXYZkhWvo",
    tables: "w5MW4Tyag5k",
    "forms-buttons": "lRFvxBELQBM",
    "document-semantics": "3VyikVqCAXY",
  },
};

export function getLessonVideoId(
  courseSlug: string,
  lessonSlug: string,
): string | undefined {
  return lessonVideos[courseSlug]?.[lessonSlug];
}
