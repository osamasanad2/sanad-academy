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
  // Networking: intro + lessons 1-21 uploaded to YouTube (playlist
  // PLAKQ04N6RJEI), currently unlisted pending gradual public release.
  // "intro" renders on the course roadmap page; lesson slugs match
  // courses/networking-fundamentals unit order.
  "networking-fundamentals": {
    intro: "mXZYfDb6Y6U",
    "networking-mental-model": "3vZ3ZYMxapI",
    "osi-tcp-ip-layers": "D7sg2TRqnQk",
    "ethernet-mac-arp": "oCuwnmRtFDI",
    "ipv4-addressing": "0sJxoh3QUck",
    "subnetting-cidr": "HHv9LtqoSZI",
    "vlsm-address-planning": "q3Zm8kypil4",
    "unit-1-lan-design-project": "OhvmeFy2Bz0",
    "tcp-udp-ports-sockets": "x3ORXpDBZWU",
    "dns-deep-dive": "B9wFqMDPSv0",
    "dhcp-address-assignment": "hnc5idofK44",
    "http-https-tls": "s4y0z1G1Gkk",
    "routing-switching-vlans": "bPWxyPunL_k",
    "nat-pat-port-forwarding": "FG5zvZKE9gw",
    "unit-2-services-lab-project": "jOBfGcfINtw",
    "wifi-wireless-networks": "IO3LMySv_yU",
    "vpn-remote-access": "12iv-EtFcXY",
    "ipv6-fundamentals": "rJudW4z9zDQ",
    "network-diagnostics-tools": "z4kh3DfYoNM",
    "wireshark-packet-analysis": "fGDji9fSveU",
    "cloud-networking-vpc": "q4_HR1AJwwY",
    "capstone-network-lab": "J9g0dVJvGWo",
  },
};

export function getLessonVideoId(
  courseSlug: string,
  lessonSlug: string,
): string | undefined {
  return lessonVideos[courseSlug]?.[lessonSlug];
}
