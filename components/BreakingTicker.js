"use client";

import Link from "next/link";
import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";
import { getArticleTitle } from "@/lib/news-helpers";

export function BreakingTicker({ items }) {
  const { locale } = useLocale();
  const label = t(locale, "breaking");
  const doubled = [...items, ...items];

  if (!items.length) return null;

  return (
    <div className="relative overflow-hidden bg-primary py-2 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4">
        <span className="shrink-0 rounded bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide">
          {label}
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
            {doubled.map((item, i) => (
              <Link
                key={`${item.slug}-${i}`}
                href={`/story/${item.slug}`}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium transition hover:underline"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                <span className={locale === "ur" ? "font-urdu text-[15px]" : ""}>
                  {getArticleTitle(item, locale)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
