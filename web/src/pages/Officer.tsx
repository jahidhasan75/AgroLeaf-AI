import { useEffect, useState } from 'react'
import { CheckCircle2, Clock, MapPin, MessageSquare, RotateCcw } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { OUTCOMES, PLACE_BN, noteIn, store, useStore } from '../lib/store'
import { DISEASES } from '../data/diseases'

const LABELS = ['Leaf blast', 'Brown spot', 'Leaf smut', 'Sheath blight', 'Tungro', 'Healthy', 'Field visit needed']
const LABEL_BN: Record<string, string> = { 'Leaf blast': 'ব্লাস্ট রোগ', 'Brown spot': 'বাদামি দাগ রোগ', 'Leaf smut': 'পাতার স্মাট', 'Sheath blight': 'খোলপোড়া রোগ', Tungro: 'টুংরো রোগ', Healthy: 'সুস্থ', 'Field visit needed': 'জমি দেখা দরকার' }

export default function Officer() {
  const { tx, t, num, lang } = useLang()
  const { cases } = useStore()
  const [selId, setSelId] = useState<string | null>(null)
  const sel = cases.find((c) => c.id === selId) ?? cases[0]
  const [label, setLabel] = useState(LABELS[4])
  const DEF_BN = 'জমিতে পানি ধরে রাখুন। আক্রান্ত গাছ আলাদা করুন। কাল সকালে জমি দেখতে আসব।'
  const [text, setText] = useState(() => noteIn(DEF_BN, lang))
  useEffect(() => { setText((cur) => (cur === DEF_BN || cur === noteIn(DEF_BN, 'en') ? noteIn(DEF_BN, lang) : cur)) }, [lang])
  const ago = (ms: number) => {
    const m = Math.round((Date.now() - ms) / 60000)
    return m < 60 ? tx(`${num(m)} মিনিট আগে`, `${m} min ago`) : tx(`${num(Math.round(m / 60))} ঘণ্টা আগে`, `${Math.round(m / 60)} h ago`)
  }
  const open = cases.filter((c) => !c.reply).length

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <p className="text-sm font-semibold text-paddy-700 uppercase tracking-wide">{tx('কর্মকর্তা কনসোল · কৃষি সম্প্রসারণ অধিদপ্তর ও এনজিওর জন্য', 'Officer console · for DAE / NGOs')}</p>
      <h1 className="text-3xl font-bold text-paddy-900 mt-1">{tx('অনিশ্চিত কেস, আপনার উত্তরের অপেক্ষায়', 'Doubtful cases, ready to answer')}</h1>
      <p className="mt-2 text-stone-600 max-w-3xl">{tx('অ্যাপ নিশ্চিত না হলে কৃষক সম্মতি দিয়ে কেস পাঠান। কর্মকর্তা ছবি, অ্যাপের ধারণা আর কৃষকের নোট দেখে বাংলায় উত্তর দেন। প্রতিটা উত্তর যাচাই করা ট্রেনিং ডেটা হয়, তাই মডেল যেখানে দুর্বল, সেখানেই আরও শেখে।', 'When the app is not sure, the farmer sends the case with consent. The officer sees the photo, what the app thought and the note, and replies in Bangla. Each answer becomes reviewed training data.')}</p>

      <div className="mt-5 grid grid-cols-3 gap-3 max-w-xl text-center">
        {[[open, tx('অপেক্ষমাণ', 'Open')], [cases.length - open, tx('উত্তর দেওয়া', 'Answered')], [cases.length, tx('মোট কেস', 'Total')]].map(([n, l]) => (
          <div key={l as string} className="rounded-2xl bg-white border border-stone-200 p-3"><p className="text-2xl font-bold text-paddy-700">{num(n as number)}</p><p className="text-xs text-stone-500">{l as string}</p></div>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-[340px_1fr] gap-6">
        <div className="space-y-3">
          {cases.map((c) => (
            <button key={c.id} onClick={() => setSelId(c.id)}
              className={`w-full text-left rounded-2xl border p-3 flex gap-3 bg-white ${sel?.id === c.id ? 'border-paddy-500 ring-2 ring-paddy-100' : 'border-stone-200'}`}>
              <img src={c.img} alt="" className="size-16 rounded-xl object-cover shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold flex items-center gap-2">{c.id}{c.reply ? <CheckCircle2 size={14} className="text-green-600" /> : <span className="size-2 rounded-full bg-amber-500" />}{c.scanId && <span className="text-[10px] rounded bg-straw/60 px-1.5">{tx('নতুন', 'new')}</span>}</p>
                <p className="text-xs text-stone-500 truncate">{tx(PLACE_BN[c.place] ?? c.place, c.place)}</p>
                <p className="text-xs text-stone-500 flex items-center gap-1"><Clock size={12} />{ago(c.at)}</p>
              </div>
            </button>
          ))}
          <button onClick={() => store.reset()} className="text-xs text-stone-500 inline-flex items-center gap-1"><RotateCcw size={12} />{tx('ডেমো রিসেট', 'Reset demo')}</button>
        </div>

        {sel && (
          <div className="rounded-3xl bg-white border border-stone-200 p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <img src={sel.img} alt="" className="w-full aspect-square object-cover rounded-2xl" />
              <dl className="text-sm space-y-3">
                <div><dt className="text-stone-500">{tx('কেস', 'Case')}</dt><dd className="font-semibold">{sel.id}</dd></div>
                <div><dt className="text-stone-500">{tx('এলাকা (শুধু উপজেলা)', 'Location (upazila only)')}</dt><dd className="flex items-center gap-1"><MapPin size={14} />{tx(PLACE_BN[sel.place] ?? sel.place, sel.place)}</dd></div>
                <div><dt className="text-stone-500">{tx('অ্যাপ যা বলেছে', 'What the app said')}</dt>
                  <dd>{OUTCOMES[sel.key].probs.map((p) => `${t(DISEASES[p.id].name)} ${num(p.p)}%`).join(' · ')}</dd></div>
                <div><dt className="text-stone-500">{tx('কৃষকের নোট', "Farmer's note")}</dt><dd className="flex items-start gap-1"><MessageSquare size={14} className="mt-1" />{noteIn(sel.note, lang)}</dd></div>
              </dl>
            </div>
            {sel.reply ? (
              <div className="mt-6 rounded-2xl bg-green-50 border border-green-200 p-4 text-sm">
                <p className="font-semibold">{tx('উত্তর দেওয়া হয়েছে', 'Answered')}: {tx(LABEL_BN[sel.reply.label] ?? sel.reply.label, sel.reply.label)}</p>
                <p className="mt-1">{noteIn(sel.reply.text, lang)}</p>
                <p className="mt-2 text-xs text-stone-500">{tx('কৃষক অ্যাপে পাবেন, নম্বর দিলে SMS-এও (ডেমো: কৃষকের ইতিহাস পেজে দেখুন)।', 'The farmer sees it in the app, and by SMS if they added a number (demo: see the History page).')}</p>
              </div>
            ) : (
              <div className="mt-6 grid gap-3">
                <label className="text-sm font-medium">{tx('আপনার রোগ নির্ণয়', 'Your diagnosis')}
                  <select value={label} onChange={(e) => setLabel(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-300 p-2.5">{LABELS.map((l) => <option key={l} value={l}>{tx(LABEL_BN[l], l)}</option>)}</select>
                </label>
                <label className="text-sm font-medium">{tx('কৃষককে উত্তর', 'Reply to farmer')}
                  <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-300 p-2.5 text-sm" />
                </label>
                <button onClick={() => store.reply(sel.id, label, text)} className="justify-self-start rounded-xl bg-paddy-700 text-white px-5 py-2.5 text-sm font-semibold">{tx('উত্তর পাঠান', 'Send reply')}</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
