import { MessageCircle, Trash2, TrendingDown } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { OUTCOMES, noteIn, store, useStore, type Scan } from '../lib/store'
import { DISEASES } from '../data/diseases'

export default function History() {
  const { tx, t, num, lang } = useLang()
  const { history, cases } = useStore()
  const myCases = cases.filter((c) => c.scanId)
  const date = (ms: number) => new Date(ms).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short' })

  const label = (s: Scan) => {
    const o = OUTCOMES[s.key]
    if (o.tier === 'notRice') return tx('ধানের পাতা নয়', 'Not a rice leaf')
    if (o.tier === 'quality') return tx('ঝাপসা ছবি', 'Blurry photo')
    if (o.tier === 'unsure') return tx('নিশ্চিত নই', 'Not sure')
    if (o.tier === 'top2') return `${t(DISEASES[o.probs[0].id].name)} / ${t(DISEASES[o.probs[1].id].name)}`
    return `${t(DISEASES[o.probs[0].id].name)} · ${num(o.probs[0].p)}%`
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-paddy-900">{tx('আগের পরীক্ষা', 'Past checks')}</h1>
          <p className="text-stone-600 text-sm">{tx('সব তথ্য শুধু আপনার ফোনে থাকে।', 'Everything stays on your phone.')}</p>
        </div>
        {history.length > 0 && (
          <button onClick={() => store.clearHistory()} className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-red-700"><Trash2 size={16} />{tx('সব মুছুন', 'Delete all')}</button>
        )}
      </div>

      {myCases.length > 0 && (
        <section>
          <h2 className="font-semibold text-paddy-900">{tx('কর্মকর্তার কাছে পাঠানো কেস', 'Cases sent to an officer')}</h2>
          <div className="mt-3 space-y-3">
            {myCases.map((c) => (
              <div key={c.id} className="rounded-2xl bg-white border border-stone-200 p-4 flex gap-4">
                <img src={c.img} alt="" className="size-16 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">{c.id} · <span className="text-sm font-normal text-stone-500">{date(c.at)}</span></p>
                  {c.reply ? (
                    <div className="pop mt-1 rounded-xl bg-paddy-50 p-3 text-sm">
                      <p className="flex items-center gap-1.5 font-semibold text-paddy-900"><MessageCircle size={16} />{tx('কর্মকর্তা:', 'Officer:')} {lang === 'bn' ? ({ 'Leaf blast': 'ব্লাস্ট রোগ', 'Brown spot': 'বাদামি দাগ রোগ', 'Leaf smut': 'পাতার স্মাট', 'Sheath blight': 'খোলপোড়া রোগ', Tungro: 'টুংরো রোগ', Healthy: 'সুস্থ', 'Field visit needed': 'জমি দেখা দরকার' } as Record<string, string>)[c.reply.label] ?? c.reply.label : c.reply.label}</p>
                      <p className="mt-1">{noteIn(c.reply.text, lang)}</p>
                    </div>
                  ) : <p className="text-sm text-amber-700 mt-1">{tx('উত্তরের অপেক্ষায়…', 'Waiting for a reply…')}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Progress compare: same field, day 0 vs day 7 */}
      <section className="rounded-3xl bg-white border border-stone-200 p-5">
        <h2 className="font-semibold text-paddy-900 flex items-center gap-2"><TrendingDown size={18} />{tx('একই জমি, ৭ দিনের তুলনা (নমুনা)', 'Same field, 7-day comparison (sample)')}</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <div><img src="/samples/brown_spot.jpg" alt="" className="aspect-[4/3] w-full rounded-xl object-cover" /><p className="mt-1">{tx('দিন ০: বাদামি দাগ ৮৮%, মাঝারি অংশে', 'Day 0: brown spot 88%, medium area')}</p></div>
          <div><img src="/samples/healthy.jpg" alt="" className="aspect-[4/3] w-full rounded-xl object-cover" /><p className="mt-1">{tx('দিন ৭: নতুন পাতায় দাগ নেই', 'Day 7: no spots on new leaves')}</p></div>
        </div>
        <p className="mt-2 text-xs text-stone-500">{tx('পরিকল্পিত ফিচার: একই জমির পরপর স্ক্যান মিলিয়ে উন্নতি বা অবনতি দেখানো।', 'Planned feature: match repeat scans of the same field to show progress.')}</p>
      </section>

      <section>
        <h2 className="font-semibold text-paddy-900">{tx('সব স্ক্যান', 'All scans')}</h2>
        {history.length === 0 ? (
          <p className="mt-3 text-sm text-stone-500">{tx('কোনো স্ক্যান নেই।', 'No scans yet.')} <a className="underline" href="#/scan">{tx('স্ক্যান করুন', 'Scan a leaf')}</a></p>
        ) : (
          <div className="mt-3 grid sm:grid-cols-2 gap-3">
            {history.map((s) => (
              <button key={s.id} onClick={() => { store.startScan(s.img, s.key, s.uploaded); window.location.hash = '#/result' }}
                className="text-left rounded-2xl bg-white border border-stone-200 p-3 flex gap-3 items-center hover:border-paddy-500">
                <img src={s.img} alt="" className="size-16 rounded-xl object-cover" />
                <div className="min-w-0"><p className="font-medium truncate">{label(s)}</p><p className="text-xs text-stone-500">{date(s.at)} · {s.id}</p></div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
