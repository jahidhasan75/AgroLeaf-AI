import { useEffect, useState, type ReactNode } from 'react'
import { BarChart3, BookOpen, Briefcase, CloudSun, FileText, Target, History as HistoryIcon, Home as HomeIcon, Info, Leaf, Menu, ScanLine, ShieldCheck, X } from 'lucide-react'
import { LangProvider, useLang, type Txt } from './lib/i18n'
import Home from './pages/Home'
import Scan from './pages/Scan'
import Result from './pages/Result'
import History from './pages/History'
import Weather from './pages/Weather'
import Officer from './pages/Officer'
import Trends from './pages/Trends'
import Business from './pages/Business'
import About from './pages/About'
import Library from './pages/Library'
import Impact from './pages/Impact'
import Report from './pages/Report'

const tx = (bn: string, en: string): Txt => ({ bn, en })
const ROUTES: Record<string, { label: Txt; icon: ReactNode; el: () => ReactNode; nav?: 'farmer' | 'partner' }> = {
  home: { label: tx('হোম', 'Home'), icon: <HomeIcon size={18} />, el: () => <Home />, nav: 'farmer' },
  scan: { label: tx('স্ক্যান', 'Scan'), icon: <ScanLine size={18} />, el: () => <Scan />, nav: 'farmer' },
  result: { label: tx('ফলাফল', 'Result'), icon: <ScanLine size={18} />, el: () => <Result /> },
  history: { label: tx('ইতিহাস', 'History'), icon: <HistoryIcon size={18} />, el: () => <History />, nav: 'farmer' },
  weather: { label: tx('আবহাওয়া ঝুঁকি', 'Weather risk'), icon: <CloudSun size={18} />, el: () => <Weather />, nav: 'farmer' },
  library: { label: tx('রোগের তথ্য', 'Library'), icon: <BookOpen size={18} />, el: () => <Library />, nav: 'farmer' },
  report: { label: tx('রিপোর্ট', 'Report'), icon: <FileText size={18} />, el: () => <Report /> },
  officer: { label: tx('কর্মকর্তা', 'Officer'), icon: <ShieldCheck size={18} />, el: () => <Officer />, nav: 'partner' },
  trends: { label: tx('রোগের প্রবণতা', 'Trends'), icon: <BarChart3 size={18} />, el: () => <Trends />, nav: 'partner' },
  business: { label: tx('বিজনেস মডেল', 'Business'), icon: <Briefcase size={18} />, el: () => <Business />, nav: 'partner' },
  impact: { label: tx('SDG প্রভাব', 'SDG impact'), icon: <Target size={18} />, el: () => <Impact />, nav: 'partner' },
  about: { label: tx('কীভাবে কাজ করে', 'How it works'), icon: <Info size={18} />, el: () => <About />, nav: 'partner' },
}

function readRoute() {
  const k = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  return k in ROUTES ? k : 'home'
}

