import { AlertOctagon, ArrowRight, Bell, Clock, Camera, CheckCircle2, CloudRain, HelpCircle, ListChecks, Phone, ShieldCheck, Sparkles, Volume2, WifiOff } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { noteIn, useStore } from '../lib/store'
import { OUTBREAK } from '../data/extras'

const CROPS = [
  { bn: 'ধান', en: 'Rice', on: true }, { bn: 'আলু', en: 'Potato' }, { bn: 'পাট', en: 'Jute' }, { bn: 'বেগুন', en: 'Brinjal' }, { bn: 'টমেটো', en: 'Tomato' },
]

export default function Home() {
  const { tx, t, num, lang } = useLang()
  const { cases } = useStore()
  const replied = cases.find((c) => c.reply)

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#e1efd8,transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-4 pt-10 pb-14 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-paddy-200 px-3 py-1 text-xs text-paddy-700">
              <Sparkles size={14} />{tx('বাংলাদেশের ধানচাষিদের জন্য AI স্ক্রিনিং', 'AI screening for Bangladeshi rice farmers')}
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-[1.15] text-paddy-900">
              {tx('পাতার ছবি দিন, করণীয় জানুন।', 'Show a leaf, know what to do.')}<br />
              <span className="text-paddy-500">{tx('নিশ্চিত না হলে সেটাও বলি।', 'And we tell you when we are not sure.')}</span>
            </h1>
            <p className="mt-4 text-lg text-stone-600 max-w-xl">
              {tx('ছবি ঠিক আছে কিনা আর এটা ধানের পাতা কিনা আগে যাচাই করি। তারপর ৬টি অবস্থার মধ্যে স্পষ্ট উত্তর দিই। সন্দেহ থাকলে কৃষি কর্মকর্তা বা ১৬১২৩-এ পাঠাই।',
                'We first check the photo and that it really is a rice leaf. Then we give an honest answer across 6 conditions, and send doubtful cases to an officer or 16123.')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#/scan" className="pulse inline-flex items-center gap-2 rounded-2xl bg-paddy-700 hover:bg-paddy-900 text-white px-6 py-4 text-lg font-semibold">
                <Camera />{tx('ধানপাতা স্ক্যান করুন', 'Scan a rice leaf')}
              </a>
              <a href="#/scan?samples" className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-5 py-4 font-medium text-stone-800 hover:border-paddy-500">
                {tx('নমুনা ছবি দিয়ে দেখুন', 'Try sample photos')}<ArrowRight size={18} />
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-600">
              <span className="flex items-center gap-1.5"><WifiOff size={16} className="text-paddy-500" />{tx('অফলাইনেও চলবে (পরিকল্পিত)', 'Offline (planned)')}</span>
              <span className="flex items-center gap-1.5"><Volume2 size={16} className="text-paddy-500" />{tx('বাংলায় শুনুন', 'Bangla voice')}</span>
              <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-paddy-500" />{tx('কীটনাশকের নাম নেই', 'No pesticide pushing')}</span>
            </div>
          </div>

          {/* Visual: phone-like result preview */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="grid grid-cols-3 gap-3 rotate-[-3deg]">
              {['blast', 'healthy', 'sheath_blight', 'brown_spot', 'tungro', 'leaf_smut'].map((k, i) => (
                <img key={k} src={`/samples/${k}.jpg`} alt="" className={`aspect-square w-full object-cover rounded-2xl shadow-md ${i % 2 ? 'translate-y-4' : ''}`} />
              ))}
            </div>
            <div className="pop absolute -bottom-6 left-1/2 -translate-x-1/2 w-[88%] rounded-2xl bg-white shadow-xl border border-stone-200 p-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-paddy-500 shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-stone-500">{tx('নিশ্চিত ফলাফল · নমুনা', 'Confident result · sample')}</p>
                  <p className="font-bold text-paddy-900">{tx('ব্লাস্ট রোগ', 'Rice blast')} <span className="text-paddy-500">{num(93)}%</span></p>
                </div>
                <span className="text-xs rounded-full bg-red-50 text-red-700 px-2 py-1">{tx('দ্রুত ব্যবস্থা', 'Act fast')}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-stone-100"><div className="h-2 rounded-full bg-paddy-500 w-[93%]" /></div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 space-y-12 pb-12">
        {/* Outbreak alert (simulated) */}
        <a href="#/weather" className="mt-8 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-200 p-4 hover:border-red-400">
          <AlertOctagon className="text-red-700 shrink-0 mt-0.5" />
          <div className="flex-1"><p className="font-semibold text-red-900">{t(OUTBREAK.title)}</p><p className="text-sm text-red-800">{t(OUTBREAK.body)}</p></div>
          <ArrowRight className="text-red-400 shrink-0" />
        </a>

        {/* Officer reply notification (works with the officer console demo) */}
        {replied && (
          <a href="#/history" className="pop flex items-center gap-3 rounded-2xl bg-white border border-paddy-200 p-4 hover:border-paddy-500">
            <span className="grid place-items-center size-10 rounded-full bg-paddy-100 text-paddy-700"><Bell size={20} /></span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold">{tx('কৃষি কর্মকর্তা উত্তর দিয়েছেন', 'An agriculture officer replied')} · {replied.id}</p>
              <p className="text-sm text-stone-600 truncate">{noteIn(replied.reply!.text, lang)}</p>
            </div>
            <ArrowRight className="text-stone-400" />
          </a>
        )}

        {/* Crop picker */}
        <section>
          <h2 className="text-xl font-bold text-paddy-900">{tx('ফসল বেছে নিন', 'Choose a crop')}</h2>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {CROPS.map((c) => (
              <a key={c.en} href={c.on ? '#/scan' : undefined}
                className={`shrink-0 w-32 rounded-2xl border p-4 ${c.on ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-200 text-stone-400'}`}>
                <p className="text-lg font-semibold">{tx(c.bn, c.en)}</p>
                <p className="text-xs mt-1">{c.on ? tx('চালু আছে →', 'Available →') : tx('শীঘ্রই', 'Coming soon')}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Three honest answers */}
        <section>
          <h2 className="text-xl font-bold text-paddy-900">{tx('তিন ধরনের উত্তর, আন্দাজ নয়', 'Three honest answers')}</h2>
          <p className="text-stone-600 mt-1">{tx('সাধারণ ছবি-মডেল সবসময় কোনো একটা রোগের নাম বলে। না জানলে আমরা সেটা স্বীকার করি।', 'A standard image model always names some disease. We say so when we do not know.')}</p>
          <div className="mt-5 grid md:grid-cols-3 gap-4">
            {[
              { c: 'bg-green-50 border-green-200', i: <CheckCircle2 className="text-green-700" />, h: tx('নিশ্চিত', 'Confident'), p: tx('রোগের নাম, তীব্রতা, ৭ দিনের করণীয় আর বাংলা ভয়েস।', 'Condition, severity, a 7-day action plan and Bangla voice.'), s: 'blast' },
              { c: 'bg-amber-50 border-amber-200', i: <ListChecks className="text-amber-600" />, h: tx('দুটি সম্ভাবনা', 'Two possibilities'), p: tx('দুটো রোগ দেখাই, ২টা সহজ প্রশ্ন করি, আরেকটা ছবি চাই।', 'Shows both, asks 2 simple questions, asks for one more photo.'), s: 'leaf_smut' },
              { c: 'bg-sky-50 border-sky-200', i: <HelpCircle className="text-sky-700" />, h: tx('আমি নিশ্চিত নই', 'I am not sure'), p: tx('অনুমান করি না। সম্মতি নিয়ে কর্মকর্তা বা ১৬১২৩-এ পাঠাই।', 'No guessing. Routes to an officer or 16123, with consent.'), s: 'tungro' },
            ].map((x) => (
              <a key={x.s} href={`#/scan?try=${x.s}`} className={`rounded-2xl border p-5 hover:shadow-md transition ${x.c}`}>
                <div className="flex items-center gap-2">{x.i}<b className="text-lg">{x.h}</b></div>
                <p className="mt-2 text-sm text-stone-700">{x.p}</p>
                <p className="mt-3 text-sm font-medium text-paddy-700 flex items-center gap-1">{tx('উদাহরণ দেখুন', 'See an example')}<ArrowRight size={14} /></p>
              </a>
            ))}
          </div>
        </section>

        {/* Today vs with AgroLeaf */}
        <section>
          <h2 className="text-xl font-bold text-paddy-900">{tx('আজ কৃষক কী করেন, আর AgroLeaf দিয়ে কী বদলায়', 'What a farmer does today, and what changes')}</h2>
          <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
            <div className="rounded-3xl bg-stone-100 border border-stone-200 p-5">
              <p className="font-semibold text-stone-700">{tx('আজ', 'Today')}</p>
              <ol className="mt-3 space-y-2">
                {[tx('পাতায় দাগ দেখেন, প্রতিবেশীকে জিজ্ঞেস করেন', 'Sees spots, asks a neighbour'), tx('দোকানদার একটা কীটনাশক দেন, প্রায়ই ভুলটা', 'The shop sells a pesticide, often the wrong one'), tx('কর্মকর্তার জন্য অপেক্ষা (১ জন কর্মকর্তা প্রায় ১,৩০০ পরিবারের জন্য)', 'Waits for an officer (1 officer for about 1,300 households)'), tx('ততদিনে রোগ ছড়িয়ে যায়', 'Meanwhile the disease spreads')].map((x, i) => (
                  <li key={i} className="flex gap-2"><span className="grid place-items-center size-6 rounded-full bg-stone-300 text-xs shrink-0">{num(i + 1)}</span>{x}</li>
                ))}
              </ol>
              <p className="mt-4 flex items-center gap-2 font-semibold text-stone-700"><Clock size={16} />{tx('পরামর্শ পেতে কত দিন লাগে, তার প্রকাশিত হিসাব নেই; পাইলটে মাপব', 'No published figure for days to advice; we measure it in the pilot')}</p>
            </div>
            <div className="rounded-3xl bg-paddy-50 border border-paddy-200 p-5">
              <p className="font-semibold text-paddy-900">{tx('AgroLeaf দিয়ে', 'With AgroLeaf')}</p>
              <ol className="mt-3 space-y-2">
                {[tx('পাতার ছবি তোলেন, ছবির মান যাচাই হয়', 'Takes a leaf photo, quality is checked'), tx('নিশ্চিত হলে বাংলায় রোগ, তীব্রতা ও ৭ দিনের করণীয়', 'If confident: condition, severity and a 7-day plan in Bangla'), tx('নিশ্চিত না হলে সম্মতি নিয়ে কর্মকর্তার কাছে কেস', 'If not sure: a consented case goes to an officer'), tx('কীটনাশকের নাম নয়, নিরপেক্ষ পরামর্শ', 'Neutral advice, no pesticide names')].map((x, i) => (
                  <li key={i} className="flex gap-2"><span className="grid place-items-center size-6 rounded-full bg-paddy-700 text-white text-xs shrink-0">{num(i + 1)}</span>{x}</li>
                ))}
              </ol>
              <p className="mt-4 flex items-center gap-2 font-semibold text-paddy-900"><Clock size={16} />{tx('লক্ষ্য: ≤ ২ দিনে পরামর্শ', 'Target: advice in ≤ 2 days')}</p>
            </div>
          </div>
        </section>

        {/* Tips + weather teaser + call */}
        <section className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-3xl bg-white border border-stone-200 p-6">
            <h3 className="font-bold text-paddy-900">{tx('ভালো ছবির ৩টি নিয়ম', '3 rules for a good photo')}</h3>
            <ol className="mt-4 grid sm:grid-cols-3 gap-3">
              {[tx('একটা আক্রান্ত পাতা, কাছ থেকে', 'One affected leaf, close up'), tx('দিনের আলোয়, ছায়ায় নয়', 'In daylight, not shade'), tx('হাত স্থির, দাগ মাঝখানে', 'Steady hand, spots in the centre')].map((s, i) => (
                <li key={i} className="rounded-2xl bg-paddy-50 p-4"><span className="grid place-items-center size-8 rounded-full bg-paddy-700 text-white font-bold">{num(i + 1)}</span><p className="mt-2 text-sm">{s}</p></li>
              ))}
            </ol>
          </div>
          <div className="grid gap-4">
            <a href="#/weather" className="rounded-3xl bg-sky-900 text-white p-5 hover:bg-sky-800">
              <CloudRain />
              <p className="mt-2 font-semibold">{tx('ময়মনসিংহ: ব্লাস্টের ঝুঁকি বেশি', 'Mymensingh: high blast risk')}</p>
              <p className="text-sm text-sky-100">{tx('আগামী ৩ দিন আর্দ্রতা বেশি (নমুনা)', 'Humid for the next 3 days (sample)')}</p>
            </a>
            <a href="tel:16123" className="rounded-3xl bg-straw/40 border border-straw p-5 flex items-center gap-3">
              <Phone className="text-paddy-900" /><div><p className="font-semibold text-paddy-900">{tx('কৃষি কল সেন্টার ১৬১২৩', 'Krishi Call Centre 16123')}</p><p className="text-xs text-stone-600">{tx('সরকারি কৃষি হেল্পলাইন', 'Government farm helpline')}</p></div>
            </a>
          </div>
        </section>

        {/* Judges' tour */}
        <section className="rounded-3xl bg-paddy-900 text-white p-6 sm:p-8">
          <p className="text-straw text-sm font-semibold">{tx('বিচারকদের জন্য ৬০ সেকেন্ডের পরিচিতি', "Judges' 60-second tour")}</p>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            {[
              ['#/scan?samples', tx('১. ৮টা নমুনা ছবির যেকোনোটা স্ক্যান করুন, বা নিজের ছবি দিন', '1. Scan any of 8 sample photos, or upload your own')],
              ['#/scan?try=tungro', tx('২. "আমি নিশ্চিত নই" দেখুন ও কর্মকর্তাকে পাঠান', '2. See "I am not sure" and send it to an officer')],
              ['#/officer', tx('৩. কর্মকর্তা হিসেবে উত্তর দিন, কৃষকের ইতিহাসে দেখুন', '3. Reply as the officer, see it in farmer history')],
              ['#/business', tx('৪. বিজনেস মডেল, বাজার ও SDG প্রভাব', '4. Business model, market and SDG impact')],
            ].map(([h, l]) => (
              <a key={h as string} href={h as string} className="rounded-2xl bg-white/10 hover:bg-white/20 p-4">{l}</a>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
