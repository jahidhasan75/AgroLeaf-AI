import { useEffect, useState } from 'react'
import { Leaf, Menu, X } from 'lucide-react'
import Home from './pages/Home'
import Farmer from './pages/Farmer'
import Officer from './pages/Officer'
import Trends from './pages/Trends'
import Business from './pages/Business'
import About from './pages/About'

const ROUTES = {
  home: { label: 'Overview', el: <Home /> },
  app: { label: 'Farmer app', el: <Farmer /> },
  officer: { label: 'Officer console', el: <Officer /> },
  trends: { label: 'Disease trends', el: <Trends /> },
  business: { label: 'Business model', el: <Business /> },
  about: { label: 'How it works', el: <About /> },
} as const
type RouteKey = keyof typeof ROUTES

function readRoute(): RouteKey {
  const key = window.location.hash.replace('#/', '') as RouteKey
  return key in ROUTES ? key : 'home'
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(readRoute)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onHash = () => { setRoute(readRoute()); setOpen(false); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-straw/90 text-paddy-900 text-xs sm:text-sm text-center px-3 py-1.5">
        Round 1 static prototype · all results and numbers shown are <b>sample data</b>, not a live AI model
      </div>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-stone-200">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 h-14">
          <a href="#/home" className="flex items-center gap-2 font-semibold text-paddy-900">
            <span className="grid place-items-center size-8 rounded-lg bg-paddy-900 text-green-300"><Leaf size={18} /></span>
            AgroLeaf AI
          </a>
          <div className="hidden md:flex gap-1">
            {(Object.keys(ROUTES) as RouteKey[]).map((k) => (
              <a key={k} href={`#/${k}`}
                className={`px-3 py-1.5 rounded-md text-sm ${route === k ? 'bg-paddy-100 text-paddy-900 font-medium' : 'text-stone-600 hover:bg-stone-100'}`}>
                {ROUTES[k].label}
              </a>
            ))}
          </div>
          <button className="md:hidden p-2" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && (
          <div className="md:hidden border-t border-stone-200 bg-white px-4 py-2 flex flex-col">
            {(Object.keys(ROUTES) as RouteKey[]).map((k) => (
              <a key={k} href={`#/${k}`} className={`py-2 ${route === k ? 'font-semibold text-paddy-700' : ''}`}>{ROUTES[k].label}</a>
            ))}
          </div>
        )}
      </header>
      <main className="flex-1">{ROUTES[route].el}</main>
      <footer className="border-t border-stone-200 text-xs text-stone-500 py-6 text-center px-4">
        AgroLeaf AI · AETHERMIND 2026 (BRAC University Computer Club) · Agro / Agritech · SDG 2.3 & 2.4 · MIT licence
        <br />No pesticide names or doses are ever shown. For urgent help call Krishi Call Centre <b>16123</b>.
      </footer>
    </div>
  )
}
