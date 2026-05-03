"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { useLocale } from "@/app/providers";
import {
  getArticleAuthor,
  getArticleExcerpt,
  getArticleTitle,
  getCategoryLabel,
  timeAgo,
} from "@/lib/news-helpers";
import { t } from "@/lib/i18n";

const badgeColors = {
  pakistan: "bg-red-700",
  sports: "bg-emerald-700",
  entertainment: "bg-purple-700",
  business: "bg-amber-700",
  international: "bg-blue-700",
  health: "bg-teal-700",
  technology: "bg-indigo-700",
  crime: "bg-zinc-700",
  opinion: "bg-orange-700",
};

export function NewsCard({ article, compact = false }) {
  const { locale } = useLocale();
  const title = getArticleTitle(article, locale);
  const excerpt = getArticleExcerpt(article, locale);
  const authorName = getArticleAuthor(article, locale);
  const catLabel = getCategoryLabel(article.category, locale);
  const ta = timeAgo(article.date, locale);
  const liveLbl = t(locale, "liveBadge");
  const badgeClass =
    badgeColors[article.category] || "bg-primary";

  return (
    <article
      className={`group overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 ${
        compact ? "" : ""
      }`}
    >
      <Link href={`/story/${article.slug}`} className="block">
        <div className={`relative w-full overflow-hidden ${compact ? "aspect-[16/10]" : "aspect-video"}`}>
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
            priority={false}
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            <span
              className={`rounded px-2 py-0.5 text-xs font-semibold text-white ${badgeClass}`}
            >
              {catLabel}
            </span>
            {article.breaking ? (
              <span className="rounded bg-white/95 px-2 py-0.5 text-xs font-bold text-primary shadow">
                {liveLbl}
              </span>
            ) : null}
          </div>
        </div>
        <div className={compact ? "p-3" : "p-4"}>
          <h3
            className={`font-bold leading-snug text-secondary group-hover:text-primary dark:text-zinc-100 ${
              locale === "ur" ? "font-urdu text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {title}
          </h3>
          {!compact ? (
            <p
              className={`mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400 ${
                locale === "ur" ? "font-urdu" : ""
              }`}
            >
              {excerpt}
            </p>
          ) : null}
          <div
            className={`mt-3 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 ${
              locale === "ur" ? "font-urdu" : ""
            }`}
          >
            <span>{authorName}</span>
            <span aria-hidden>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {ta}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
