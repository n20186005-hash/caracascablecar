"use client";

import { useLang } from "./LangProvider";
import type { Locale } from "@/i18n/translations";

const LANG_LABELS: Record<Locale, string> = {
  zh: "中文",
  en: "EN",
  es: "ES",
};

export function LanguageSwitcher({ path }: { path?: string }) {
  const { locale } = useLang();
  return (
    <div className="lang-switcher">
      {(["zh", "en", "es"] as Locale[]).map((l) => path ? (
        <a
          key={l}
          href={`/${l}${path}`}
          hrefLang={l}
          className={`lang-btn ${l === locale ? "active" : ""}`}
          aria-current={l === locale ? "page" : undefined}
          aria-label={`Switch to ${l}`}
        >
          {LANG_LABELS[l]}
        </a>
      ) : (
        <button
          key={l}
          className={`lang-btn ${locale === l ? "active" : ""}`}
          onClick={() => {
            if (l !== locale) {
              const url = new URL(window.location.href);
              url.pathname = url.pathname.replace(/^\/(es|en|zh)(?=\/|$)/, `/${l}`);
              window.location.assign(url);
            }
          }}
          aria-label={`Switch to ${l}`}
        >
          {LANG_LABELS[l]}
        </button>
      ))}
    </div>
  );
}
