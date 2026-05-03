"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import { useLocale } from "@/app/providers";
import {
  formatDate,
  getArticleAuthor,
  getArticleExcerpt,
  getArticleTitle,
  getCategoryLabel,
  timeAgo,
} from "@/lib/news-helpers";
import { t } from "@/lib/i18n";

export function LatestNewsList({ articles }) {
  const { locale } = useLocale();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-10 border-b-2 border-primary pb-6">
        <h1
          className={`text-3xl font-bold text-secondary dark:text-white md:text-4xl ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {t(locale, "latestPageTitle")}
        </h1>
        <p className={`mt-2 text-zinc-600 dark:text-zinc-400 ${locale === "ur" ? "font-urdu" : ""}`}>
          {t(locale, "latestPageSubtitle")}
        </p>
      </header>

      <ol className="space-y-6">
        {articles.map((a, index) => (
          <li key={a.id}>
            <article className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {index + 1}
              </span>
              <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-md sm:h-28 sm:w-44">
                <Link href={`/story/${a.slug}`}>
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </Link>
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className="rounded bg-primary/90 px-2 py-0.5 text-xs font-semibold text-white">
                    {getCategoryLabel(a.category, locale)}
                  </span>
                  <time
                    dateTime={a.date}
                    className={`text-xs text-zinc-500 dark:text-zinc-400 ${
                      locale === "ur" ? "font-urdu" : ""
                    }`}
                  >
                    {formatDate(a.date, locale)} — {timeAgo(a.date, locale)}
                  </time>
                </div>
                <h2
                  className={`text-xl font-bold leading-snug text-secondary hover:text-primary dark:text-white ${
                    locale === "ur" ? "font-urdu" : ""
                  }`}
                >
                  <Link href={`/story/${a.slug}`}>
                    {getArticleTitle(a, locale)}
                  </Link>
                </h2>
                <p
                  className={`mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400 ${
                    locale === "ur" ? "font-urdu" : ""
                  }`}
                >
                  {getArticleExcerpt(a, locale)}
                </p>
                <p
                  className={`mt-3 inline-flex items-center gap-1 text-xs text-zinc-500 ${
                    locale === "ur" ? "font-urdu" : ""
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  {getArticleAuthor(a, locale)}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
