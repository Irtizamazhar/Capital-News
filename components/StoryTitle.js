"use client";

import { useLocale } from "@/app/providers";
import { getArticleTitle } from "@/lib/news-helpers";

export function StoryTitle({ article }) {
  const { locale } = useLocale();
  const title = getArticleTitle(article, locale);
  return (
    <h1
      className={`text-3xl font-bold leading-tight text-secondary dark:text-white md:text-4xl lg:text-5xl ${
        locale === "ur" ? "font-urdu" : ""
      }`}
    >
      {title}
    </h1>
  );
}
