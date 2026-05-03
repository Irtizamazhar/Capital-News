/** Displayed in search <datalist> — quick picks per language */

export const SEARCH_SUGGESTIONS = {
  ur: [
    "پی ایس ایل",
    "کرکٹ",
    "اسلام آباد",
    "فیکٹ چیک",
    "بزنس",
    "کھیل",
    "ٹیکنالوجی",
    "صحت",
  ],
  en: [
    "PSL",
    "cricket",
    "Islamabad",
    "fact check",
    "business",
    "sports",
    "technology",
    "health",
  ],
};

export function getSearchSuggestions(locale) {
  return locale === "en" ? SEARCH_SUGGESTIONS.en : SEARCH_SUGGESTIONS.ur;
}
