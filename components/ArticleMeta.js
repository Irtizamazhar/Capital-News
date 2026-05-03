"use client";

import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";
import {
  formatDate,
  getArticleAuthor,
  getCategoryLabel,
  timeAgo,
} from "@/lib/news-helpers";

export function ArticleMeta({ article }) {
  const { locale } = useLocale();
  const authorLine = getArticleAuthor(article, locale);
  const cat = getCategoryLabel(article.category, locale);
  const dateStr = formatDate(article.date, locale);
  const ago = timeAgo(article.date, locale);

  return (
    <div
      className={`flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 ${
        locale === "ur" ? "font-urdu" : ""
      }`}
    >
      <span className="rounded bg-primary px-2 py-0.5 text-xs font-semibold text-white">
        {cat}
      </span>
      <span>{authorLine}</span>
      <span aria-hidden>•</span>
      <time dateTime={article.date}>{dateStr}</time>
      <span aria-hidden>•</span>
      <span>{ago}</span>
      {article.breaking ? (
        <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-primary dark:bg-red-950 dark:text-red-200">
          {t(locale, "breakingShort")}
        </span>
      ) : null}
    </div>
  );
}
