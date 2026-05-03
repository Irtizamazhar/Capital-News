import { newsArticles } from "@/data/news";
import { articleEnById } from "@/data/article-en";

export function getArticleTitle(article, locale = "ur") {
  if (locale !== "en") return article.title;
  const en = articleEnById[article.id];
  return en?.title ?? article.title;
}

export function getArticleExcerpt(article, locale = "ur") {
  if (locale !== "en") return article.excerpt;
  const en = articleEnById[article.id];
  return en?.excerpt ?? article.excerpt;
}

export function getArticleContent(article, locale = "ur") {
  if (locale !== "en") return article.content;
  const en = articleEnById[article.id];
  return en?.content ?? article.content;
}

export function getArticleAuthor(article, locale = "ur") {
  if (locale !== "en") return article.author;
  const en = articleEnById[article.id];
  return en?.author ?? article.author;
}

const CAT_LABELS_UR = {
  pakistan: "پاکستان",
  sports: "کھیل",
  entertainment: "انٹرٹینمنٹ",
  business: "بزنس",
  international: "انٹرنیشنل",
  health: "صحت",
  technology: "ٹیکنالوجی",
  crime: "جرائم",
  opinion: "رائے",
  psl: "پی ایس ایل",
  fact_check: "فیکٹ چیک",
  trends: "ٹاپ ٹرینڈز",
  lifestyle: "لائف اسٹائل",
  interesting: "دلچسپ و عجیب",
  science_technology: "سائنس و ٹیکنالوجی",
};

const CAT_LABELS_EN = {
  pakistan: "Pakistan",
  sports: "Sports",
  entertainment: "Entertainment",
  business: "Business",
  international: "International",
  health: "Health",
  technology: "Technology",
  crime: "Crime",
  opinion: "Opinion",
  psl: "PSL",
  fact_check: "Fact Check",
  trends: "Top Trends",
  lifestyle: "Lifestyle",
  interesting: "Interesting & Weird",
  science_technology: "Science & Technology",
};

export function getCategoryLabel(slug, locale = "ur") {
  const map = locale === "en" ? CAT_LABELS_EN : CAT_LABELS_UR;
  return map[slug] || slug;
}

export function getAllNews() {
  return [...newsArticles].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}

export function getNewsByCategory(category) {
  return getAllNews().filter((n) => n.category === category);
}

export function getNewsBySlug(slug) {
  return newsArticles.find((n) => n.slug === slug);
}

export function getRelatedArticles(category, excludeId, limit = 4) {
  return getAllNews()
    .filter((n) => n.category === category && n.id !== excludeId)
    .slice(0, limit);
}

export function getBreakingNews(limit = 8) {
  return getAllNews()
    .filter((n) => n.breaking)
    .slice(0, limit);
}

/** Match query against Urdu/English titles, excerpts, authors, categories, slug words */
export function searchNews(rawQuery) {
  const q = (rawQuery || "").trim();
  if (!q) return [];
  const qLower = q.toLowerCase();
  return getAllNews().filter((article) => {
    const blob = [
      article.title,
      getArticleTitle(article, "en"),
      article.excerpt,
      getArticleExcerpt(article, "en"),
      getArticleAuthor(article, "ur"),
      getArticleAuthor(article, "en"),
      getCategoryLabel(article.category, "ur"),
      getCategoryLabel(article.category, "en"),
      article.slug.replace(/-/g, " "),
    ]
      .join(" ")
      .toLowerCase();
    return blob.includes(qLower);
  });
}

export function formatDate(dateStr, locale = "ur") {
  const d = new Date(dateStr);
  if (locale === "en") {
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  return d.toLocaleDateString("ur-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function timeAgo(dateStr, locale = "ur") {
  const d = new Date(dateStr);
  const s = Math.floor((Date.now() - d) / 1000);
  const labels =
    locale === "en"
      ? {
          minute: "min ago",
          hour: "hours ago",
          day: "days ago",
        }
      : {
          minute: "منٹ پہلے",
          hour: "گھنٹے پہلے",
          day: "دن پہلے",
        };
  if (s < 60) return locale === "en" ? "just now" : "ابھی";
  if (s < 3600) {
    const m = Math.floor(s / 60);
    return `${m} ${labels.minute}`;
  }
  if (s < 86400) {
    const h = Math.floor(s / 3600);
    return `${h} ${labels.hour}`;
  }
  const days = Math.floor(s / 86400);
  return `${days} ${labels.day}`;
}

export const NAV_CATEGORIES = [
  { href: "/", labelUr: "صفحۂ اول", labelEn: "Home", key: "home" },
  { href: "/latest", labelUr: "تازہ ترین", labelEn: "Latest", key: "latest" },
  { href: "/videos", labelUr: "ویڈیوز", labelEn: "Videos", key: "videos" },
  {
    href: "/pakistan",
    labelUr: "پاکستان",
    labelEn: "Pakistan",
    key: "pakistan",
    children: [
      { href: "/pakistan", labelUr: "مرکزی خبریں", labelEn: "Top Stories" },
      { href: "/crime", labelUr: "جرائم", labelEn: "Crime" },
    ],
  },
  {
    href: "/international",
    labelUr: "انٹرنیشنل",
    labelEn: "International",
    key: "international",
  },
  {
    href: "/sports",
    labelUr: "کھیل",
    labelEn: "Sports",
    key: "sports",
    children: [
      { href: "/sports", labelUr: "کرکٹ", labelEn: "Cricket" },
      { href: "/sports", labelUr: "فٹبال", labelEn: "Football" },
    ],
  },
  {
    href: "/entertainment",
    labelUr: "انٹرٹینمنٹ",
    labelEn: "Entertainment",
    key: "entertainment",
  },
  {
    href: "/business",
    labelUr: "بزنس",
    labelEn: "Business",
    key: "business",
  },
  { href: "/health", labelUr: "صحت", labelEn: "Health", key: "health" },
  {
    href: "/technology",
    labelUr: "ٹیکنالوجی",
    labelEn: "Technology",
    key: "technology",
  },
  { href: "/opinion", labelUr: "رائے", labelEn: "Opinion", key: "opinion" },
  {
    href: "/psl",
    labelUr: "پی ایس ایل 11",
    labelEn: "PSL 11",
    key: "psl",
  },
  {
    href: "/fact-check",
    labelUr: "فیکٹ چیک",
    labelEn: "Fact Check",
    key: "fact_check",
  },
  {
    href: "/trends",
    labelUr: "ٹاپ ٹرینڈز",
    labelEn: "Top Trends",
    key: "trends",
  },
  {
    href: "/lifestyle",
    labelUr: "لائف اسٹائل",
    labelEn: "Lifestyle",
    key: "lifestyle",
  },
  {
    href: "/interesting",
    labelUr: "دلچسپ و عجیب",
    labelEn: "Interesting & Weird",
    key: "interesting",
  },
  {
    href: "/science-technology",
    labelUr: "سائنس و ٹیکنالوجی",
    labelEn: "Science & Technology",
    key: "science_technology",
  },
];
