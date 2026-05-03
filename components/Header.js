"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  Search,
  Facebook,
  Twitter,
  Youtube,
  Tv,
  Newspaper,
  Sun,
  Moon,
  Languages,
} from "lucide-react";
import { useLocale, useThemeMode } from "@/app/providers";
import { BreakingTicker } from "./BreakingTicker";
import { NAV_CATEGORIES, getBreakingNews } from "@/lib/news-helpers";
import { getSearchSuggestions } from "@/lib/search-suggestions";
import { t } from "@/lib/i18n";

export function Header() {
  const router = useRouter();
  const { locale, setLocale } = useLocale();
  const { theme, toggleTheme } = useThemeMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const breaking = useMemo(() => getBreakingNews(10), []);
  const searchSuggestions = useMemo(
    () => getSearchSuggestions(locale),
    [locale]
  );

  const runSearch = () => {
    const q = query.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  const today =
    locale === "en"
      ? new Date().toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : new Date().toLocaleDateString("ur-PK", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        });

  const liveTv = t(locale, "liveTv");
  const epaper = t(locale, "epaper");
  const searchPh = t(locale, "searchPlaceholder");

  return (
    <header className="sticky top-0 z-50 shadow-lg">
      <div className="bg-secondary text-zinc-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs md:text-sm">
          <time dateTime={new Date().toISOString()} className="opacity-90">
            {today}
          </time>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Tv className="h-4 w-4" aria-hidden />
              {liveTv}
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Newspaper className="h-4 w-4" aria-hidden />
              {epaper}
            </a>
          </div>
        </div>
      </div>

      <BreakingTicker items={breaking} />

      <div className="border-b border-zinc-800 bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="group flex flex-col">
            <span className="text-2xl font-black tracking-tight text-white md:text-3xl">
              <span className="text-white">Capital</span>{" "}
              <span className="text-primary">News</span>
            </span>
            {locale === "ur" ? (
              <>
                <span className="font-urdu text-lg text-primary md:text-xl">
                  {t(locale, "brandNative")}
                </span>
                <span className="font-urdu text-xs text-zinc-400 md:text-sm">
                  {t(locale, "tagline")}
                </span>
              </>
            ) : (
              <span className="mt-1 text-sm font-semibold uppercase tracking-wide text-zinc-400 md:text-base">
                {t(locale, "tagline")}
              </span>
            )}
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-3 md:flex md:max-w-md">
            <form
              className="relative w-full"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                runSearch();
              }}
            >
              <input
                type="search"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                list="capital-search-suggestions"
                placeholder={searchPh}
                className="w-full rounded-md border border-zinc-600 bg-zinc-900 py-2 ps-3 pe-11 text-sm text-white placeholder:text-zinc-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                aria-label={t(locale, "searchAria")}
                autoComplete="off"
              />
              <button
                type="submit"
                className="absolute end-1.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-primary"
                aria-label={t(locale, "searchSubmitAria")}
              >
                <Search className="h-4 w-4" aria-hidden />
              </button>
            </form>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="flex items-center gap-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => setLocale(locale === "ur" ? "en" : "ur")}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-600 px-2 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
              aria-label={t(locale, "langToggleAria")}
            >
              <Languages className="h-4 w-4" />
              {t(locale, "langHint")}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-md border border-zinc-600 p-2 text-white transition hover:bg-zinc-800"
              aria-label={
                theme === "dark"
                  ? t(locale, "lightModeAria")
                  : t(locale, "darkModeAria")
              }
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
            <button
              type="button"
              className="rounded-md border border-zinc-600 p-2 md:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label={t(locale, "menuAria")}
            >
              {mobileOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-zinc-800 md:block">
          {/* zoom matches ~90% browser zoom so one row fits at 100% page zoom */}
          <div className="mx-auto max-w-7xl px-2 py-1 md:[zoom:0.9]">
            <div className="flex w-full flex-nowrap items-center justify-between gap-x-0 px-0 py-2 sm:gap-x-0.5 sm:px-1">
              {NAV_CATEGORIES.map((item) => (
                <NavItem key={item.key} item={item} locale={locale} />
              ))}
            </div>
          </div>
        </nav>
      </div>

      {mobileOpen ? (
        <div className="border-t border-zinc-800 bg-secondary md:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            <form
              className="relative mb-4"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                runSearch();
              }}
            >
              <input
                type="search"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                list="capital-search-suggestions"
                placeholder={searchPh}
                aria-label={t(locale, "searchAria")}
                className="w-full rounded-md border border-zinc-600 bg-zinc-900 py-2 ps-3 pe-11 text-sm text-white"
                autoComplete="off"
              />
              <button
                type="submit"
                className="absolute end-1.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-primary"
                aria-label={t(locale, "searchSubmitAria")}
              >
                <Search className="h-4 w-4" aria-hidden />
              </button>
            </form>
            {NAV_CATEGORIES.map((item) => (
              <MobileNavLink
                key={item.key}
                item={item}
                locale={locale}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
          </div>
        </div>
      ) : null}
      <datalist id="capital-search-suggestions">
        {searchSuggestions.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>
    </header>
  );
}

function NavItem({ item, locale }) {
  const label = locale === "en" ? item.labelEn : item.labelUr;
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className="shrink-0 whitespace-nowrap rounded px-1.5 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-800 hover:text-white sm:px-2"
      >
        <span
          className={
            locale === "ur" ? "font-urdu text-[13px] sm:text-[14px]" : ""
          }
        >
          {label}
        </span>
      </Link>
    );
  }

  return (
    <div
      className="relative shrink-0"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className="inline-flex shrink-0 items-center whitespace-nowrap rounded px-1.5 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-800 hover:text-white sm:px-2"
      >
        <span
          className={
            locale === "ur" ? "font-urdu text-[13px] sm:text-[14px]" : ""
          }
        >
          {label}
        </span>
      </Link>
      {open ? (
        <div className="absolute left-0 top-full z-50 min-w-[200px] rounded-md border border-zinc-700 bg-zinc-900 py-1 shadow-xl">
          {item.children.map((c) => (
            <Link
              key={c.href + c.labelUr}
              href={c.href}
              className="block px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800 hover:text-white"
            >
              <span className={locale === "ur" ? "font-urdu" : ""}>
                {locale === "en" ? c.labelEn : c.labelUr}
              </span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function MobileNavLink({ item, locale, onNavigate }) {
  const label = locale === "en" ? item.labelEn : item.labelUr;
  return (
    <div>
      <Link
        href={item.href}
        onClick={onNavigate}
        className="block rounded-md px-3 py-2 text-base font-semibold text-white hover:bg-zinc-800"
      >
        <span className={locale === "ur" ? "font-urdu" : ""}>{label}</span>
      </Link>
      {item.children ? (
        <div className="mr-4 mt-1 space-y-1 border-r border-zinc-700 pr-2">
          {item.children.map((c) => (
            <Link
              key={c.labelUr}
              href={c.href}
              onClick={onNavigate}
              className="block py-1 text-sm text-zinc-400 hover:text-white"
            >
              {locale === "en" ? c.labelEn : c.labelUr}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
