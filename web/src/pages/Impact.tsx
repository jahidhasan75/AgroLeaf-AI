import { Activity, ArrowRight, Target } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'

// SDG impact measurement design. The live counters read this device's demo data only.
export default function Impact() {
  const { tx, num } = useLang()
  const { history, cases, feedback } = useStore()
  const answered = cases.filter((c) => c.reply)
  const hours = answered.map((c) => (c.reply!.at - c.at) / 3_600_000)
  const avgH = hours.length ? hours.reduce((a, b) => a + b, 0) / hours.length : 0
  const fb = Object.values(feedback)
  const right = fb.filter((f) => f === 'right').length

  const KPI = [
    [num(history.length), tx('স্ক্যান', 'scans')],
    [`${num(answered.length)}/${num(cases.length)}`, tx('কেসে কর্মকর্তার উত্তর', 'cases answered by an officer')],
    [hours.length ? `${num(avgH.toFixed(1))} ${tx('ঘণ্টা', 'h')}` : '-', tx('গড়ে উত্তর পেতে সময়', 'average time to an answer')],
    [fb.length ? `${num(Math.round((right / fb.length) * 100))}%` : '-', tx('কৃষক বলেছেন "মিলেছে"', 'farmers said "it matched"')],
  ]

  const ROWS: [string, string, string, string, string][] = [
    ['2.3', tx('রোগ দেখা থেকে পরামর্শ পেতে সময়', 'Time from first symptom to advice'), tx('~৭ দিন (কর্মকর্তার ভিজিটের অপেক্ষা)', '~7 days (waiting for an officer visit)'), tx('≤ ২ দিন', '≤ 2 days'), tx('অ্যাপের সময়চিহ্ন + পাইলট জরিপ', 'App timestamps + pilot survey')],
    ['2.3', tx('পাইলটে কৃষক', 'Farmers reached in the pilot'), '0', tx('১,০০০ (২ উপজেলা)', '1,000 (2 upazilas)'), tx('সক্রিয় ইউজার গণনা', 'Active-user count')],
    ['2.3', tx('নিশ্চিত উত্তরে বিশেষজ্ঞের সম্মতি', 'Expert agreement on confident answers'), tx('মাপা হয়নি', 'not measured'), '≥ 85%', tx('কর্মকর্তা দৈবচয়নে কেস যাচাই করবেন', 'Officers re-check a random sample')],
    ['2.4', tx('"নিশ্চিত নই" কেসে ৪৮ ঘণ্টায় বিশেষজ্ঞের উত্তর', '"Not sure" cases answered by an expert in 48 h'), tx('কোনো ব্যবস্থা নেই', 'no channel exists'), '≥ 90%', tx('কর্মকর্তা কনসোলের লগ', 'Officer console log')],
    ['2.4.1', tx('অপ্রয়োজনীয় কীটনাশক স্প্রে এড়ানো', 'Unneeded pesticide sprays avoided'), tx('মাপা হয়নি', 'not measured'), tx('≥ ২০% কৃষক', '≥ 20% of farmers'), tx('পাইলটের আগে-পরে জরিপ', 'Before / after pilot survey')],
  ]

  const CHAIN = [
    tx('ছবি তোলা', 'Photo'), tx('দ্রুত, সৎ উত্তর', 'Fast, honest answer'), tx('সঠিক ব্যবস্থা, কম ভুল স্প্রে', 'Right action, fewer wrong sprays'), tx('ফলন ও আয় রক্ষা', 'Yield and income protected'), 'SDG 2.3 · 2.4',
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      <section>
        <p className="text-sm font-semibold text-paddy-700 uppercase tracking-wide">{tx('জাতিসংঘ SDG · প্রভাব কীভাবে মাপব', 'UN SDG · how we measure impact')}</p>
        <h1 className="text-3xl font-bold mt-1 text-paddy-900">{tx('লক্ষ্য ২: ক্ষুধামুক্তি। টার্গেট ২.৩ ও ২.৪', 'Goal 2: Zero Hunger. Targets 2.3 and 2.4')}</h1>
        <p className="mt-2 text-stone-600 max-w-3xl">{tx('ক্ষুদ্র কৃষকের ফলন ও আয় রক্ষা (২.৩) এবং টেকসই, কম রাসায়নিকের চাষ (২.৪)। প্রতিটা লক্ষ্যের জন্য আজকের অবস্থা, পাইলটের লক্ষ্য আর মাপার উপায় ঠিক করা আছে।', 'Protecting smallholder yield and income (2.3) and sustainable farming with fewer chemicals (2.4). Each target has a baseline, a pilot target and a way to measure it.')}</p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-paddy-900">{tx('পরিবর্তনের পথ', 'Theory of change')}</h2>
        <div className="mt-4 flex flex-col md:flex-row md:items-center gap-2">
          {CHAIN.map((c, i) => (
            <div key={i} className="flex md:flex-1 items-center gap-2">
              <div className={`flex-1 rounded-2xl p-4 text-center text-sm font-medium ${i === CHAIN.length - 1 ? 'bg-paddy-900 text-white' : 'bg-white border border-stone-200'}`}>{c}</div>
              {i < CHAIN.length - 1 && <ArrowRight className="hidden md:block text-paddy-500 shrink-0" />}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-paddy-900 flex items-center gap-2"><Target size={20} />{tx('সূচক: আজ → পাইলটের লক্ষ্য (৯০ দিন)', 'Indicators: baseline → pilot target (90 days)')}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm bg-white rounded-2xl border border-stone-200">
            <thead className="bg-paddy-50 text-left"><tr>{[tx('SDG', 'SDG'), tx('সূচক', 'Indicator'), tx('আজ', 'Baseline'), tx('লক্ষ্য', 'Target'), tx('কীভাবে মাপব', 'How we measure')].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-stone-200">
              {ROWS.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={`p-3 ${j === 0 ? 'font-semibold text-paddy-700' : j === 3 ? 'font-semibold' : 'text-stone-600'}`}>{c}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-stone-500">{tx('বেসলাইন সংখ্যা আমাদের অনুমান; পাইলটের প্রথম সপ্তাহে জরিপ করে ঠিক করা হবে। ২.৪.১ = টেকসই কৃষির সূচক (কীটনাশক ব্যবস্থাপনা উপ-সূচক)।', 'Baselines are our estimates and will be fixed by a survey in pilot week 1. 2.4.1 = sustainable agriculture indicator (pesticide-management sub-indicator).')}</p>
      </section>

      <section className="rounded-3xl bg-paddy-900 text-white p-6">
        <p className="flex items-center gap-2 font-semibold text-straw"><Activity size={18} />{tx('লাইভ প্রভাব ড্যাশবোর্ড (এই ডিভাইসের ডেমো ডেটা)', 'Live impact dashboard (this device’s demo data)')}</p>
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {KPI.map(([n, l]) => <div key={l} className="rounded-2xl bg-white/10 p-4"><p className="text-3xl font-bold">{n}</p><p className="text-sm text-paddy-100">{l}</p></div>)}
        </div>
        <p className="mt-3 text-xs text-paddy-100">{tx('স্ক্যান করুন, কর্মকর্তাকে পাঠান, উত্তর দিন বা মতামত দিন: সংখ্যাগুলো সাথে সাথে বদলায়। পাইলটে একই হিসাব সার্ভারের সম্মতিপ্রাপ্ত ডেটা থেকে আসবে।', 'Scan, send a case, reply or give feedback and these numbers update. In the pilot the same metrics come from consented server data.')}</p>
      </section>
    </div>
  )
}
