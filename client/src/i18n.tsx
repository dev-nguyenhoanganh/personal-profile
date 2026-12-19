import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { copy, type Copy, type Lang } from '@/content/copy';

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Copy };
const LangContext = createContext<Ctx | null>(null);

// the browser's first language: Vietnamese if it starts with "vi", English otherwise
function browserLang(): Lang {
  const first = navigator.languages?.[0] ?? navigator.language ?? '';
  return first.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}

// The old build saved the language on every first visit, picked or not, so that key can't
// tell a real choice apart. Choices live under a new key; the old one is dropped.
const KEY = 'lang-picked';
localStorage.removeItem('lang');

function savedLang(): Lang | null {
  const saved = localStorage.getItem(KEY);
  return saved === 'vi' || saved === 'en' ? saved : null;
}

// Follows the browser's language until the visitor picks one with the switch. Nothing is
// saved until then, so changing the browser's language later still carries over.
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => savedLang() ?? browserLang());
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onChange = () => {
      if (!savedLang()) setLangState(browserLang());
    };
    window.addEventListener('languagechange', onChange);
    return () => window.removeEventListener('languagechange', onChange);
  }, []);

  const setLang = (l: Lang) => {
    // picking the browser's own language means "follow the browser" again
    if (l === browserLang()) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, l);
    setLangState(l);
  };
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
