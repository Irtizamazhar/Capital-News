"use client";

import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

export function VideosPageHeading() {
  const { locale } = useLocale();

  return (
    <header className="border-b-2 border-primary pb-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        Capital News
      </p>
      <h1
        className={`mt-2 text-3xl font-bold text-secondary dark:text-white md:text-4xl ${
          locale === "ur" ? "font-urdu" : ""
        }`}
      >
        {t(locale, "videosPageTitle")}
      </h1>
      <p
        className={`mt-2 text-zinc-600 dark:text-zinc-400 ${
          locale === "ur" ? "font-urdu" : ""
        }`}
      >
        {t(locale, "videosPageSubtitle")}
      </p>
    </header>
  );
}
