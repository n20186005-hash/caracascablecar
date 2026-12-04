import data from "./practical.json";
import type { Locale } from "@/i18n/translations";

type PracticalText = {
  about?: string;
  advice?: string;
  before: string;
  stay: string;
  faq?: { question: string; answer: string }[];
  hours?: string;
  fees?: string;
};

const practical: Partial<Record<string, Record<Locale, PracticalText>>> = data;

export function practicalFor(slug: string, locale: Locale) {
  return practical[slug]?.[locale];
}
