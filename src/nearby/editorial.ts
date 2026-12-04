import data from "./editorial.json";
import type { Locale } from "@/i18n/translations";

type EditorialText = {
  about: string;
  advice: string;
  observation: string;
  route: string[];
  faq: { question: string; answer: string }[];
};

const editorial: Partial<Record<string, Record<Locale, EditorialText>>> = data;

export function editorialFor(slug: string, locale: Locale) {
  return editorial[slug]?.[locale];
}
