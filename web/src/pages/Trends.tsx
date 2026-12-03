import { useLang } from '../lib/i18n'
import { useState } from 'react'

// SIMULATED numbers for the Round 1 mockup. Real counts come only from consented, anonymised pilot data.
const DATA: Record<string, { district: string; blast: number; blight: number; brown: number }[]> = {
  'Aman 2026': [
    { district: 'Mymensingh', blast: 42, blight: 61, brown: 25 },
    { district: 'Rangpur', blast: 18, blight: 47, brown: 30 },
    { district: 'Sylhet', blast: 55, blight: 22, brown: 14 },
    { district: 'Barishal', blast: 12, blight: 58, brown: 19 },
    { district: 'Rajshahi', blast: 27, blight: 16, brown: 33 },
  ],
  'Boro 2027 (sample)': [
    { district: 'Mymensingh', blast: 60, blight: 20, brown: 22 },
    { district: 'Rangpur', blast: 35, blight: 14, brown: 28 },
    { district: 'Sylhet', blast: 48, blight: 12, brown: 10 },
    { district: 'Barishal', blast: 15, blight: 25, brown: 12 },
    { district: 'Rajshahi', blast: 30, blight: 10, brown: 26 },
  ],
}
const SERIES = [
  { k: 'blast', name: { bn: 'ব্লাস্ট', en: 'Leaf blast' }, c: 'bg-amber-700' },
  { k: 'blight', name: { bn: 'খোলপোড়া', en: 'Sheath blight' }, c: 'bg-yellow-500' },
  { k: 'brown', name: { bn: 'বাদামি দাগ', en: 'Brown spot' }, c: 'bg-paddy-500' },
] as const
const DIST_BN: Record<string, string> = { Mymensingh: 'ময়মনসিংহ', Rangpur: 'রংপুর', Sylhet: 'সিলেট', Barishal: 'বরিশাল', Rajshahi: 'রাজশাহী' }
const SEASON_BN: Record<string, string> = { 'Aman 2026': 'আমন ২০২৬', 'Boro 2027 (sample)': 'বোরো ২০২৭ (নমুনা)' }

export default function Trends() {
  const { tx, t, num } = useLang()
  const [season, setSeason] = useState(Object.keys(DATA)[0])
  const rows = DATA[season]
  const max = Math.max(...rows.map((r) => r.blast + r.blight + r.brown))

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <p className="text-sm font-medium text-paddy-700 uppercase tracking-wide">{tx('রোগের প্রবণতা ড্যাশবোর্ড · প্রতিষ্ঠানের জন্য ডেটা সেবা', 'Disease trend dashboard · data service for institutions')}</p>
      <h1 className="text-3xl font-bold mt-1 text-paddy-900">{tx('এই সপ্তাহে কোথায় রোগ বাড়ছে?', 'Where is disease rising this week?')}</h1>
      <p className="mt-2 text-stone-600 max-w-3xl">
        {tx('কৃষি সম্প্রসারণ অধিদপ্তর (DAE), ব্রি (BRRI), এনজিও ও শস্য বীমার জন্য জেলাভিত্তিক, নামহীন কেসের হিসাব। কোনো জেলায় অন্তত ১০টি কেস হলেই দেখানো হয়, তাই কোনো কৃষককে আলাদা করে চেনা যায় না।', 'Anonymised, district-level counts of screened cases for DAE, BRRI, NGOs and crop insurers. A district is shown only when it has at least 10 cases, so no single farmer can be identified.')}
      </p>
      <p className="mt-3 inline-block text-xs rounded-full bg-straw/60 px-3 py-1 text-paddy-900">{tx('প্রোটোটাইপের নমুনা ডেটা', 'Simulated data for the prototype')}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {Object.keys(DATA).map((s) => (
          <button key={s} onClick={() => setSeason(s)}
            className={`rounded-full px-4 py-1.5 text-sm border ${s === season ? 'bg-paddy-700 text-white border-paddy-700' : 'bg-white border-stone-300'}`}>{tx(SEASON_BN[s], s)}</button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-white border border-stone-200 p-6">
        <div className="flex flex-wrap gap-4 text-sm mb-5">
          {SERIES.map((s) => <span key={s.k} className="flex items-center gap-2"><span className={`size-3 rounded ${s.c}`} />{t(s.name)}</span>)}
        </div>
        <div className="space-y-4">
          {rows.map((r) => (
            <div key={r.district} className="grid grid-cols-[110px_1fr_48px] items-center gap-3 text-sm">
              <span className="font-medium">{tx(DIST_BN[r.district], r.district)}</span>
              <div className="flex h-6 rounded overflow-hidden bg-stone-100">
                {SERIES.map((s) => (
                  <div key={s.k} className={s.c} style={{ width: `${(r[s.k] / max) * 100}%` }} title={`${t(s.name)}: ${num(r[s.k])}`} />
                ))}
              </div>
              <span className="text-right tabular-nums">{num(r.blast + r.blight + r.brown)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4 text-sm">
        {[
          [tx('সতর্কতার নিয়ম (পরিকল্পিত)', 'Alert rule (planned)'), tx('কোনো জেলায় সাপ্তাহিক ব্লাস্ট কেস ৪ সপ্তাহের গড়ের দ্বিগুণ হলে উপজেলা কর্মকর্তাকে জানানো হবে।', 'Flag a district when weekly blast cases double versus its 4-week average, then notify the upazila officer.')],
          [tx('কে টাকা দেয়', 'Who pays'), tx('NGO, শস্য বীমা ও গবেষণা প্রতিষ্ঠানের সাবস্ক্রিপশন; পাইলটে DAE-র জন্য বিনামূল্যে।', 'Institutional subscription for NGOs, agri-insurers and research partners; free for DAE during the pilot.')],
          [tx('গোপনীয়তা', 'Privacy'), tx('নাম, ফোন নম্বর বা GPS নেই। সবচেয়ে ছোট একক উপজেলা। প্রতি কেসে কৃষকের সম্মতি।', 'No names, phone numbers or GPS points. Upazila is the smallest unit. Farmers opt in per case.')],
        ].map(([h, p]) => (
          <div key={h} className="rounded-2xl bg-paddy-50 p-5"><p className="font-semibold">{h}</p><p className="mt-1 text-stone-600">{p}</p></div>
        ))}
      </div>
    </div>
  )
}
