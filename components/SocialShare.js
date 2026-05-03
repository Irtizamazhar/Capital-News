"use client";

import { Facebook, Twitter, Link2, MessageCircle } from "lucide-react";
import { useLocale } from "@/app/providers";
import { t } from "@/lib/i18n";
import { getArticleTitle } from "@/lib/news-helpers";

export function SocialShare({ article }) {
  const { locale } = useLocale();
  const titleText = getArticleTitle(article, locale);
  const base =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://capitalnews.example";
  const url = `${base}/story/${article.slug}`;
  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(titleText);

  const label = t(locale, "shareTitle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
      <p
        className={`mb-3 text-sm font-semibold text-secondary dark:text-zinc-200 ${
          locale === "ur" ? "font-urdu" : ""
        }`}
      >
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        <a
          href={`https://wa.me/?text=${text}%20${encoded}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-[#1877F2] px-3 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Facebook className="h-4 w-4" />
          Facebook
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${encoded}&text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-black px-3 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          <Twitter className="h-4 w-4" />
          Twitter
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm font-semibold text-secondary transition hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
        >
          <Link2 className="h-4 w-4" />
          {t(locale, "copyLink")}
        </button>
      </div>
    </div>
  );
}
