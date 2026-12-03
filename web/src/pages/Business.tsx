import { useLang, type Txt } from '../lib/i18n'
const T = (bn: string, en: string): Txt => ({ bn, en })
const CANVAS: [Txt, Txt[]][] = [
  [T('সমস্যা', 'Problem'), [T('ধানপাতার রোগ দেরিতে বা ভুলভাবে চেনা', 'Late or wrong diagnosis of rice leaf disease'), T('প্রায় ১,৩০০ কৃষক পরিবারে ১ জন মাঠ কর্মকর্তা (আমাদের হিসাব)', 'About 1 field officer per 1,300 farm households (our arithmetic)'), T('দোকানের পরামর্শে অপ্রয়োজনীয় কীটনাশক', 'Shop advice pushes unneeded chemicals'), T('যে অ্যাপগুলো দেখেছি, কোনোটি প্রকাশ্যে "নিশ্চিত নই" বলে কর্মকর্তার কাছে পাঠায় না', 'No app we reviewed publicly says "not sure" and hands the case to an officer')]],
  [T('গ্রাহক', 'Customer segments'), [T('ব্যবহারকারী: ক্ষুদ্র ধানচাষি (বিনামূল্যে)', 'Users: smallholder rice farmers (free)'), T('যারা টাকা দেবে: DAE/NGO সম্প্রসারণ প্রকল্প, সমবায়, শস্য বীমা', 'Payers: DAE / NGO extension programmes, cooperatives, agri-insurers'), T('প্রথম ব্যবহারকারী: তরুণ কৃষক, UDC উদ্যোক্তা, NGO মাঠকর্মী', 'Early adopters: young farmers, UDC entrepreneurs, NGO field staff')]],
  [T('অনন্য মূল্য', 'Unique value proposition'), [T('বাংলায় ধানপাতা স্ক্রিনিং যা খারাপ ছবি বাতিল করে, নিশ্চয়তা মেপে উত্তর দেয়, আর অনিশ্চিত কেস মানুষ-বিশেষজ্ঞের কাছে পাঠায়', 'Bangla rice-leaf screening that rejects bad photos, gives a calibrated answer and hands uncertain cases to a human expert')]],
  [T('সমাধান', 'Solution'), [T('ছবির মান ও ধানপাতা যাচাই', 'Photo quality and rice-leaf checks'), T('ফোনেই মডেল, ৩ ধরনের উত্তর', 'On-device model with 3 answer states'), T('কর্মকর্তা কনসোল ও ১৬১২৩-এ হস্তান্তর', 'Officer console and 16123 hand-off'), T('নামহীন জেলাভিত্তিক রোগের প্রবণতা', 'Anonymised district trend dashboard')]],
  [T('চ্যানেল', 'Channels'), [T('DAE উপজেলা কর্মকর্তা (পাইলট)', 'DAE upazila officers (pilot)'), T('NGO মাঠকর্মী', 'NGO field staff'), T('ইউনিয়ন ডিজিটাল সেন্টারে "স্ক্যান দিবস"', 'Union Digital Centres: assisted "scan days"'), T('ফেসবুক কৃষক গ্রুপ, ইউটিউব ডেমো', 'Facebook farmer groups, YouTube demos')]],
  [T('আয়ের উৎস', 'Revenue streams'), [T('উপজেলা / NGO প্রকল্পভিত্তিক লাইসেন্স', 'Extension licence per upazila / NGO programme'), T('সমবায় ও কৃষিবিদদের জন্য Pro', 'Pro tier for cooperatives and agronomists'), T('বীমা ও NGO-র জন্য প্রবণতা ডেটা', 'Trend data subscription for insurers and NGOs'), T('প্রথম পাইলট অনুদান ও CSR থেকে', 'Grants and CSR fund the first pilot')]],
  [T('খরচ', 'Cost structure'), [T('মডেল ট্রেনিং (ফ্রি GPU), স্ট্যাটিক হোস্টিং', 'Model training (free GPU tiers), static hosting'), T('বাংলা ভয়েস রেকর্ডিং, মাঠে যাচাই', 'Bangla voice recording, field validation'), T('১ম বছরের পর ছোট টিমের বেতন', 'Small team salaries after year 1')]],
  [T('মূল মাপকাঠি', 'Key metrics'), [T('মৌসুমে সক্রিয় কৃষকপ্রতি স্ক্যান', 'Scans per active farmer per season'), T('অনিশ্চিত কেসের কত অংশ বিশেষজ্ঞ সমাধান করলেন', 'Share of uncertain cases resolved by an expert'), T('নিশ্চিত উত্তরে বিশেষজ্ঞের সম্মতি', 'Expert agreement on confident answers'), T('টাকা দেওয়া উপজেলা / পার্টনার', 'Paying upazilas / partners')]],
  [T('অনন্য সুবিধা', 'Unfair advantage'), [T('কর্মকর্তার প্রতিটি উত্তরে যাচাই করা বাংলা কেস ডেটা বাড়ে', 'Reviewed Bangla case data grows with every officer answer'), T('"নিশ্চিত নই" নকশা কর্মকর্তার আস্থা পাওয়ার জন্য (পাইলটে যাচাই হবে)', 'Abstention designed for officer trust (to be tested in the pilot)')]],
]

