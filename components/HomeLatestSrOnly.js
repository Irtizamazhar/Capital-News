"use client";

import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";

export function HomeLatestSrOnly() {
  const { locale } = useLocale();
  return (
    <h2 id="latest-grid-heading" className="sr-only">
      {t(locale, "latestGridSr")}
    </h2>
  );
}
