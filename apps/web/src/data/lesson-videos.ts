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
    "basic-html-syntax": "ea5APH-mC90",
    "document-metadata": "aKjsqlS6QQc",
    "headings-paragraphs": "4icwzBCNLmI",
    "emphasis-importance": "-kMI35GGa5Q",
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
  // Cybersecurity Foundations: intro + lessons 1-18 uploaded to YouTube
  // (playlist PLeiHsn1KHfC4), currently unlisted pending gradual public
  // release. "intro" renders on the course roadmap page; lesson slugs match
  // courses/cybersecurity-foundations unit order.
  "cybersecurity-foundations": {
    intro: "TLSAepH96SY",
    "cia-triad-security-mindset": "s_GePEdzTEs",
    "threat-actors-attack-surface": "MkbIYkNzaXU",
    "malware-ransomware-defense": "2g30j5b0NZk",
    "identity-passwords-mfa-passkeys": "rpMbRlIteU0",
    "applied-cryptography-essentials": "a10NyXuJow0",
    "phishing-social-engineering": "bwzYOKGmulQ",
    "network-security-essentials": "kO13PIao_JI",
    "endpoint-os-hardening": "ISZrTzwmvI8",
    "web-app-security-basics": "iaLVkt4U_Ac",
    "vulnerability-management-patching": "U12T0L-S1PE",
    "data-protection-backup-privacy": "wf_wf_URaF8",
    "logging-monitoring-detection": "ZCBeuzUtVmQ",
    "incident-response-playbooks": "eNkXrp2ieJU",
    "governance-risk-compliance": "mWKDb_xuWkc",
    "safe-security-lab-ethics": "vEvpCyM45GA",
    "security-assessment-audit": "I4NrWXO78YE",
    "cybersecurity-capstone-secure-org": "-UJDOtUzYTM",
    "cybersecurity-career-roadmap": "FKbXiBpCQrc",
  },
};

// Scheduled YouTube release times (Africa/Cairo, UTC+02:00). Before the
// release time the platform shows a scheduled card instead of the player
// (a scheduled YouTube video is private until its release); from the
// release time the player appears automatically. Courses/lessons without
// an entry are already public or unlisted and show the player immediately.
// Extended HTML lessons 1-4 release daily 12:00 Cairo
// 2027-01-01..2027-01-04. Networking and Cybersecurity videos are
// unlisted (not scheduled), so they have no release gate and the
// player shows immediately.
export const lessonVideoReleaseAt: Record<string, Record<string, string>> = {
  html: {
    "basic-html-syntax": "2027-01-01T12:00:00+02:00",
    "document-metadata": "2027-01-02T12:00:00+02:00",
    "headings-paragraphs": "2027-01-03T12:00:00+02:00",
    "emphasis-importance": "2027-01-04T12:00:00+02:00",
  },
};

export const courseVideoPlaylists: Record<string, string> = {
  "networking-fundamentals":
    "https://www.youtube.com/playlist?list=PLAKQ04N6RJEI",
  "cybersecurity-foundations":
    "https://www.youtube.com/playlist?list=PLeiHsn1KHfC4",
};

export function getLessonVideoReleaseAt(
  courseSlug: string,
  lessonSlug: string,
): string | undefined {
  return lessonVideoReleaseAt[courseSlug]?.[lessonSlug];
}

export function getCourseVideoPlaylistUrl(
  courseSlug: string,
): string | undefined {
  return courseVideoPlaylists[courseSlug];
}

export function getLessonVideoId(
  courseSlug: string,
  lessonSlug: string,
): string | undefined {
  return lessonVideos[courseSlug]?.[lessonSlug];
}