const PRICING = [
  { h: T('কৃষক', 'Farmer'), price: T('বিনামূল্যে', 'Free'), who: T('প্রত্যেক কৃষক, সবসময়', 'Every farmer, forever'), items: [T('ছবি স্ক্রিনিং + বাংলা ভয়েস', 'Photo screening + Bangla voice'), T('পরবর্তী করণীয়', 'Next-step guidance'), T('১৬১২৩ / কর্মকর্তার কাছে পাঠানো', '16123 / officer hand-off')] },
  { h: T('Pro', 'Pro'), price: T('৳২৯৯ / মাস', 'BDT 299 / month'), who: T('সমবায়, কৃষিবিদ, যারা কৃষককে পরামর্শ দেন', 'Cooperatives, agronomists, advisers of farmers'), items: [T('একসাথে অনেক স্ক্যান ও কেসের ইতিহাস', 'Batch scans and case history'), T('রিপোর্ট এক্সপোর্ট', 'Export reports'), T('নিরপেক্ষ কনটেন্ট, কোনো ব্র্যান্ড প্রচার নয়', 'Neutral content, no brand promotion')] },
  { h: T('সম্প্রসারণ লাইসেন্স', 'Extension licence'), price: T('৳৬০,০০০ / উপজেলা / বছর', 'BDT 60,000 / upazila / year'), who: T('DAE প্রকল্প, NGO, উন্নয়ন কর্মসূচি', 'DAE projects, NGOs, development programmes'), items: [T('কর্মকর্তা কনসোল + SMS উত্তর', 'Officer console + SMS replies'), T('মাঠকর্মীদের প্রশিক্ষণ', 'Training for field staff'), T('উপজেলার রোগ প্রবণতা ড্যাশবোর্ড', 'Upazila trend dashboard')] },
  { h: T('ডেটা পার্টনার', 'Data partner'), price: T('৳২৫,০০০ / মাস', 'BDT 25,000 / month'), who: T('শস্য বীমা, গবেষক, উপকরণ পরিকল্পনাকারী', 'Agri-insurers, researchers, input planners'), items: [T('নামহীন জেলাভিত্তিক প্রবণতা', 'Anonymised district trends'), T('প্রাদুর্ভাবের সতর্কতা', 'Outbreak alerts'), T('ত্রৈমাসিক রিপোর্ট', 'Quarterly report')] },
]

