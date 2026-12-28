import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { content, type Content, type Lang } from './content';

interface I18nValue {
  lang: Lang;
  t: Content;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nValue | null>(null);

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('za-lang');
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    // storage unavailable
  }
  return 'ru';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('za-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      t: content[lang],
      setLang,
      toggleLang: () => setLang((prev) => (prev === 'ru' ? 'en' : 'ru')),
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
