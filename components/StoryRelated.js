"use client";

import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

export function StoryRelatedHeading() {
  const { locale } = useLocale();
  return (
    <h2
      className={`mb-6 text-2xl font-bold text-secondary dark:text-white ${
        locale === "ur" ? "font-urdu" : ""
      }`}
    >
      {t(locale, "relatedStories")}
    </h2>
  );
}
