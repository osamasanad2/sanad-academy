"use client";

import { useMemo, useState } from "react";
import { RichText } from "@/components/course/rich-text";

export type GlossaryEntry = {
  term: string;
  termAr?: string;
  definitionAr: string;
  definitionEn: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
};

type GlossarySearchProps = {
  entries: GlossaryEntry[];
  locale: string;
};

// بحث فوري في مسرد الكورس كاملًا بالعربية أو الإنجليزية أو المصطلح نفسه.
export function GlossarySearch({ entries, locale }: GlossarySearchProps) {
  const ar = locale === "ar";
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return entries;
    return entries.filter((entry) =>
      [
        entry.term,
        entry.termAr ?? "",
        entry.definitionAr,
        entry.definitionEn,
        entry.lessonTitleAr,
        entry.lessonTitleEn,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [entries, query]);

  return (
    <div className="mt-6">
      <label
        className="block text-sm font-bold text-foreground"
        htmlFor="glossary-search"
      >
        {ar ? "ابحث في المسرد" : "Search the glossary"}
      </label>
      <input
        className="mt-2 w-full rounded-md border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-primary"
        id="glossary-search"
        onChange={(event) => setQuery(event.target.value)}
        placeholder={
          ar
            ? "مثال: التغليف أو Encapsulation أو API"
            : "Example: Encapsulation or التغليف or API"
        }
        type="search"
        value={query}
      />
      <p className="mt-3 text-sm text-muted" dir={ar ? "rtl" : "ltr"}>
        {ar
          ? `${filtered.length} مصطلحًا من أصل ${entries.length}`
          : `${filtered.length} of ${entries.length} terms`}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-md border border-border bg-surface p-5 leading-8 text-foreground-subtle">
          {ar
            ? "لا مصطلح يطابق بحثك. جرّب كلمة أقصر أو المصطلح بالإنجليزية."
            : "No term matches your search. Try a shorter word or the Arabic term."}
        </p>
      ) : (
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          {filtered.map((entry) => (
            <div
              className="rounded-md border border-border bg-surface p-4"
              key={entry.term.toLowerCase()}
            >
              <dt className="text-sm font-black text-primary">
                {ar && entry.termAr ? (
                  <>
                    {entry.termAr}
                    <bdi className="font-mono" dir="ltr">
                      {" — "}
                      {entry.term}
                    </bdi>
                  </>
                ) : (
                  <bdi className="font-mono" dir="ltr">
                    {entry.term}
                  </bdi>
                )}
              </dt>
              <dd className="mt-1.5 text-sm leading-7 text-foreground-subtle">
                <RichText text={ar ? entry.definitionAr : entry.definitionEn} />
              </dd>
              <dd className="mt-2 text-xs text-muted">
                {ar ? "أول ظهور: " : "First appears in: "}
                {ar ? entry.lessonTitleAr : entry.lessonTitleEn}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
