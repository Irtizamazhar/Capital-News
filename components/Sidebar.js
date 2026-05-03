"use client";

import Link from "next/link";
import { TrendingUp, Fuel, CloudSun, Sparkles } from "lucide-react";
import { useLocale } from "@/app/providers";
import {
  formatDate,
  getArticleTitle,
  timeAgo,
} from "@/lib/news-helpers";
import { t } from "@/lib/i18n";

export function Sidebar({ popularArticles }) {
  const { locale } = useLocale();

  return (
    <aside className="space-y-6">
      <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-center gap-2 border-b border-zinc-100 pb-2 dark:border-zinc-800">
          <TrendingUp className="h-5 w-5 text-primary" aria-hidden />
          <h2
            className={`text-lg font-bold text-secondary dark:text-white ${
              locale === "ur" ? "font-urdu" : ""
            }`}
          >
            {t(locale, "popularSidebar")}
          </h2>
        </div>
        <ol className="space-y-4">
          {popularArticles.map((a, i) => (
            <li key={a.id} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {i + 1}
              </span>
              <div>
                <Link
                  href={`/story/${a.slug}`}
                  className={`line-clamp-2 font-semibold leading-snug text-secondary hover:text-primary dark:text-zinc-100 ${
                    locale === "ur" ? "font-urdu text-[15px]" : "text-sm"
                  }`}
                >
                  {getArticleTitle(a, locale)}
                </Link>
                <p
                  className={`mt-1 text-xs text-zinc-500 dark:text-zinc-400 ${
                    locale === "ur" ? "font-urdu" : ""
                  }`}
                >
                  {timeAgo(a.date, locale)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <WidgetCard
        icon={<Sparkles className="h-5 w-5 text-amber-500" />}
        title={t(locale, "goldWidget")}
        locale={locale}
      >
        <p className="text-2xl font-bold text-secondary dark:text-white">
          Rs 268,400
        </p>
        <p
          className={`text-xs text-zinc-500 dark:text-zinc-400 ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {t(locale, "perTola")} · {formatDate(new Date().toISOString(), locale)}
        </p>
      </WidgetCard>

      <WidgetCard
        icon={<Fuel className="h-5 w-5 text-primary" />}
        title={t(locale, "petrolWidget")}
        locale={locale}
      >
        <p className="text-2xl font-bold text-secondary dark:text-white">
          Rs 289.41
        </p>
        <p
          className={`text-xs text-zinc-500 dark:text-zinc-400 ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {t(locale, "perLitre")}
        </p>
      </WidgetCard>

      <WidgetCard
        icon={<CloudSun className="h-5 w-5 text-sky-500" />}
        title={t(locale, "prayerWidget")}
        locale={locale}
      >
        <ul className="grid grid-cols-2 gap-2 text-sm">
          <PrayerRow
            label={t(locale, "prayerFajr")}
            time="4:28 AM"
            ur={locale === "ur"}
          />
          <PrayerRow
            label={t(locale, "prayerDhuhr")}
            time="12:15 PM"
            ur={locale === "ur"}
          />
          <PrayerRow
            label={t(locale, "prayerAsr")}
            time="4:42 PM"
            ur={locale === "ur"}
          />
          <PrayerRow
            label={t(locale, "prayerMaghrib")}
            time="6:58 PM"
            ur={locale === "ur"}
          />
          <PrayerRow
            label={t(locale, "prayerIsha")}
            time="8:15 PM"
            ur={locale === "ur"}
          />
        </ul>
      </WidgetCard>

      <WidgetCard
        icon={<CloudSun className="h-5 w-5 text-sky-600" />}
        title={`${t(locale, "weatherWidget")} — ${t(locale, "islamabad")}`}
        locale={locale}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-secondary dark:text-white">
              28°C
            </p>
            <p
              className={`text-sm text-zinc-600 dark:text-zinc-300 ${
                locale === "ur" ? "font-urdu" : ""
              }`}
            >
              {t(locale, "partlyCloudy")}
            </p>
          </div>
          <CloudSun className="h-14 w-14 text-amber-400" aria-hidden />
        </div>
      </WidgetCard>
    </aside>
  );
}

function WidgetCard({ icon, title, children, locale }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-3 flex items-center gap-2">
        {icon}
        <h3
          className={`text-base font-bold text-secondary dark:text-white ${
            locale === "ur" ? "font-urdu" : ""
          }`}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function PrayerRow({ label, time, ur }) {
  return (
    <li
      className={`flex justify-between rounded bg-zinc-50 px-2 py-1.5 dark:bg-zinc-800/80 ${
        ur ? "font-urdu text-sm" : "text-sm"
      }`}
    >
      <span>{label}</span>
      <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300">
        {time}
      </span>
    </li>
  );
}
