"use client";

import Link from "next/link";
import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

export function StoryBackLink() {
  const { locale } = useLocale();
  return (
    <Link
      href="/"
      className="inline-flex rounded-md border border-zinc-300 px-5 py-2 text-sm font-semibold transition hover:border-primary hover:text-primary dark:border-zinc-600"
    >
      {t(locale, "backHome")}
    </Link>
  );
}
