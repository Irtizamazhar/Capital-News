"use client";

import Image from "next/image";
import Link from "next/link";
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

export function HeroSection({ article }) {
  const { locale } = useLocale();
  if (!article) return null;
  const headline = getArticleTitle(article, locale);
  const dek = getArticleExcerpt(article, locale);
  const byline = getArticleAuthor(article, locale);
  const cat = getCategoryLabel(article.category, locale);
  const ta = timeAgo(article.date, locale);
  const fd = formatDate(article.date, locale);

  return (
    <section className="relative overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div className="grid gap-0 md:grid-cols-2">
        <div className="relative aspect-[4/3] min-h-[220px] md:min-h-[360px]">
          <Image
            src={article.image}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="(max-width:768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/50 md:to-transparent" />
          {article.breaking ? (
            <span className="absolute end-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow">
              {t(locale, "heroBreaking")}
            </span>
          ) : null}
        </div>
        <div className="flex flex-col justify-center p-6 md:p-10">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded bg-primary px-2 py-0.5 text-xs font-semibold text-white">
              {cat}
            </span>
            <span className="text-zinc-500 dark:text-zinc-400">{fd}</span>
          </div>
          <h1
            className={`text-2xl font-bold leading-tight text-secondary dark:text-white md:text-3xl lg:text-4xl ${
              locale === "ur" ? "font-urdu" : ""
            }`}
          >
            <Link
              href={`/story/${article.slug}`}
              className="transition hover:text-primary"
            >
              {headline}
            </Link>
          </h1>
          <p
            className={`mt-4 text-lg text-zinc-600 dark:text-zinc-300 ${
              locale === "ur" ? "font-urdu" : ""
            }`}
          >
            {dek}
          </p>
          <div
            className={`mt-6 flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400 ${
              locale === "ur" ? "font-urdu" : ""
            }`}
          >
            <span>{byline}</span>
            <span>•</span>
            <span>{ta}</span>
          </div>
          <Link
            href={`/story/${article.slug}`}
            className="mt-8 inline-flex w-fit items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-red-700"
          >
            {t(locale, "readFullStory")}
          </Link>
        </div>
      </div>
    </section>
  );
}