const UNIT: [Txt, Txt][] = [
  [T('প্রতি স্ক্যানে সার্ভার খরচ', 'Server cost per scan'), T('≈ ৳০ (মডেল ফোনে চলে)', '≈ BDT 0 (model runs on the phone)')],
  [T('প্রতি ১,০০০ সক্রিয় কৃষকে হোস্টিং, SMS ও স্টোরেজ', 'Hosting, SMS and storage per 1,000 active farmers'), T('≈ ৳৬০০ / মাস', '≈ BDT 600 / month')],
  [T('এক উপজেলা লাইসেন্সে কৃষক', 'Farmers covered by one upazila licence'), T('≈ ২,০০০ সক্রিয় কৃষক', '≈ 2,000 active farmers')],
  [T('কৃষকপ্রতি লাইসেন্স আয়', 'Licence revenue per farmer reached'), T('≈ ৳৩০ / বছর', '≈ BDT 30 / year')],
  [T('২য় বছরের খরচ (৪ জনের টিম, হোস্টিং, SMS, মাঠ ভিজিট)', 'Year-2 cost base (4-person team, hosting, SMS, field visits)'), T('≈ ৳৩০ লাখ / বছর', '≈ BDT 30 lakh / year')],
  [T('ব্রেক-ইভেন', 'Break-even'), T('≈ ২৫ উপজেলা লাইসেন্স (৳১৫ লাখ) + ৫ ডেটা পার্টনার (৳১৫ লাখ)', '≈ 25 upazila licences (BDT 15 lakh) + 5 data partners (BDT 15 lakh)')],
]
const SCALE: [Txt, Txt][] = [
  [T('০-৩ মাস', '0-3 months'), T('অনুদানে ২ উপজেলায় DAE কর্মকর্তাদের সাথে পাইলট; ১০-২০ জন কৃষকের ইউজার টেস্ট; ২-৩ জন বিশেষজ্ঞের যাচাই।', 'Grant-funded pilot in 2 upazilas with DAE officers; 10-20 farmer usability tests; 2-3 expert reviews.')],
  [T('৩-১২ মাস', '3-12 months'), T('প্রথম টাকা দেওয়া NGO / প্রকল্প লাইসেন্স; স্মার্টফোন নেই এমন কৃষকের জন্য UDC "স্ক্যান দিবস"; ১৬১২৩ রেফারেল নিয়ম।', 'First paid NGO / project licences; UDC "scan days" for farmers without smartphones; 16123 referral protocol.')],
  [T('২য় বছর', 'Year 2'), T('২৫+ উপজেলা, ডেটা পার্টনার, একই কাঠামোয় আরও ফসল (পাট, আলু)।', '25+ upazilas, data partner subscriptions, more crops (jute, potato) on the same trust stack.')],
]

const d = (bn: string, en: string): Txt => ({ bn, en })
const PERSONAS = [
  { role: d('কৃষক · ময়মনসিংহ', 'Farmer · Mymensingh'), n: d('রহিম, ১.৫ একর ধান', 'Rahim, 1.5 acres of rice'), pain: d('ছেলের ফোন শেয়ার করেন। দাগ দেখলে দোকানদারের কথায় স্প্রে করেন, কর্মকর্তা আসেন দেরিতে।', "Shares his son's phone. Sprays on the shopkeeper's word; the officer comes late."), gain: d('বাংলায়, ভয়েসে, বিনামূল্যে উত্তর; নিশ্চিত না হলে কর্মকর্তার কাছে কেস।', 'A free answer in Bangla, with voice; a case to the officer when unsure.') },
  { role: d('উপসহকারী কৃষি কর্মকর্তা', 'Sub-Assistant Agriculture Officer'), n: d('শিরিন, একটি ব্লক', 'Shirin, one block'), pain: d('~১,৩০০ পরিবার, ফোনে ছবি ছাড়া বর্ণনা শুনে বোঝা কঠিন।', '~1,300 households; hard to judge from a phone description with no photo.'), gain: d('ছবিসহ অনিশ্চিত কেসের তালিকা; শুধু দরকারি জমিতে ভিজিট।', 'A queue of uncertain cases with photos; field visits only where needed.') },
  { role: d('NGO / প্রকল্প ব্যবস্থাপক', 'NGO / project manager'), n: d('কৃষি উন্নয়ন প্রকল্প', 'Agri development programme'), pain: d('কৃষকের সমস্যা ও প্রভাবের তথ্য দেরিতে ও কাগজে আসে।', 'Farmer problems and impact data arrive late and on paper.'), gain: d('উপজেলাভিত্তিক রোগের প্রবণতা ও SDG রিপোর্ট।', 'Upazila disease trends and SDG reporting.') },
]
// 1 = yes, 0 = no, 2 = not found in public sources. Only claims we can cite (see docs/SOURCES.md).
const MATRIX: [Txt, ...(0 | 1 | 2)[]][] = [
  [d('ছবি দেখে রোগ নির্ণয়', 'Photo-based diagnosis'), 1, 1, 1, 0, 0],
  [d('বাংলায় ব্যবহার', 'Usable in Bangla'), 1, 1, 2, 2, 1],
  [d('মানুষ-বিশেষজ্ঞের সাথে কথা', 'Reaches a human expert'), 1, 2, 2, 2, 1],
  [d('নিশ্চিত না হলে "নিশ্চিত নই" বলে কেস হস্তান্তর', 'Says "not sure" and hands the case to an officer'), 1, 2, 2, 2, 2],
  [d('রোগ নির্ণয়ের আগে খারাপ / অ-ধান ছবি বাতিল', 'Rejects bad or non-rice photos before diagnosing'), 1, 2, 2, 0, 0],
  [d('কীটনাশক বিক্রি বা পণ্যের সুপারিশ নেই', 'No pesticide selling or product suggestions'), 1, 0, 2, 2, 2],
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
  [d('মাঠে মডেল ভুল করতে পারে', 'The model may be wrong in the field'), d('অনিশ্চিত হলে উত্তর দেয় না, কর্মকর্তার কাছে পাঠায়; আসল নির্ভুলতা ও ভুলগুলো প্রকাশ করব।', 'It abstains and routes to an officer when unsure; we publish real accuracy and failures.')],
  [d('অনেক কৃষকের স্মার্টফোন নেই', 'Many farmers have no smartphone'), d('ইউনিয়ন ডিজিটাল সেন্টার ও পরিবারের তরুণদের দিয়ে "স্ক্যান দিবস"।', 'UDC and family "scan days".')],
  [d('বড় কোম্পানি একই জিনিস বানাতে পারে', 'A larger player could copy us'), d('কর্মকর্তার যাচাই করা বাংলা কেস ডেটা প্রতিদিন বাড়ে, যা কপি করা যায় না।', 'Officer-reviewed Bangla case data grows daily and cannot be copied.')],
  [d('গোপনীয়তা ও ডেটার অপব্যবহার', 'Privacy and data misuse'), d('প্রতি কেসে সম্মতি, নাম বা GPS নেই, শুধু উপজেলা, ৩০ দিনে ছবি মুছে যায়।', 'Per-case consent, no name or GPS, upazila only, photos deleted in 30 days.')],
]

