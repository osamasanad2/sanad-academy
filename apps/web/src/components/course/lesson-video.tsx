type LessonVideoProps = {
  videoId: string;
  title: string;
  heading: string;
  watchLabel: string;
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
}: LessonVideoProps) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-xl font-black text-foreground">{heading}</h2>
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
    </section>
  );
}
