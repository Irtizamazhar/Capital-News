"use client";

import Link from "next/link";
import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

export function NotFoundBody() {
  const { locale } = useLocale();
  return (
    <main className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1
        className={`text-4xl font-bold text-secondary dark:text-white ${
          locale === "ur" ? "font-urdu" : ""
        }`}
      >
        {t(locale, "notFoundTitle")}
      </h1>
      <p
        className={`mt-4 text-zinc-600 dark:text-zinc-400 ${
          locale === "ur" ? "font-urdu" : ""
        }`}
        lang={locale === "en" ? "en" : "ur"}
      >
        {t(locale, "notFoundBody")}
      </p>
      <Link
        href="/"
        className={`mt-8 inline-flex rounded-md bg-primary px-6 py-3 font-semibold text-white hover:bg-red-700 ${
          locale === "ur" ? "font-urdu" : ""
        }`}
      >
        {t(locale, "notFoundLink")}
      </Link>
    </main>
  );
}
