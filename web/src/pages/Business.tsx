import { useLang } from '../lib/i18n'
const CANVAS: [string, string[]][] = [
  ['Problem', ['Late or wrong diagnosis of rice leaf disease', 'About 1 field officer per 1,300 farm households', 'Dealer advice pushes unneeded chemicals', 'Existing apps never say "I don\'t know"']],
  ['Customer segments', ['Users: smallholder rice farmers (free)', 'Payers: DAE / NGO extension programmes, cooperatives, agri-insurers', 'Early adopters: young farmers, UDC entrepreneurs, NGO field staff']],
  ['Unique value proposition', ['Bangla rice-leaf screening that rejects bad photos, gives a calibrated answer and hands uncertain cases to a human expert']],
  ['Solution', ['Photo quality and rice-leaf checks', 'On-device model with 3 honest answer states', 'Officer console and 16123 hand-off', 'Anonymised district trend dashboard']],
  ['Channels', ['DAE upazila officers (pilot)', 'NGO field staff (BRAC and others)', 'Union Digital Centres: assisted "scan days"', 'Facebook farmer groups, YouTube demos']],
  ['Revenue streams', ['Extension licence per upazila / NGO programme', 'Pro tier for cooperatives and agronomists', 'Trend data subscription for insurers and NGOs', 'Grants and CSR fund the first pilot']],
  ['Cost structure', ['Model training (free GPU tiers), static hosting', 'Bangla voice recording, field validation', 'Small team salaries after year 1']],
  ['Key metrics', ['Scans per active farmer per season', 'Share of uncertain cases resolved by an expert', 'Expert agreement on confident answers', 'Paying upazilas / partners']],
  ['Unfair advantage', ['Reviewed Bangla case data grows with every officer answer', 'Abstention design trusted by DAE and NGOs']],
]

const PRICING = [
  { h: 'Farmer', price: 'Free', who: 'Every farmer, forever', items: ['Photo screening + Bangla voice', 'Next-step guidance', '16123 / officer hand-off'] },
  { h: 'Pro', price: 'BDT 299 / month', who: 'Cooperatives, agronomists, dealers who advise farmers', items: ['Batch scans and case history', 'Export reports', 'Neutral content, no brand promotion'] },
  { h: 'Extension licence', price: 'BDT 60,000 / upazila / year', who: 'DAE projects, NGOs, development programmes', items: ['Officer console + SMS replies', 'Training for field staff', 'Upazila trend dashboard'] },
  { h: 'Data partner', price: 'BDT 25,000 / month', who: 'Agri-insurers, researchers, input planners', items: ['Anonymised district trends', 'Outbreak alerts', 'Quarterly report'] },
]

