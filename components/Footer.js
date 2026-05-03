"use client";

import Link from "next/link";
import { Facebook, Twitter, Youtube } from "lucide-react";
import { useLocale } from "@/app/providers";
import { NAV_CATEGORIES } from "@/lib/news-helpers";
import { rightsLine, t } from "@/lib/i18n";

export function Footer() {
  const { locale } = useLocale();
  const quick = t(locale, "quickLinks");
  const rights = rightsLine(locale);

  const cats = NAV_CATEGORIES.filter((n) => n.key !== "home");

  return (
    <footer className="mt-16 bg-secondary text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex flex-col">
              <span className="text-2xl font-black text-white">
                <span className="text-white">Capital</span>{" "}
                <span className="text-primary">News</span>
              </span>
              {locale === "ur" ? (
                <>
                  <span className="font-urdu text-lg text-primary">
                    {t(locale, "brandNative")}
                  </span>
                  <span className="font-urdu text-sm text-zinc-400">
                    {t(locale, "tagline")}
                  </span>
                </>
              ) : (
                <span className="mt-1 text-sm font-semibold uppercase tracking-wide text-zinc-400">
                  {t(locale, "tagline")}
                </span>
              )}
            </Link>
            <p className={`mt-4 text-sm leading-relaxed text-zinc-400 ${locale === "ur" ? "font-urdu" : ""}`}>
              {t(locale, "footerBlurb")}
            </p>
          </div>
          <div>
            <h3 className={`mb-4 text-lg font-bold text-white ${locale === "ur" ? "font-urdu" : ""}`}>
              {quick}
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {cats.map((c) => (
                <li key={c.key}>
                  <Link
                    href={c.href}
                    className="transition hover:text-white hover:underline"
                  >
                    <span className={locale === "ur" ? "font-urdu" : ""}>
                      {locale === "en" ? c.labelEn : c.labelUr}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">
              {t(locale, "followUs")}
            </h3>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-zinc-800 p-3 text-white transition hover:bg-primary"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-zinc-800 p-3 text-white transition hover:bg-primary"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-zinc-800 p-3 text-white transition hover:bg-primary"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-zinc-700 pt-6 text-center text-sm text-zinc-500">
          <p className={locale === "ur" ? "font-urdu" : ""}>{rights}</p>
        </div>
      </div>
    </footer>
  );
}
