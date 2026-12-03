import { useLang, type Txt } from '../lib/i18n'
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

const d = (bn: string, en: string): Txt => ({ bn, en })
const PERSONAS = [
  { role: d('কৃষক · ময়মনসিংহ', 'Farmer · Mymensingh'), n: d('রহিম, ১.৫ একর ধান', 'Rahim, 1.5 acres of rice'), pain: d('ছেলের ফোন শেয়ার করেন। দাগ দেখলে দোকানদারের কথায় স্প্রে করেন, কর্মকর্তা আসেন দেরিতে।', "Shares his son's phone. Sprays on the shopkeeper's word; the officer comes late."), gain: d('বাংলায়, ভয়েসে, বিনামূল্যে উত্তর; নিশ্চিত না হলে কর্মকর্তার কাছে কেস।', 'A free answer in Bangla, with voice; a case to the officer when unsure.') },
  { role: d('উপসহকারী কৃষি কর্মকর্তা', 'Sub-Assistant Agriculture Officer'), n: d('শিরিন, একটি ব্লক', 'Shirin, one block'), pain: d('~১,৩০০ পরিবার, ফোনে ছবি ছাড়া বর্ণনা শুনে বোঝা কঠিন।', '~1,300 households; hard to judge from a phone description with no photo.'), gain: d('ছবিসহ অনিশ্চিত কেসের তালিকা; শুধু দরকারি জমিতে ভিজিট।', 'A queue of uncertain cases with photos; field visits only where needed.') },
  { role: d('NGO / প্রকল্প ব্যবস্থাপক', 'NGO / project manager'), n: d('কৃষি উন্নয়ন প্রকল্প', 'Agri development programme'), pain: d('কৃষকের সমস্যা ও প্রভাবের তথ্য দেরিতে ও কাগজে আসে।', 'Farmer problems and impact data arrive late and on paper.'), gain: d('উপজেলাভিত্তিক রোগের প্রবণতা ও SDG রিপোর্ট।', 'Upazila disease trends and SDG reporting.') },
]
const MATRIX: [Txt, ...(0 | 1 | 2)[]][] = [
  [d('ধানপাতার ছবি দেখে স্ক্রিনিং', 'Screens a rice-leaf photo'), 1, 1, 0, 0, 0],
  [d('ছবির মান ও ধান কিনা আগে যাচাই', 'Checks photo quality and that it is rice first'), 1, 2, 0, 0, 0],
  [d('নিশ্চিত না হলে "জানি না" বলে', 'Says "not sure" instead of guessing'), 1, 0, 0, 0, 1],
  [d('সম্মতি নিয়ে কর্মকর্তার কাছে কেস', 'Consented case hand-off to an officer'), 1, 0, 0, 0, 2],
  [d('বাংলা ভয়েস', 'Bangla voice'), 1, 2, 2, 0, 1],
  [d('কীটনাশকের নাম বা পণ্য প্রচার নেই', 'No pesticide names or product promotion'), 1, 0, 2, 2, 1],
  [d('জেলার রোগ প্রবণতা প্রতিষ্ঠানের জন্য', 'District disease trends for institutions'), 1, 2, 0, 0, 0],
]
const PROJ: [Txt, string, string, string][] = [
  [d('উপজেলা লাইসেন্স', 'Upazila licences'), '5 → ৳3.0', '25 → ৳15.0', '60 → ৳36.0'],
  [d('ডেটা পার্টনার', 'Data partners'), '1 → ৳3.0', '5 → ৳15.0', '10 → ৳30.0'],
  [d('Pro গ্রাহক', 'Pro subscribers'), '50 → ৳1.8', '200 → ৳7.2', '600 → ৳21.5'],
  [d('অনুদান / CSR', 'Grants / CSR'), '৳5.0', '-', '-'],
  [d('মোট আয়', 'Revenue'), '৳12.8', '৳37.2', '৳87.5'],
  [d('খরচ', 'Costs'), '৳12.0', '৳30.0', '৳55.0'],
  [d('নিট', 'Net'), '৳0.8', '৳7.2', '৳32.5'],
  [d('কৃষক পৌঁছানো', 'Farmers reached'), '10,000', '50,000', '120,000'],
]
const BUDGET: [Txt, number][] = [
  [d('মাঠ ভিজিট ও যাতায়াত (২ উপজেলা)', 'Field visits and travel (2 upazilas)'), 25000],
  [d('বিশেষজ্ঞ যাচাই সম্মানী (৩ জন)', 'Expert review honoraria (3)'), 15000],
  [d('কম দামি পরীক্ষার ফোন', 'Low-end test phone'), 12000],
  [d('কৃষক ইউজার টেস্ট (২০ জন × ৳৫০০)', 'Farmer usability tests (20 × BDT 500)'), 10000],
  [d('বাংলা ভয়েস রেকর্ডিং', 'Bangla voice recording'), 10000],
  [d('SMS ও হোস্টিং', 'SMS and hosting'), 5000],
  [d('অপ্রত্যাশিত', 'Contingency'), 3000],
]
const RISKS: [Txt, Txt][] = [
  [d('DAE হয়তো শুরুতে টাকা দেবে না', 'DAE may not pay at first'), d('পাইলটে DAE-র জন্য বিনামূল্যে; প্রথম আয় NGO প্রকল্প ও CSR থেকে।', 'Free for DAE in the pilot; first revenue from NGO projects and CSR.')],
  [d('মাঠে মডেল ভুল করতে পারে', 'The model may be wrong in the field'), d('অনিশ্চিত হলে উত্তর দেয় না, কর্মকর্তার কাছে পাঠায়; আসল accuracy ও ভুলগুলো প্রকাশ করব।', 'It abstains and routes to an officer when unsure; we publish real accuracy and failures.')],
  [d('অনেক কৃষকের স্মার্টফোন নেই', 'Many farmers have no smartphone'), d('ইউনিয়ন ডিজিটাল সেন্টার ও পরিবারের তরুণদের দিয়ে "স্ক্যান দিবস"।', 'UDC and family "scan days".')],
  [d('বড় কোম্পানি একই জিনিস বানাতে পারে', 'A larger player could copy us'), d('কর্মকর্তার যাচাই করা বাংলা কেস ডেটা প্রতিদিন বাড়ে, যা কপি করা যায় না।', 'Officer-reviewed Bangla case data grows daily and cannot be copied.')],
  [d('গোপনীয়তা ও ডেটার অপব্যবহার', 'Privacy and data misuse'), d('প্রতি কেসে সম্মতি, নাম বা GPS নেই, শুধু উপজেলা, ৩০ দিনে ছবি মুছে যায়।', 'Per-case consent, no name or GPS, upazila only, photos deleted in 30 days.')],
]

