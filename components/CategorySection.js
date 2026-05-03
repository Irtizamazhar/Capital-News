"use client";

import Link from "next/link";
import { NewsCard } from "./NewsCard";
import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

export function CategorySection({
  titleUr,
  titleEn,
  articles,
  categoryHref,
}) {
  const { locale } = useLocale();
  const title = locale === "en" ? titleEn : titleUr;
  const more = t(locale, "moreArrow");

  return (
    <section className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-3">
        <h2
          className={`text-2xl font-bold text-secondary dark:text-white md:text-3xl ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {title}
        </h2>
        <Link
          href={categoryHref}
          className="text-sm font-semibold text-primary transition hover:underline"
        >
          {more} →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <NewsCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}
