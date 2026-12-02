import type { Locale } from "@/locales";

// "2026-12-02" → "2-dekabr, 2026" / "2 декабря 2026 г.", fixed to Tashkent so the build machine's zone doesn't matter.
const UZ_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

export function formatDate(iso: string, locale: Locale) {
  const [y, m, d] = iso.split("-").map(Number);
  if (locale === "uz") return `${d}-${UZ_MONTHS[m - 1]}, ${y}`;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
