"use client";

import { useLocale } from "@/app/providers";
import { NewsCard } from "@/components/NewsCard";
import { t } from "@/lib/i18n";

export function SearchView({ query, articles }) {
  const { locale } = useLocale();
  const q = (query || "").trim();
  const hasQuery = q.length > 0;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <h1
          className={`text-2xl font-bold text-zinc-900 dark:text-white ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {t(locale, "searchResultsFor")}
          {hasQuery ? (
            <span className="text-primary"> «{q}»</span>
          ) : null}
        </h1>
        {hasQuery ? (
          <p
            className={`mt-2 text-zinc-600 dark:text-zinc-400 ${
              locale === "ur" ? "font-urdu text-lg" : ""
            }`}
          >
            {articles.length} {t(locale, "searchResultCount")}
          </p>
        ) : (
          <p
            className={`mt-4 text-zinc-600 dark:text-zinc-400 ${
              locale === "ur" ? "font-urdu text-lg leading-relaxed" : ""
            }`}
          >
            {t(locale, "searchNoQueryHint")}
          </p>
        )}
      </div>

      {!hasQuery ? null : articles.length === 0 ? (
        <p
          className={`rounded-lg border border-zinc-200 bg-zinc-50 p-6 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 ${
            locale === "ur" ? "font-urdu text-lg" : ""
          }`}
        >
          {t(locale, "searchNoResults")}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
}