export default function Business() {
  const { tx, t, num } = useLang()
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <p className="text-sm font-medium text-paddy-700 uppercase tracking-wide">{tx('বিজনেস মডেল · কৃষকের জন্য বিনামূল্যে, খরচ দেয় প্রতিষ্ঠান', 'Business model · free for farmers, paid by institutions')}</p>
      <h1 className="text-3xl font-bold mt-1 text-paddy-900">{tx('লিন ক্যানভাস', 'Lean Canvas')}</h1>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CANVAS.map(([h, items]) => (
          <div key={h.en} className={`rounded-2xl border p-5 ${h.en === 'Unique value proposition' ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-200'}`}>
            <p className="font-semibold">{t(h)}</p>
            <ul className="mt-2 text-sm space-y-1 list-disc pl-4 opacity-90">{items.map((i) => <li key={i.en}>{t(i)}</li>)}</ul>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('মূল্য (পাইলটে যাচাই করা হবে)', 'Pricing (hypotheses to test in the pilot)')}</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRICING.map((p) => (
          <div key={p.h.en} className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col">
            <p className="font-semibold">{t(p.h)}</p>
            <p className="text-2xl font-bold text-paddy-700 mt-1">{t(p.price)}</p>
            <p className="text-xs text-stone-500 mt-1">{t(p.who)}</p>
            <ul className="mt-3 text-sm space-y-1 list-disc pl-4">{p.items.map((i) => <li key={i.en}>{t(i)}</li>)}</ul>
          </div>
        ))}
      </div>

      <div className="mt-14 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('ইউনিট ইকোনমিক্স (অনুমান)', 'Unit economics (estimates)')}</h2>
          <table className="mt-4 w-full text-sm bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <tbody className="divide-y divide-stone-200">
              {UNIT.map(([k, v]) => <tr key={k.en}><td className="p-3 text-stone-600">{t(k)}</td><td className="p-3 font-medium">{t(v)}</td></tr>)}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-stone-500">{tx('সব সংখ্যা পরিকল্পনার অনুমান, পাইলটের তথ্যে বদলাবে। এখনো কোনো আয় দাবি করা হচ্ছে না।', 'All figures are planning estimates, to be replaced with pilot data. No revenue is claimed yet.')}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('বড় হওয়ার পথ', 'Path to scale')}</h2>
          <ol className="mt-4 space-y-3 text-sm">
            {SCALE.map(([w, p]) => (
              <li key={w.en} className="rounded-xl bg-white border border-stone-200 p-4"><b className="text-paddy-700">{t(w)}</b><p className="mt-1 text-stone-600">{t(p)}</p></li>
            ))}
          </ol>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-paddy-900">{tx('বাজারের আকার (অনুমান)', 'Market size (estimates)')}</h2>
      <div className="mt-4 grid sm:grid-cols-3 gap-4">
        {[
          ['TAM', tx('৳৩ কোটি / বছর', 'BDT 3 crore / year'), tx('দেশের ~৪৯৫টি উপজেলা × ৳৬০,০০০ লাইসেন্স', 'About 495 upazilas × BDT 60,000 licence')],
          ['SAM', tx('৳৯০ লাখ / বছর', 'BDT 90 lakh / year'), tx('ধানপ্রধান ও NGO/DAE প্রকল্প আছে এমন ~১৫০ উপজেলা (আমাদের অনুমান)', '~150 rice-heavy upazilas with DAE / NGO projects (our assumption)')],
          ['SOM', tx('৳৩০ লাখ / বছর (২য় বছর)', 'BDT 30 lakh / year (year 2)'), tx('২৫ উপজেলা + ৫টি ডেটা পার্টনার', '25 upazilas + 5 data partners')],
        ].map(([k, v, d]) => (
          <div key={k} className="rounded-2xl bg-white border border-stone-200 p-5"><p className="text-xs font-semibold text-stone-500">{k}</p><p className="text-2xl font-bold text-paddy-700 mt-1">{v}</p><p className="mt-1 text-sm text-stone-600">{d}</p></div>
        ))}
      </div>
      <p className="mt-2 text-xs text-stone-500">{tx('শুধু লাইসেন্স আয় ধরা; Pro আর ডেটা সাবস্ক্রিপশন এর বাইরে। উপজেলা সংখ্যা: প্রায় ৪৯৫ (ফিন্যান্সিয়াল এক্সপ্রেস, ২০২১)। দামগুলো পাইলটে যাচাই হবে।', 'Licence revenue only for TAM/SAM; Pro and data subscriptions come on top. Upazila count: about 495 (Financial Express, 2021). Prices are hypotheses to test in the pilot.')}</p>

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
              <tr key={f.en}><td className="p-3">{t(f)}</td>{v.map((x, i) => <td key={i} className={`p-3 text-center ${i === 0 ? 'bg-paddy-50 font-semibold' : ''}`}>{x === 1 ? <span className="text-green-700">✓</span> : x === 0 ? <span className="text-stone-400">✗</span> : <span className="text-stone-400" title={tx('পাবলিক তথ্যে পাওয়া যায়নি', 'Not found in public sources')}>?</span>}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-stone-500">{tx('✓ = আছে, ✗ = নেই, ? = পাবলিক তথ্যে পাওয়া যায়নি। AgroLeaf-এর ✓ মানে আমাদের নকশা (প্রোটোটাইপে নমুনা ডেটা)। BRRI Rice Solution (২০২৩) ছবি দেখে AI নির্ণয় করে; Plantix বাংলা সমর্থন করে এবং কীটনাশক বিক্রেতার সাথে যুক্ত করে। উৎস: docs/SOURCES.md।', '✓ = yes, ✗ = no, ? = not found in public sources. AgroLeaf ✓ means our design (sample data in the prototype). BRRI Rice Solution (2023) already does photo-based AI diagnosis; Plantix supports Bengali and links users to pesticide sellers. Sources: docs/SOURCES.md.')}</p>

      <div className="mt-14 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('৩ বছরের আর্থিক প্রক্ষেপণ (অনুমান)', '3-year projection (estimates)')}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm bg-white rounded-2xl border border-stone-200">
              <thead className="bg-paddy-50 text-left"><tr><th className="p-3"></th><th className="p-3">{tx('বছর ১', 'Year 1')}</th><th className="p-3">{tx('বছর ২', 'Year 2')}</th><th className="p-3">{tx('বছর ৩', 'Year 3')}</th></tr></thead>
              <tbody className="divide-y divide-stone-200">
                {PROJ.map(([k, ...v]) => <tr key={k.en} className={k.en === 'Net' ? 'font-semibold' : ''}><td className="p-3">{t(k)}</td>{v.map((x, i) => <td key={i} className="p-3 tabular-nums">{num(x)}</td>)}</tr>)}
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
                <div className="flex justify-between"><span>{t(k)}</span><span className="tabular-nums">৳{num(v.toLocaleString('en-IN'))}</span></div>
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

      <a href="#/impact" className="mt-14 block rounded-3xl bg-paddy-900 text-white p-6 hover:bg-paddy-700">
        <p className="text-straw text-sm font-semibold">{tx('জাতিসংঘ SDG ২.৩ ও ২.৪', 'UN SDG 2.3 and 2.4')}</p>
        <p className="mt-1 text-xl font-bold">{tx('প্রভাব কীভাবে মাপব: সূচক, লক্ষ্য ও পদ্ধতি দেখুন →', 'How we measure impact: indicators, targets and method →')}</p>
      </a>
    </div>
  )
}
