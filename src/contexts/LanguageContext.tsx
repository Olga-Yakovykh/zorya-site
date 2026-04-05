import { createContext, useContext, useState, ReactNode } from 'react';

type Lang = 'ua' | 'en';

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (ua: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ua',
  setLang: () => {},
  t: (ua) => ua,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>('ua');
  const t = (ua: string, en: string) => lang === 'ua' ? ua : en;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
