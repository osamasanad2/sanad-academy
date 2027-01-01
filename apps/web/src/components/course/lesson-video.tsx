"use client";

import { useEffect, useState } from "react";

type LessonVideoProps = {
  videoId: string;
  title: string;
  heading: string;
  watchLabel: string;
  // ISO release time for a scheduled YouTube video. Before it, a scheduled
  // card replaces the player (the video is private on YouTube until then);
  // from the release time the player appears automatically.
  releaseAt?: string;
  scheduledMessage?: string;
  playlistUrl?: string;
  playlistLabel?: string;
  // Short written intro defining the course/video, shown under the heading.
  description?: string;
};

// Responsive 16:9 YouTube embed (privacy-enhanced youtube-nocookie host,
// lazy-loaded so it never blocks the lesson text). Direction-safe: the
// wrapper is dir="ltr" because the player chrome is LTR in both locales,
// while the heading above it follows the page direction.
export function LessonVideo({
  videoId,
  title,
  heading,
  watchLabel,
  releaseAt,
  scheduledMessage,
  playlistUrl,
  playlistLabel,
  description,
}: LessonVideoProps) {
  // Start unreleased when a release time exists so a private scheduled
  // video never flashes in the player; the effect flips it once due.
  const [released, setReleased] = useState(!releaseAt);

  useEffect(() => {
    if (!releaseAt) return;
    const releaseTime = new Date(releaseAt).getTime();
    const check = () => setReleased(Date.now() >= releaseTime);
    check();
    const timer = window.setInterval(check, 60_000);
    return () => window.clearInterval(timer);
  }, [releaseAt]);

  return (
    <section className="mt-8">
      <h2 className="mb-4 text-xl font-black text-foreground">{heading}</h2>
      {description ? (
        <p className="mb-4 max-w-3xl leading-8 text-foreground-subtle">
          {description}
        </p>
      ) : null}
      {released ? (
        <>
          <div
            className="relative aspect-video w-full overflow-hidden rounded-md border border-border bg-black"
            dir="ltr"
          >
            <iframe
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
              title={title}
            />
          </div>
          <a
            className="mt-3 inline-flex text-sm font-bold text-primary hover:underline"
            href={`https://www.youtube.com/watch?v=${videoId}`}
            rel="noreferrer"
            target="_blank"
          >
            {watchLabel} ↗
          </a>
          {playlistUrl && playlistLabel ? (
            <a
              className="ms-4 mt-3 inline-flex text-sm font-bold text-primary hover:underline"
              href={playlistUrl}
              rel="noreferrer"
              target="_blank"
            >
              {playlistLabel} ↗
            </a>
          ) : null}
        </>
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 rounded-md border border-border bg-surface px-6 text-center">
          <span
            aria-hidden="true"
            className="grid size-14 place-items-center rounded-full bg-primary-soft text-xl font-black text-primary"
          >
            ▶
          </span>
          <p className="max-w-xl text-lg font-bold leading-9 text-foreground">
            {scheduledMessage}
          </p>
          {playlistUrl && playlistLabel ? (
            <a
              className="inline-flex rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
              href={playlistUrl}
              rel="noreferrer"
              target="_blank"
            >
              {playlistLabel} ↗
            </a>
          ) : null}
        </div>
      )}
    </section>
  );
}
