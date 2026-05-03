"use client";

import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

export function CategoryPageKicker() {
  const { locale } = useLocale();
  return (
    <p className="text-sm font-semibold uppercase tracking-wide text-primary">
      {t(locale, "categoryCapital")}
    </p>
  );
}
