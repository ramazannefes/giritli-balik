import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Bi } from '../data/site';

type Lang = 'tr' | 'en';

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  L: (b: Bi) => string;
};

const LangContext = createContext<LangCtx>({ lang: 'tr', setLang: () => {}, L: (b) => b.tr });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem('giritli-lang');
      return stored === 'en' ? 'en' : 'tr';
    } catch {
      return 'tr';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('giritli-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const L = useCallback((b: Bi) => b[lang], [lang]);

  const value = useMemo(() => ({ lang, setLang, L }), [lang, setLang, L]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