export default function Business() {
  const { tx } = useLang()
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <p className="text-sm font-medium text-paddy-700 uppercase tracking-wide">{tx('বিজনেস মডেল · কৃষকের জন্য বিনামূল্যে, খরচ দেয় প্রতিষ্ঠান', 'Business model · free for farmers, paid by institutions')}</p>
      <h1 className="text-3xl font-bold mt-1 text-paddy-900">{tx('লিন ক্যানভাস', 'Lean Canvas')}</h1>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CANVAS.map(([h, items]) => (
          <div key={h} className={`rounded-2xl border p-5 ${h === 'Unique value proposition' ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-200'}`}>
            <p className="font-semibold">{h}</p>
            <ul className="mt-2 text-sm space-y-1 list-disc pl-4 opacity-90">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('মূল্য (পাইলটে যাচাই করা হবে)', 'Pricing (hypotheses to test in the pilot)')}</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRICING.map((p) => (
          <div key={p.h} className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col">
            <p className="font-semibold">{p.h}</p>
            <p className="text-2xl font-bold text-paddy-700 mt-1">{p.price}</p>
            <p className="text-xs text-stone-500 mt-1">{p.who}</p>
            <ul className="mt-3 text-sm space-y-1 list-disc pl-4">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>

      <div className="mt-14 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('ইউনিট ইকোনমিক্স (অনুমান)', 'Unit economics (estimates)')}</h2>
          <table className="mt-4 w-full text-sm bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <tbody className="divide-y divide-stone-200">
              {[
                ['Server cost per scan', '≈ BDT 0 (model runs on the phone)'],
                ['Hosting + expert API per 1,000 active farmers', '≈ BDT 600 / month'],
                ['Farmers covered by one upazila licence', '≈ 2,000 active farmers'],
                ['Licence revenue per farmer reached', '≈ BDT 30 / year'],
                ['Year-2 cost base (4-person team, hosting, SMS, field visits)', '≈ BDT 30 lakh / year'],
                ['Break-even', '≈ 25 upazila licences (BDT 15 lakh) + 5 data partners (BDT 15 lakh)'],
              ].map(([k, v]) => <tr key={k}><td className="p-3 text-stone-600">{k}</td><td className="p-3 font-medium">{v}</td></tr>)}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-stone-500">All figures are planning estimates, to be replaced with pilot data. No revenue is claimed yet.</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('বড় হওয়ার পথ', 'Path to scale')}</h2>
          <ol className="mt-4 space-y-3 text-sm">
            {[
              ['0-3 months', 'Grant-funded pilot in 2 upazilas with DAE officers; 10-20 farmer usability tests; 2-3 expert reviews.'],
              ['3-12 months', 'First paid NGO / project licences; UDC "scan days" for farmers without smartphones; 16123 referral protocol.'],
              ['Year 2', '25+ upazilas, data partner subscriptions, more crops (jute, potato) using the same trust stack.'],
            ].map(([w, p]) => (
              <li key={w} className="rounded-xl bg-white border border-stone-200 p-4"><b className="text-paddy-700">{w}</b><p className="mt-1 text-stone-600">{p}</p></li>
            ))}
          </ol>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('বাজারের আকার (অনুমান)', 'Market size (estimates)')}</h2>
      <div className="mt-4 grid sm:grid-cols-3 gap-4">
        {[
          ['TAM', tx('৳৩ কোটি / বছর', 'BDT 3 crore / year'), tx('দেশের ৪৯৫টি উপজেলা × ৳৬০,০০০ লাইসেন্স', 'All 495 upazilas × BDT 60,000 licence')],
          ['SAM', tx('৳৯০ লাখ / বছর', 'BDT 90 lakh / year'), tx('ধানপ্রধান ও NGO/DAE প্রকল্প আছে এমন ~১৫০ উপজেলা', '~150 rice-heavy upazilas with DAE / NGO projects')],
          ['SOM', tx('৳৩০ লাখ / বছর (২য় বছর)', 'BDT 30 lakh / year (year 2)'), tx('২৫ উপজেলা + ৫টি ডেটা পার্টনার', '25 upazilas + 5 data partners')],
        ].map(([k, v, d]) => (
          <div key={k} className="rounded-2xl bg-white border border-stone-200 p-5"><p className="text-xs font-semibold text-stone-500">{k}</p><p className="text-2xl font-bold text-paddy-700 mt-1">{v}</p><p className="mt-1 text-sm text-stone-600">{d}</p></div>
        ))}
      </div>
      <p className="mt-2 text-xs text-stone-500">{tx('শুধু লাইসেন্স আয় ধরা; Pro আর ডেটা সাবস্ক্রিপশন এর বাইরে। পাইলটের তথ্যে বদলাবে।', 'Licence revenue only for TAM/SAM; Pro and data subscriptions come on top. To be updated with pilot data.')}</p>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('বর্তমান বিকল্প', 'Existing alternatives')}</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm bg-white rounded-2xl border border-stone-200">
          <thead className="bg-paddy-50 text-left"><tr><th className="p-3">Alternative</th><th className="p-3">What it does</th><th className="p-3">Gap we fill</th></tr></thead>
          <tbody className="divide-y divide-stone-200">
            {[
              ['Plantix', 'Global AI crop doctor app', 'Not Bangla-first for rice; always answers; can show product suggestions'],
              ['BRRI Rice Solution · IRRI Rice Doctor', 'Question-based advisory guides', 'No photo screening with abstention; no officer hand-off'],
              ['Krishi Call Centre 16123', 'Human phone helpline', 'Cannot see the leaf; we send a ready case summary'],
              ['Local input dealer', 'Advice at the shop counter', 'Conflict of interest; we route to neutral officers'],
            ].map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`p-3 ${i === 0 ? 'font-medium' : 'text-stone-600'}`}>{c}</td>)}</tr>)}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('জাতিসংঘ SDG লক্ষ্য', 'UN SDG alignment')}</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
        <div className="rounded-2xl bg-white border border-stone-200 p-5">
          <p className="font-semibold">Target 2.3: double the productivity and incomes of small-scale food producers</p>
          <p className="mt-2 text-stone-600">Earlier, correct diagnosis protects yield for smallholders. UN indicators 2.3.1 and 2.3.2.</p>
          <p className="mt-2"><b>Pilot target (1,000 farmers):</b> time from first symptom to advice cut from about a week (officer visit) to ≤ 2 days; ≥ 85% expert agreement on confident answers.</p>
        </div>
        <div className="rounded-2xl bg-white border border-stone-200 p-5">
          <p className="font-semibold">Target 2.4: sustainable, resilient food production</p>
          <p className="mt-2 text-stone-600">No blanket pesticide advice; uncertain cases go to experts. UN indicator 2.4.1 (its pesticide-management sub-indicator).</p>
          <p className="mt-2"><b>Pilot target:</b> ≥ 90% of "not sure" cases answered by an expert within 48 h; ≥ 20% of farmers report an avoided spray.</p>
        </div>
      </div>
    </div>
  )
}