export default function Business() {
  const { tx, t } = useLang()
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

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('আমরা কাদের জন্য', 'Who we serve')}</h2>
      <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
        {PERSONAS.map((p) => (
          <div key={p.n.en} className="rounded-2xl bg-white border border-stone-200 p-5">
            <p className="text-xs text-stone-500">{t(p.role)}</p>
            <p className="font-semibold text-lg">{t(p.n)}</p>
            <p className="mt-2"><b>{tx('সমস্যা', 'Pain')}:</b> {t(p.pain)}</p>
            <p className="mt-1"><b>{tx('আমরা দিই', 'We give')}:</b> {t(p.gain)}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-stone-500">{tx('উদাহরণমূলক চরিত্র; পাইলটে ১০-২০ জন কৃষক ও ২-৩ জন কর্মকর্তার সাক্ষাৎকারে যাচাই করা হবে।', 'Illustrative personas, to be validated with 10-20 farmer and 2-3 officer interviews in the pilot.')}</p>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('বর্তমান বিকল্পের সাথে তুলনা', 'Compared with existing alternatives')}</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm bg-white rounded-2xl border border-stone-200">
          <thead className="bg-paddy-50 text-left"><tr><th className="p-3">{tx('ফিচার', 'Feature')}</th>{['AgroLeaf AI', 'Plantix', 'BRRI Rice Solution', 'IRRI Rice Doctor', '16123'].map((h) => <th key={h} className="p-3 text-center">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-stone-200">
            {MATRIX.map(([f, ...v]) => (
              <tr key={f.en}><td className="p-3">{t(f)}</td>{v.map((x, i) => <td key={i} className={`p-3 text-center ${i === 0 ? 'bg-paddy-50 font-semibold' : ''}`}>{x === 1 ? <span className="text-green-700">✓</span> : x === 0 ? <span className="text-stone-300">✗</span> : <span className="text-amber-600">{tx('আংশিক', 'partly')}</span>}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-stone-500">{tx('ডিসেম্বর ২০২৬-এ পাবলিক অ্যাপ ও ওয়েবসাইট দেখে আমাদের মূল্যায়ন; ভুল হলে ঠিক করে দেব।', 'Our reading of the public apps and websites in Dec 2026; we will correct anything we got wrong.')}</p>

      <div className="mt-14 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('৩ বছরের আর্থিক প্রক্ষেপণ (অনুমান)', '3-year projection (estimates)')}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm bg-white rounded-2xl border border-stone-200">
              <thead className="bg-paddy-50 text-left"><tr><th className="p-3"></th><th className="p-3">{tx('বছর ১', 'Year 1')}</th><th className="p-3">{tx('বছর ২', 'Year 2')}</th><th className="p-3">{tx('বছর ৩', 'Year 3')}</th></tr></thead>
              <tbody className="divide-y divide-stone-200">
                {PROJ.map(([k, ...v]) => <tr key={k.en} className={k.en === 'Net' ? 'font-semibold' : ''}><td className="p-3">{t(k)}</td>{v.map((x, i) => <td key={i} className="p-3 tabular-nums">{x}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-stone-500">{tx('লাখ টাকায়। এক উপজেলায় ~২,০০০ সক্রিয় কৃষক ধরে। বছর ১-এর ক্ষতি অনুদানে পূরণ হবে।', 'BDT lakh. Assumes ~2,000 active farmers per upazila. The year-1 gap is covered by grants.')}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('৯০ দিনের পাইলট বাজেট: ৳৮০,০০০', '90-day pilot budget: BDT 80,000')}</h2>
          <div className="mt-4 space-y-2">
            {BUDGET.map(([k, v]) => (
              <div key={k.en} className="text-sm">
                <div className="flex justify-between"><span>{t(k)}</span><span className="tabular-nums">৳{v.toLocaleString('en-IN')}</span></div>
                <div className="h-2 mt-1 rounded-full bg-stone-100"><div className="h-2 rounded-full bg-paddy-500" style={{ width: `${(v / 25000) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('ঝুঁকি ও সমাধান', 'Risks and mitigation')}</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-3 text-sm">
        {RISKS.map(([r, m]) => (
          <div key={r.en} className="rounded-2xl bg-white border border-stone-200 p-4"><p className="font-semibold">{t(r)}</p><p className="mt-1 text-stone-600">{t(m)}</p></div>
        ))}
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
