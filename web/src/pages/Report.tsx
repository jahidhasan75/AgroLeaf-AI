import { Printer, ArrowLeft } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { OUTCOMES, useStore } from '../lib/store'
import { DISEASES } from '../data/diseases'
import { STAGES, STAGE_RISK, RISK_UI, type Stage } from '../data/extras'

// A one-page screening report a farmer can show an officer, a dealer or a UDC. Print = save as PDF.
export default function Report() {
  const { tx, t, num, lang } = useLang()
  const { current } = useStore()
  if (!current) {
    return <div className="max-w-xl mx-auto px-4 py-16 text-center text-stone-600">{tx('রিপোর্টের জন্য আগে একটা পাতা স্ক্যান করুন।', 'Scan a leaf first to make a report.')} <a className="underline" href="#/scan">{tx('স্ক্যান', 'Scan')}</a></div>
  }
  const o = OUTCOMES[current.key]
  const top = o.probs[0] ? DISEASES[o.probs[0].id] : null
  const stage = (localStorage.getItem('agroleaf.stage') as Stage) || 'tillering'
  const st = STAGES.find((s) => s.id === stage)!
  const tierTxt: Record<string, [string, string]> = {
    high: ['নিশ্চিত ফলাফল', 'Confident result'], top2: ['দুটি সম্ভাবনা', 'Two possibilities'], unsure: ['আমি নিশ্চিত নই', 'Not sure'],
    notRice: ['ধানের পাতা নয়', 'Not a rice leaf'], quality: ['ছবি ঝাপসা', 'Photo blurry'],
  }
  const when = new Date(current.at).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center print:hidden">
        <a href="#/result" className="inline-flex items-center gap-1 text-sm text-stone-600"><ArrowLeft size={16} />{tx('ফলাফলে ফিরুন', 'Back to result')}</a>
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-paddy-700 text-white px-4 py-2 text-sm font-semibold"><Printer size={16} />{tx('প্রিন্ট / PDF', 'Print / PDF')}</button>
      </div>

      <article className="mt-4 rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 print:border-0 print:p-0">
        <header className="flex justify-between items-start border-b border-stone-200 pb-4">
          <div><p className="font-display text-2xl font-bold text-paddy-900">AgroLeaf AI</p><p className="text-sm text-stone-500">{tx('ধানপাতা স্ক্রিনিং রিপোর্ট', 'Rice leaf screening report')}</p></div>
          <div className="text-right text-sm"><p className="font-semibold">{current.id}</p><p className="text-stone-500">{when}</p></div>
        </header>

        <div className="mt-5 grid sm:grid-cols-[180px_1fr] gap-5">
          <img src={current.img} alt="" className="w-full aspect-square object-cover rounded-2xl" />
          <dl className="text-sm grid grid-cols-[130px_1fr] gap-y-2">
            <dt className="text-stone-500">{tx('ফসল', 'Crop')}</dt><dd>{tx('ধান', 'Rice')}</dd>
            <dt className="text-stone-500">{tx('পর্যায়', 'Stage')}</dt><dd>{t(st.name)} ({t(st.days)})</dd>
            <dt className="text-stone-500">{tx('উত্তরের ধরন', 'Answer type')}</dt><dd className="font-semibold">{tx(...(tierTxt[o.tier]))}</dd>
            {o.probs.length > 0 && <><dt className="text-stone-500">{tx('সম্ভাবনা', 'Likelihood')}</dt><dd>{o.probs.map((p) => `${t(DISEASES[p.id].name)} ${num(p.p)}%`).join(' · ')}</dd></>}
            {o.tier === 'high' && o.sevPct !== undefined && <><dt className="text-stone-500">{tx('আক্রান্ত অংশ', 'Area affected')}</dt><dd>{num(o.sevPct)}% ({tx('নমুনা', 'sample')})</dd></>}
            {o.tier === 'high' && top && <><dt className="text-stone-500">{tx('পর্যায়ের ঝুঁকি', 'Stage risk')}</dt><dd>{t(RISK_UI[STAGE_RISK[top.id][stage]].label)}</dd></>}
          </dl>
        </div>

        {o.tier === 'high' && top && (
          <section className="mt-6 text-sm">
            <h2 className="font-bold text-paddy-900">{t(top.name)} · <span className="italic font-normal text-stone-500">{t(top.sci)}</span></h2>
            <p className="mt-1">{t(top.summary)}</p>
            <h3 className="mt-4 font-semibold">{tx('করণীয়', 'What to do')}</h3>
            <ol className="mt-1 list-decimal pl-5 space-y-1">
              <li><b>{tx('আজ', 'Today')}:</b> {t(top.plan.today)}</li>
              <li><b>{tx('এই সপ্তাহে', 'This week')}:</b> {t(top.plan.week)}</li>
              <li><b>{tx('৭ দিন পর', 'Day 7')}:</b> {t(top.plan.day7)}</li>
              <li><b>{tx('কখন কল করবেন', 'When to call')}:</b> {t(top.expert)}</li>
            </ol>
            <h3 className="mt-4 font-semibold">{tx('প্রতিরোধ', 'Prevention')}</h3>
            <ul className="mt-1 list-disc pl-5 space-y-1">{top.prevention.map((p, i) => <li key={i}>{t(p)}</li>)}</ul>
          </section>
        )}
        {o.tier !== 'high' && (
          <p className="mt-6 rounded-2xl bg-sky-50 border border-sky-200 p-4 text-sm">{tx('অ্যাপ নিশ্চিত নয়। এই রিপোর্ট নিয়ে উপসহকারী কৃষি কর্মকর্তার কাছে যান বা ১৬১২৩-এ কল করে কেস নম্বর বলুন।', 'The app is not sure. Take this report to your agriculture officer, or call 16123 and give the case number.')}</p>
        )}

        <footer className="mt-8 border-t border-stone-200 pt-3 text-xs text-stone-500 space-y-1">
          <p>{tx('এটি প্রাথমিক স্ক্রিনিং, চূড়ান্ত রোগ নির্ণয় নয়। আমরা কোনো কীটনাশকের নাম বা মাত্রা বলি না। কৃষি কল সেন্টার: ১৬১২৩।', 'A first screening, not a final diagnosis. We never name pesticides or doses. Krishi Call Centre: 16123.')}</p>
          <p>{tx('রাউন্ড ১ প্রোটোটাইপ: ফলাফল নমুনা ডেটা।', 'Round 1 prototype: results are sample data.')} {top ? `${tx('তথ্যসূত্র', 'Source')}: ${top.source}` : ''}</p>
        </footer>
      </article>
    </div>
  )
}
