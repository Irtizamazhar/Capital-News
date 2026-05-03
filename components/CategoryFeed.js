"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "./NewsCard";
import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

const PAGE_SIZE = 6;

export function CategoryFeed({ articles }) {
  const { locale } = useLocale();
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  const slice = useMemo(
    () => articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [articles, page]
  );

  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));
  const goPrev = () => setPage((p) => Math.max(1, p - 1));

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {slice.map((a) => (
          <NewsCard key={a.id} article={a} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={goNext}
          disabled={page >= totalPages}
          className="w-full rounded-md bg-primary px-8 py-3 font-semibold text-white shadow transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {t(locale, "loadMore")}
        </button>

        {totalPages > 1 ? (
          <nav
            aria-label={t(locale, "paginationNav")}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={goPrev}
              disabled={page <= 1}
              className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-40 dark:border-zinc-600 dark:bg-zinc-900"
            >
              {t(locale, "prev")}
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`h-10 min-w-[2.5rem] rounded-md border px-3 text-sm font-semibold transition ${
                  page === num
                    ? "border-primary bg-primary text-white"
                    : "border-zinc-300 bg-white text-secondary hover:border-primary dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                }`}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={goNext}
              disabled={page >= totalPages}
              className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-40 dark:border-zinc-600 dark:bg-zinc-900"
            >
              {t(locale, "next")}
            </button>
          </nav>
        ) : null}
      </div>
    </>
  );
}
