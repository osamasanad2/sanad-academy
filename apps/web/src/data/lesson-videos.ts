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
  "mini-claude-code": {},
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
