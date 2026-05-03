import { videos } from "@/data/videos";

export function getAllVideos() {
  return [...videos].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}

export function getVideoTitle(v, locale = "ur") {
  if (locale === "en") return v.titleEn || v.titleUr;
  return v.titleUr;
}
