"use client";

import Link from "next/link";
import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";
import { VideoCard } from "./VideoCard";

export function VideoSection({ items }) {
  const { locale } = useLocale();
  const heading = t(locale, "videosSectionTitle");
  const more = t(locale, "videosMore");

  return (
    <section
      className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800"
      aria-labelledby="home-videos-heading"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-3">
        <h2
          id="home-videos-heading"
          className={`text-2xl font-bold text-secondary dark:text-white md:text-3xl ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {heading}
        </h2>
        <Link
          href="/videos"
          className="text-sm font-semibold text-primary transition hover:underline"
        >
          {more} →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </section>
  );
}
