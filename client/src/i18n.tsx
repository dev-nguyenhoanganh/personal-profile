import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { copy, type Copy, type Lang } from '@/content/copy';

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Copy };
const LangContext = createContext<Ctx | null>(null);

function initialLang(): Lang {
  const saved = localStorage.getItem('lang');
  if (saved === 'vi' || saved === 'en') return saved;
  return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang, t: copy[lang] }}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

// eslint-disable-next-line react-refresh/only-export-components
export function formatDate(iso: string, lang: Lang) {
  return new Date(iso + 'T00:00:00').toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
