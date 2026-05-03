"use client";

import { useLocale } from "@/app/providers";
import { getVideoTitle } from "@/lib/video-helpers";
import { timeAgo } from "@/lib/news-helpers";

export function VideoCard({ video }) {
  const { locale } = useLocale();
  const title = getVideoTitle(video, locale);
  const ta = timeAgo(video.date, locale);
  const embedSrc = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`;

  return (
    <article className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative aspect-video w-full bg-black">
        <iframe
          src={embedSrc}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <div className="p-3 md:p-4">
        <h3
          className={`font-semibold leading-snug text-secondary dark:text-zinc-100 ${
            locale === "ur" ? "font-urdu text-[17px] md:text-lg" : "text-sm md:text-base"
          }`}
        >
          {title}
        </h3>
        <p
          className={`mt-2 text-xs text-zinc-500 dark:text-zinc-400 ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {ta}
        </p>
      </div>
    </article>
  );
}
