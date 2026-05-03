"use client";

import { useLocale } from "@/app/providers";
import { getArticleContent } from "@/lib/news-helpers";

export function StoryArticleBody({ article }) {
  const { locale } = useLocale();
  const raw = getArticleContent(article, locale);
  const paragraphs = raw.trim().split(/\n\n+/).filter(Boolean);

  return (
    <div className="article-body mt-10 space-y-4">
      {paragraphs.map((p, i) => (
        <p
          key={i}
          className={`text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {p}
        </p>
      ))}
    </div>
  );
}
