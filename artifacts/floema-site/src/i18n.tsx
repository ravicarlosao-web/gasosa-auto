/* @refresh reset */
/**
 * i18n — Gasosa Auto Agro
 *
 * Língua oficial do site: Português (PT)
 * Línguas suportadas: PT (padrão) | EN | ES
 *
 * A língua padrão é sempre PT. Alterações de língua são feitas
 * pelo utilizador através do LangDropdown no header.
 */
import { createContext, useContext, useMemo, useState } from "react";
import { translations, type Lang } from "./translations";
import { SHOW_BRANDS_PAGE, isBrandsNavItem } from "./lib/features";

/** Língua oficial/padrão do site */
const DEFAULT_LANG: Lang = "PT";

type BaseTranslation = (typeof translations)[Lang];
type TranslationValue = Omit<BaseTranslation, "nav"> & {
  readonly nav: readonly string[];
};

type I18nContextType = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationValue;
};

const I18nContext = createContext<I18nContextType>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: translations[DEFAULT_LANG],
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const t = useMemo<TranslationValue>(() => {
    const base = translations[lang];
    if (SHOW_BRANDS_PAGE) return base;
    return {
      ...base,
      nav: base.nav.filter((item) => !isBrandsNavItem(item)),
    };
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useLang() {
  return useContext(I18nContext);
}