function Shell() {
  const { lang, setLang, t, tx: x } = useLang()
  const [route, setRoute] = useState(readRoute)
  const [hash, setHash] = useState(window.location.hash)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const on = () => { setRoute(readRoute()); setHash(window.location.hash); setMenu(false); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const keys = Object.keys(ROUTES)
  const active = route === 'result' || route === 'report' ? 'scan' : route
  const link = (k: string, cls = '') => (
    <a key={k} href={`#/${k}`} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm whitespace-nowrap ${active === k ? 'bg-paddy-900 text-white' : 'text-stone-700 hover:bg-paddy-100'} ${cls}`}>
      {ROUTES[k].icon}{t(ROUTES[k].label)}
    </a>
  )

  return (
    <div className={`min-h-screen flex flex-col overflow-x-hidden ${lang === 'bn' ? 'bn' : ''}`}>
      <div className="print:hidden bg-paddy-900 text-paddy-100 text-[12px] sm:text-xs text-center px-3 py-1.5">
        {x('রাউন্ড ১ প্রোটোটাইপ · সব ফলাফল নমুনা, এখনো আসল AI মডেল যুক্ত হয়নি (মডেল তৈরি হবে ১১-২০ ডিসেম্বর)', 'Round 1 static prototype · all results are sample data, not a live AI model (model is built 11-20 Dec)')}
      </div>
      <header className="print:hidden sticky top-0 z-30 bg-cream/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
          <a href="#/home" className="flex items-center gap-2 shrink-0">
            <span className="grid place-items-center size-9 rounded-xl bg-paddy-900 text-straw"><Leaf size={20} /></span>
            <span className="leading-tight"><b className="text-paddy-900 font-display">AgroLeaf AI</b><br /><span className="text-[11px] text-stone-500">{x('ধানপাতার রোগ, সহজ বাংলায়', 'Rice leaf help, in Bangla')}</span></span>
          </a>
          <nav className="hidden lg:flex items-center gap-1 ml-4">
            {keys.filter((k) => ROUTES[k].nav === 'farmer').map((k) => link(k))}
          </nav>
          <nav className="hidden 2xl:flex items-center gap-1 border-l border-stone-300 pl-2">
            {keys.filter((k) => ROUTES[k].nav === 'partner').map((k) => link(k))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <div role="group" aria-label="Language" className="flex rounded-full border border-stone-300 bg-white p-0.5 text-sm">
              {(['bn', 'en'] as const).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                  className={`px-3 py-1 rounded-full ${lang === l ? 'bg-paddy-700 text-white' : 'text-stone-600'}`}>{l === 'bn' ? 'বাংলা' : 'EN'}</button>
              ))}
            </div>
            <button className="2xl:hidden p-2 rounded-lg hover:bg-paddy-100" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <div className="2xl:hidden border-t border-stone-200 bg-cream px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-1">
            {keys.filter((k) => ROUTES[k].nav).map((k) => link(k))}
          </div>
        )}
      </header>

      <main key={hash} className="flex-1 pb-24 lg:pb-0">{ROUTES[route].el()}</main>

      <footer className="print:hidden border-t border-stone-200 bg-white/60 text-xs text-stone-500 py-6 px-4 text-center pb-28 lg:pb-6">
        <p className="max-w-3xl mx-auto">{x('এটি প্রাথমিক স্ক্রিনিং, চূড়ান্ত রোগ নির্ণয় নয়। আমরা কখনো কীটনাশকের নাম বা মাত্রা বলি না। জরুরি প্রয়োজনে কৃষি কল সেন্টার ১৬১২৩।', 'This is a first screening, not a final diagnosis. We never name pesticides or doses. For urgent help call Krishi Call Centre 16123.')}</p>
        <p className="mt-2">AgroLeaf AI · AETHERMIND 2026 · Agro / Agritech · SDG 2.3 · MIT · <a className="underline" href="https://github.com/jahidhasan75/AgroLeaf-AI">GitHub</a></p>
      </footer>

      {/* Mobile bottom bar */}
      <nav className="print:hidden lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-stone-200 grid grid-cols-5 text-[11px]">
        {['home', 'history', 'scan', 'library', 'weather'].map((k) => k === 'scan' ? (
          <a key={k} href="#/scan" className="-mt-6 mx-auto grid place-items-center size-16 rounded-full bg-paddy-700 text-white shadow-lg shadow-paddy-700/40 ring-4 ring-white" aria-label={t(ROUTES.scan.label)}><ScanLine size={28} /></a>
        ) : (
          <a key={k} href={`#/${k}`} className={`flex flex-col items-center gap-0.5 py-2 ${active === k ? 'text-paddy-700 font-semibold' : 'text-stone-500'}`}>{ROUTES[k].icon}{t(ROUTES[k].label).split(' ')[0]}</a>
        ))}
      </nav>
    </div>
  )
}

export default function App() {
  return <LangProvider><Shell /></LangProvider>
}
