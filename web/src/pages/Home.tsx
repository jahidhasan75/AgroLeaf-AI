import { ArrowRight, Ban, BrainCircuit, Phone, ShieldCheck, Smartphone, Users } from 'lucide-react'
import LeafArt from '../components/LeafArt'

const FACTS = [
  { n: '~41 Mt', l: 'rice produced in FY2023-24', s: 'BBS, via The Daily Star' },
  { n: 'up to 80%', l: 'field loss in local blast outbreaks', s: 'BRRI, via TBS News' },
  { n: '~1 : 1,200', l: 'field officers to farm households (our estimate)', s: 'DAE staff counts + BBS census' },
  { n: '92,094', l: 'calls to Krishi Call Centre 16123 in one year', s: 'BSS, Jul 2025 - Jun 2026' },
]

const PILLARS = [
  { icon: <Ban />, h: 'Rejects bad input', p: 'Non-rice, blurry or dark photos are stopped before any diagnosis, with a Bangla tip to retake.' },
  { icon: <BrainCircuit />, h: 'Calibrated answer', p: 'Six rice leaf conditions with calibrated confidence: one answer, two options, or "I am not sure".' },
  { icon: <Phone />, h: 'Routes to humans', p: 'Uncertain cases go to an agriculture officer or 16123 with a ready case summary, never to a guess.' },
  { icon: <Smartphone />, h: 'Built for the field', p: 'Bangla text and voice, big buttons, on-device model so it works on low-end phones and weak networks.' },
]

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-paddy-900 to-paddy-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-green-300 text-sm font-medium tracking-wide uppercase">AETHERMIND 2026 · Agro / Agritech · SDG 2.3</p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">The rice doctor that knows when it is not sure.</h1>
            <p className="mt-5 text-lg text-green-50/90">
              AgroLeaf AI checks a photo of a rice leaf in Bangla, gives the farmer a clear next step, and hands uncertain
              cases to a real expert instead of guessing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#/app" className="rounded-xl bg-straw text-paddy-900 font-semibold px-5 py-3 flex items-center gap-2">Try the farmer app <ArrowRight size={18} /></a>
              <a href="#/business" className="rounded-xl border border-white/40 px-5 py-3">See the business model</a>
            </div>
          </div>
          <div className="bn rounded-3xl bg-white/10 p-5 backdrop-blur">
            <LeafArt kind="blast" className="w-full rounded-2xl" />
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-xl bg-green-500/25 p-3">নিশ্চিত<br /><span className="text-xs opacity-80">Confident</span></div>
              <div className="rounded-xl bg-amber-400/25 p-3">দুটি সম্ভাবনা<br /><span className="text-xs opacity-80">Top-2 + retake</span></div>
              <div className="rounded-xl bg-sky-400/25 p-3">নিশ্চিত নই<br /><span className="text-xs opacity-80">Ask expert / 16123</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-paddy-900">The problem in Bangladesh</h2>
        <p className="mt-2 text-stone-600 max-w-3xl">
          Rice covers most of Bangladesh's cropland. When blast or blight appears, a farmer needs an answer in days, but
          there is roughly one field officer for over a thousand farm households. Farmers ask the local input dealer, who
          often sells a chemical. Existing apps always return an answer, even for a banana leaf or a blurry photo, which
          teaches farmers not to trust them.
        </p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FACTS.map((f) => (
            <div key={f.l} className="rounded-2xl bg-white border border-stone-200 p-5">
              <p className="text-3xl font-bold text-paddy-700">{f.n}</p>
              <p className="mt-1 text-sm text-stone-700">{f.l}</p>
              <p className="mt-2 text-xs text-stone-400">{f.s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold text-paddy-900">Our answer: a trust stack, not just a classifier</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((p) => (
              <div key={p.h} className="rounded-2xl bg-paddy-50 p-5">
                <div className="text-paddy-700">{p.icon}</div>
                <h3 className="mt-3 font-semibold">{p.h}</h3>
                <p className="mt-1 text-sm text-stone-600">{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-3 gap-5">
        {[
          { icon: <Users />, h: 'Farmers (free)', p: 'Smallholder rice farmers and their phone-using family members.', href: '#/app' },
          { icon: <ShieldCheck />, h: 'Officers and NGOs', p: 'DAE field officers, NGO field staff and UDC entrepreneurs review escalated cases.', href: '#/officer' },
          { icon: <BrainCircuit />, h: 'Planners', p: 'DAE, BRRI and insurers see anonymised district-level disease trends.', href: '#/trends' },
        ].map((c) => (
          <a key={c.h} href={c.href} className="rounded-2xl border border-stone-200 bg-white p-6 hover:border-paddy-500">
            <div className="text-paddy-700">{c.icon}</div>
            <h3 className="mt-3 font-semibold">{c.h}</h3>
            <p className="mt-1 text-sm text-stone-600">{c.p}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm text-paddy-700">Open <ArrowRight size={14} /></span>
          </a>
        ))}
      </section>
    </div>
  )
}
