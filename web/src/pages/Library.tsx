import { useState } from 'react'
import { BookOpen, ChevronDown, MessageCircleQuestion, Search } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { DISEASES, type ClassId } from '../data/diseases'
import { FAQ, LOOKALIKE } from '../data/extras'

const IDS: ClassId[] = ['blast', 'brown_spot', 'leaf_smut', 'sheath_blight', 'tungro', 'healthy']
const SEV = { high: ['bg-red-100 text-red-800', 'দ্রুত ব্যবস্থা', 'Act fast'], moderate: ['bg-amber-100 text-amber-800', 'মাঝারি', 'Moderate'], none: ['bg-green-100 text-green-800', 'চিন্তা নেই', 'No concern'] } as const

export default function Library() {
  const { tx, t } = useLang()
  const [open, setOpen] = useState<ClassId | null>('blast')
  const [q, setQ] = useState('')
  const [faq, setFaq] = useState<number | null>(null)
  const query = q.trim().toLowerCase()
  const ids = IDS.filter((id) => !query || [DISEASES[id].name.bn, DISEASES[id].name.en, ...DISEASES[id].symptoms.flatMap((s) => [s.bn, s.en])].join(' ').toLowerCase().includes(query))

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-10">
      <section>
        <h1 className="text-3xl font-bold text-paddy-900 flex items-center gap-2"><BookOpen />{tx('রোগের তথ্যভান্ডার', 'Disease library')}</h1>
        <p className="mt-1 text-stone-600">{tx('৬টি অবস্থার লক্ষণ, কারণ, প্রতিরোধ আর কাছাকাছি দেখতে রোগের পার্থক্য। স্ক্যান ছাড়াই পড়া যায়।', 'Symptoms, causes, prevention and how to tell look-alikes apart, for all 6 conditions. Readable without a scan.')}</p>
        <label className="mt-4 flex items-center gap-2 rounded-2xl bg-white border border-stone-300 px-3 py-2.5 max-w-md">
          <Search size={18} className="text-stone-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('লক্ষণ লিখুন, যেমন: হলুদ, কালো দাগ', 'Type a symptom, e.g. yellow, black spots')} className="flex-1 outline-none bg-transparent text-sm" />
        </label>

        <div className="mt-4 space-y-3">
          {ids.length === 0 && <p className="text-sm text-stone-500">{tx('কিছু পাওয়া যায়নি। "নিশ্চিত নই" হলে কর্মকর্তা বা ১৬১২৩।', 'Nothing found. When unsure, ask an officer or 16123.')}</p>}
          {ids.map((id) => {
            const x = DISEASES[id]
            const la = LOOKALIKE[id]
            const isOpen = open === id
            return (
              <div key={id} className="rounded-3xl bg-white border border-stone-200 overflow-hidden">
                <button onClick={() => setOpen(isOpen ? null : id)} aria-expanded={isOpen} className="w-full flex items-center gap-4 p-4 text-left">
                  <img src={`/samples/${id}.jpg`} alt="" className="size-16 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-lg">{t(x.name)}</p>
                    <p className="text-xs text-stone-500 italic truncate">{t(x.sci)}</p>
                  </div>
                  <span className={`text-xs rounded-full px-2 py-1 ${SEV[x.severity][0]}`}>{tx(SEV[x.severity][1], SEV[x.severity][2])}</span>
                  <ChevronDown className={`transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="pop px-4 pb-5 grid md:grid-cols-3 gap-4 text-sm">
                    {([['symptoms', tx('লক্ষণ', 'Symptoms')], ['causes', tx('কারণ', 'Causes')], ['prevention', tx('প্রতিরোধ', 'Prevention')]] as const).map(([k, h]) => (
                      <div key={k} className="rounded-2xl bg-paddy-50 p-3"><p className="font-semibold">{h}</p><ul className="mt-1 list-disc pl-4 space-y-1">{x[k].map((s, i) => <li key={i}>{t(s)}</li>)}</ul></div>
                    ))}
                    {la && (
                      <div className="md:col-span-3 rounded-2xl border border-amber-200 bg-amber-50 p-3">
                        <b>{tx('কাছাকাছি দেখতে', 'Looks like')}: {t(DISEASES[la.other].name)}</b> · {t(la.tell)}
                      </div>
                    )}
                    <p className="md:col-span-3 text-stone-600"><b>{tx('কখন সাহায্য চাইবেন', 'When to get help')}:</b> {t(x.expert)} <span className="text-xs text-stone-400">· {x.source}</span></p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-xs text-stone-500">{tx('পাতাপোড়া (BLB) সহ অন্যান্য রোগ এখনো তালিকায় নেই; সেসব ছবিতে অ্যাপ "নিশ্চিত নই" বলবে। পরিকল্পিত: পুরো তথ্যভান্ডার ফোনে সংরক্ষিত থাকবে, ইন্টারনেট ছাড়াও পড়া যাবে।', 'Bacterial leaf blight and other diseases are not covered yet; the app answers "not sure" for them. Planned: the whole library stored on the phone for offline reading.')}</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-paddy-900 flex items-center gap-2"><MessageCircleQuestion />{tx('কৃষকের সাধারণ প্রশ্ন', 'Common farmer questions')}</h2>
        <p className="text-sm text-stone-600">{tx('টিমের লেখা উত্তর, কৃষি কর্মকর্তার সাথে যাচাই করা হবে।', 'Answers written by the team, to be checked with an agriculture officer.')}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {FAQ.map((f, i) => (
            <button key={i} onClick={() => setFaq(faq === i ? null : i)} aria-pressed={faq === i}
              className={`rounded-full border px-4 py-2 text-sm ${faq === i ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-300'}`}>{t(f.q)}</button>
          ))}
        </div>
        {faq !== null && (
          <div className="pop mt-4 rounded-3xl bg-white border border-paddy-200 p-5" key={faq}>
            <span className="text-xs rounded-full bg-paddy-100 text-paddy-900 px-2 py-0.5">{t(FAQ[faq].tag)}</span>
            <p className="mt-2 font-semibold">{t(FAQ[faq].q)}</p>
            <p className="mt-1 text-stone-700">{t(FAQ[faq].a)}</p>
          </div>
        )}
      </section>
    </div>
  )
}
