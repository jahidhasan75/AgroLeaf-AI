import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'bn' | 'en'
export type Txt = { bn: string; en: string }

interface LangCtx { lang: Lang; setLang: (l: Lang) => void; t: (x: Txt) => string; tx: (bn: string, en: string) => string; num: (n: number | string) => string }

const Ctx = createContext<LangCtx | null>(null)
const BN_DIGITS = '০১২৩৪৫৬৭৮৯'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('agroleaf.lang') as Lang) || 'bn')
  useEffect(() => {
    localStorage.setItem('agroleaf.lang', lang)
    document.documentElement.lang = lang
  }, [lang])
  const num = (n: number | string) => (lang === 'bn' ? String(n).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]) : String(n))
  const value: LangCtx = { lang, setLang, t: (x) => x[lang], tx: (bn, en) => (lang === 'bn' ? bn : en), num }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const c = useContext(Ctx)
  if (!c) throw new Error('LangProvider missing')
  return c
}
