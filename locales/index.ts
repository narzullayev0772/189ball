import { ru } from "./ru";
import { uz } from "./uz";

export type Locale = "uz" | "ru";

// uz is the source of truth; ru is typed against it, so a missing key fails `tsc`.
export type Dictionary = typeof uz;

export const dictionaries: Record<Locale, Dictionary> = { uz, ru };

export const localePath: Record<Locale, string> = { uz: "/", ru: "/ru/" };

export const otherLocale: Record<Locale, Locale> = { uz: "ru", ru: "uz" };

// "/privacy/" → "/privacy/" (uz) or "/ru/privacy/" (ru); external URLs are returned as is.
export const localeHref = (locale: Locale, href: string) =>
  href.startsWith("/") ? localePath[locale] + href.slice(1) : href;
