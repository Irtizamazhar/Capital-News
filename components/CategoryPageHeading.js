"use client";

import { useLocale } from "@/app/providers";

export function CategoryPageHeading({ titleUr, titleEn }) {
  const { locale } = useLocale();
  const primary = locale === "en" ? titleEn : titleUr;
  const secondary = locale === "en" ? titleUr : titleEn;

  return (
    <>
      <h1
        className={`mt-2 text-3xl font-bold text-secondary dark:text-white md:text-4xl ${
          locale === "ur" ? "font-urdu" : ""
        }`}
      >
        {primary}
      </h1>
      <p
        className={`mt-2 text-lg text-zinc-600 dark:text-zinc-400 ${
          locale === "ur" ? "font-sans" : "font-urdu"
        }`}
        lang={locale === "en" ? "ur" : "en"}
      >
        {secondary}
      </p>
    </>
  );
}
