import { useEffect, useState } from 'react'
import {
  AlertTriangle, ArrowLeft, Camera, Check, CheckCircle2, HelpCircle, Phone, RotateCcw, Send,
  Sun, Volume2, XCircle, Clock, Languages,
} from 'lucide-react'
import LeafArt, { type LeafKind } from '../components/LeafArt'

type Lang = 'bn' | 'en'
type Outcome = 'confident' | 'top2' | 'unsure' | 'notRice' | 'blurry'
type Step = 'home' | 'capture' | 'checking' | 'result' | 'history'

interface Scenario { id: Outcome; leaf: LeafKind; title: Record<Lang, string>; hint: Record<Lang, string> }

// Scripted demo scenarios. Round 1 has no model: each card plays one planned outcome.
const SCENARIOS: Scenario[] = [
  { id: 'confident', leaf: 'blast', title: { bn: 'পাতায় চোখের মতো দাগ', en: 'Eye-shaped spots' }, hint: { bn: 'নিশ্চিত ফলাফল', en: 'Confident result' } },
  { id: 'top2', leaf: 'brownspot', title: { bn: 'ছোট বাদামি দাগ', en: 'Small brown spots' }, hint: { bn: 'দুটি সম্ভাবনা', en: 'Top-2 + retake' } },
  { id: 'unsure', leaf: 'blight', title: { bn: 'পাতার আগা হলুদ', en: 'Yellow leaf tip' }, hint: { bn: 'আমি নিশ্চিত নই', en: 'I am not sure' } },
  { id: 'notRice', leaf: 'banana', title: { bn: 'অন্য গাছের পাতা', en: 'Not a rice leaf' }, hint: { bn: 'ছবি বাতিল', en: 'Rejected input' } },
  { id: 'blurry', leaf: 'blurry', title: { bn: 'ঝাপসা ছবি', en: 'Blurry photo' }, hint: { bn: 'আবার তুলুন', en: 'Quality check' } },
]

const T = {
  appTag: { bn: 'ধানের পাতার রোগ বুঝুন, সহজ বাংলায়', en: 'Understand rice leaf problems, in simple Bangla' },
  scan: { bn: 'পাতার ছবি তুলুন', en: 'Take a leaf photo' },
  history: { bn: 'আগের পরীক্ষা', en: 'Past checks' },
  offline: { bn: 'ইন্টারনেট ছাড়াও চলবে (পরিকল্পিত)', en: 'Works offline (planned)' },
  guideTitle: { bn: 'ভালো ছবির নিয়ম', en: 'How to take a good photo' },
  guide: {
    bn: ['একটি পাতা, কাছ থেকে', 'দিনের আলোতে, ছায়ায় নয়', 'হাত স্থির রাখুন', 'দাগওয়ালা অংশ ফ্রেমের মাঝে'],
    en: ['One leaf, close up', 'Daylight, not shade', 'Hold steady', 'Spots in the middle of the frame'],
  },
  pick: { bn: 'ডেমো: একটি নমুনা ছবি বেছে নিন', en: 'Demo: pick a sample photo' },
  checking: { bn: 'ছবি পরীক্ষা হচ্ছে…', en: 'Checking the photo…' },
  checks: {
    bn: ['ছবির ধরন ও আকার', 'আলো যথেষ্ট কিনা', 'ছবি পরিষ্কার কিনা', 'এটা ধানের পাতা কিনা', 'রোগ ও নিশ্চয়তা যাচাই'],
    en: ['File type and size', 'Enough light', 'Sharp, not blurry', 'Is it a rice leaf?', 'Condition and confidence'],
  },
  sample: { bn: 'নমুনা ফলাফল · আসল AI নয়', en: 'Sample result · not a live AI' },
  next: { bn: 'এখন কী করবেন', en: 'What to do now' },
  listen: { bn: 'শুনুন', en: 'Listen' },
  again: { bn: 'আবার পরীক্ষা করুন', en: 'Check again' },
  call: { bn: '১৬১২৩-এ কল করুন', en: 'Call 16123' },
  send: { bn: 'কৃষি কর্মকর্তাকে পাঠান', en: 'Send to an officer' },
  sent: { bn: 'আপনার সম্মতিতে পাঠানো হয়েছে (ডেমো)', en: 'Sent with your consent (demo)' },
  noPesticide: { bn: 'আমরা কোনো কীটনাশকের নাম বা মাত্রা বলি না। ওষুধের জন্য কৃষি কর্মকর্তার পরামর্শ নিন।', en: 'We never name pesticides or doses. Ask an agriculture officer before using any chemical.' },
}

const RESULT: Record<Outcome, {
  tone: 'ok' | 'warn' | 'stop'; head: Record<Lang, string>; sub: Record<Lang, string>
  bars?: { name: Record<Lang, string>; p: number }[]; steps: Record<Lang, string[]>
}> = {
  confident: {
    tone: 'ok',
    head: { bn: 'সম্ভবত: ব্লাস্ট রোগ', en: 'Likely: Rice blast' },
    sub: { bn: 'নিশ্চয়তা বেশি (নমুনা ৯১%)', en: 'High confidence (sample 91%)' },
    bars: [{ name: { bn: 'ব্লাস্ট', en: 'Leaf blast' }, p: 91 }, { name: { bn: 'বাদামি দাগ', en: 'Brown spot' }, p: 5 }, { name: { bn: 'অন্যান্য', en: 'Other' }, p: 4 }],
    steps: {
      bn: ['আশেপাশের ৫-১০টি গাছ দেখুন, দাগ ছড়াচ্ছে কিনা', 'জমিতে পানি ধরে রাখুন, ইউরিয়া সার আপাতত কম দিন', '২-৩ দিনের মধ্যে উপসহকারী কৃষি কর্মকর্তাকে দেখান', 'আক্রান্ত অংশের ছবি সংরক্ষণ করুন'],
      en: ['Check 5-10 nearby plants for spreading spots', 'Keep water in the field; hold back extra urea for now', 'Show the field to your local agriculture officer within 2-3 days', 'Save photos of the affected area'],
    },
  },
  top2: {
    tone: 'warn',
    head: { bn: 'দুটির একটি হতে পারে', en: 'Could be one of two' },
    sub: { bn: 'নিশ্চিত হতে আরেকটি ছবি তুলুন', en: 'Take one more photo to be sure' },
    bars: [{ name: { bn: 'বাদামি দাগ', en: 'Brown spot' }, p: 54 }, { name: { bn: 'সরু বাদামি দাগ', en: 'Narrow brown spot' }, p: 38 }, { name: { bn: 'অন্যান্য', en: 'Other' }, p: 8 }],
    steps: {
      bn: ['দাগ গোল না লম্বা, ভালো করে দেখুন', 'অন্য একটি আক্রান্ত পাতার ছবি তুলুন', 'দিনের আলোতে, কাছ থেকে তুলুন'],
      en: ['Look closely: are the spots round or long and thin?', 'Photograph a second affected leaf', 'Use daylight and come close'],
    },
  },
  unsure: {
    tone: 'stop',
    head: { bn: 'আমি নিশ্চিত নই', en: 'I am not sure' },
    sub: { bn: 'ভুল বলার চেয়ে বিশেষজ্ঞের কাছে পাঠানো ভালো', en: 'Better to ask an expert than to guess' },
    steps: {
      bn: ['কৃষি কল সেন্টার ১৬১২৩-এ কল করুন (২৫ পয়সা/মিনিট)', 'অথবা আপনার সম্মতিতে ছবি কৃষি কর্মকর্তাকে পাঠান', 'নিজে থেকে কোনো ওষুধ দেবেন না'],
      en: ['Call Krishi Call Centre 16123 (25 paisa/min)', 'Or send the photo to an officer with your consent', 'Do not apply any chemical on your own'],
    },
  },
  notRice: {
    tone: 'stop',
    head: { bn: 'ধানের পাতা পাওয়া যায়নি', en: 'No rice leaf found' },
    sub: { bn: 'এই অ্যাপ শুধু ধানের পাতা পরীক্ষা করে', en: 'This app only checks rice leaves' },
    steps: { bn: ['একটি ধানের পাতার ছবি তুলুন', 'পাতাটি ফ্রেমের বেশিরভাগ জায়গা জুড়ে রাখুন'], en: ['Photograph a rice leaf', 'Let the leaf fill most of the frame'] },
  },
  blurry: {
    tone: 'warn',
    head: { bn: 'ছবি ঝাপসা হয়েছে', en: 'The photo is blurry' },
    sub: { bn: 'রোগ বোঝার আগে পরিষ্কার ছবি দরকার', en: 'We need a sharp photo before judging' },
    steps: { bn: ['হাত স্থির রাখুন', 'পাতার উপর ট্যাপ করে ফোকাস করুন', 'আলোর দিকে মুখ করে তুলুন'], en: ['Hold the phone steady', 'Tap the leaf to focus', 'Face the light'] },
  },
}

// Which check fails for each outcome (index into T.checks); -1 means all pass.
const FAIL_AT: Record<Outcome, number> = { confident: -1, top2: -1, unsure: -1, notRice: 3, blurry: 2 }

const HISTORY = [
  { d: '28 Nov', leaf: 'blast' as LeafKind, r: { bn: 'ব্লাস্ট · নিশ্চিত', en: 'Blast · confident' } },
  { d: '21 Nov', leaf: 'brownspot' as LeafKind, r: { bn: 'বাদামি দাগ / সরু বাদামি দাগ', en: 'Brown spot / narrow brown spot' } },
  { d: '14 Nov', leaf: 'healthy' as LeafKind, r: { bn: 'সুস্থ পাতা', en: 'Healthy leaf' } },
]

export default function Farmer() {
  const [lang, setLang] = useState<Lang>('bn')
  const [step, setStep] = useState<Step>('home')
  const [sc, setSc] = useState<Scenario>(SCENARIOS[0])
  const [tick, setTick] = useState(0)
  const [sent, setSent] = useState(false)
  const t = (k: keyof typeof T) => (T[k] as Record<Lang, string>)[lang]

  useEffect(() => {
    if (step !== 'checking') return
    const fail = FAIL_AT[sc.id]
    const stop = fail === -1 ? T.checks.en.length : fail + 1
    if (tick >= stop) { const id = setTimeout(() => setStep('result'), 450); return () => clearTimeout(id) }
    const id = setTimeout(() => setTick((n) => n + 1), 380)
    return () => clearTimeout(id)
  }, [step, tick, sc])

  const start = (s: Scenario) => { setSc(s); setTick(0); setSent(false); setStep('checking') }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid lg:grid-cols-[1fr_400px] gap-10 items-start">
      <section className="hidden lg:block sticky top-24">
        <p className="text-sm font-medium text-paddy-700 uppercase tracking-wide">Farmer app · core user flow</p>
        <h1 className="text-3xl font-bold mt-2 text-paddy-900">Photo → checks → one honest answer</h1>
        <p className="mt-3 text-stone-600 max-w-lg">
          Try the five sample photos. Each one shows a different planned outcome: a confident result, two possible
          conditions with a retake tip, an honest "I am not sure" that routes to 16123, a rejected non-rice photo, and a
          blurry photo caught before any diagnosis.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-stone-700">
          {['Bangla first, with voice playback for low-literacy users', 'Photo quality and rice-leaf checks run before any diagnosis',
            'Next actions instead of chemical names; no pesticide doses ever', 'Uncertain cases go to an officer or Krishi Call Centre 16123',
          ].map((x) => <li key={x} className="flex gap-2"><Check className="text-paddy-500 shrink-0" size={18} />{x}</li>)}
        </ul>
        <p className="mt-6 text-xs text-stone-500 max-w-lg">
          Round 1 rule: this prototype is frontend only. Results are scripted samples. The real on-device model is built
          during the 11-20 December build window.
        </p>
      </section>

      {/* Phone frame */}
      <div className="mx-auto w-full max-w-[400px] rounded-[2.2rem] border-[10px] border-stone-900 bg-white shadow-2xl overflow-hidden">
        <div className="bn min-h-[720px] flex flex-col">
          <div className="bg-paddy-900 text-white px-4 py-3 flex items-center justify-between">
            {step !== 'home'
              ? <button onClick={() => setStep('home')} aria-label="Back" className="p-1"><ArrowLeft size={20} /></button>
              : <span className="font-semibold">AgroLeaf AI</span>}
            <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="flex items-center gap-1 text-xs bg-white/15 rounded-full px-3 py-1">
              <Languages size={14} />{lang === 'bn' ? 'English' : 'বাংলা'}
            </button>
          </div>

          {step === 'home' && (
            <div className="flex-1 p-5 flex flex-col gap-4">
              <div className="rounded-2xl bg-paddy-50 p-5">
                <LeafArt kind="healthy" className="w-full rounded-xl" />
                <p className="mt-3 text-lg font-semibold text-paddy-900">{t('appTag')}</p>
                <p className="text-xs text-stone-500 mt-1">{t('offline')}</p>
              </div>
              <button onClick={() => setStep('capture')}
                className="w-full rounded-2xl bg-paddy-700 hover:bg-paddy-900 text-white py-5 text-xl font-semibold flex items-center justify-center gap-3">
                <Camera size={26} />{t('scan')}
              </button>
              <button onClick={() => setStep('history')}
                className="w-full rounded-2xl border border-stone-300 py-3 flex items-center justify-center gap-2 text-stone-700">
                <Clock size={18} />{t('history')}
              </button>
              <a href="tel:16123" className="mt-auto rounded-xl bg-amber-50 border border-amber-200 p-3 flex items-center gap-3 text-sm text-amber-900">
                <Phone size={18} />{lang === 'bn' ? 'জরুরি সাহায্য: কৃষি কল সেন্টার ১৬১২৩' : 'Urgent help: Krishi Call Centre 16123'}
              </a>
            </div>
          )}

          {step === 'capture' && (
            <div className="flex-1 p-5 flex flex-col gap-4">
              <div className="relative rounded-2xl bg-stone-900 aspect-[4/3] grid place-items-center overflow-hidden">
                <div className="absolute inset-6 border-2 border-dashed border-green-300 rounded-xl" />
                <Sun className="absolute top-3 right-3 text-straw" size={20} />
                <p className="text-green-200 text-sm px-8 text-center">{lang === 'bn' ? 'পাতাটি দাগের মধ্যে রাখুন' : 'Fit the leaf inside the guide'}</p>
              </div>
              <div>
                <p className="font-semibold text-paddy-900">{t('guideTitle')}</p>
                <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">
                  {T.guide[lang].map((g) => <li key={g} className="rounded-lg bg-paddy-50 px-2 py-1.5 flex gap-1.5"><Check size={16} className="text-paddy-500 shrink-0 mt-0.5" />{g}</li>)}
                </ul>
              </div>
              <p className="text-sm font-medium text-stone-600">{t('pick')}</p>
              <div className="grid grid-cols-2 gap-2">
                {SCENARIOS.map((s) => (
                  <button key={s.id} onClick={() => start(s)}
                    className="text-left rounded-xl border border-stone-200 hover:border-paddy-500 overflow-hidden">
                    <LeafArt kind={s.leaf} className="w-full" />
                    <div className="p-2">
                      <p className="text-sm font-medium leading-tight">{s.title[lang]}</p>
                      <p className="text-xs text-stone-500">{s.hint[lang]}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'checking' && (
            <div className="flex-1 p-5 flex flex-col gap-5">
              <div className="relative rounded-2xl overflow-hidden">
                <LeafArt kind={sc.leaf} className="w-full" />
                <div className="scanline absolute left-0 right-0 h-0.5 bg-green-400 shadow-[0_0_12px_#4ade80]" />
              </div>
              <p className="font-semibold text-paddy-900">{t('checking')}</p>
              <ul className="space-y-2">
                {T.checks[lang].map((c, i) => {
                  const failed = FAIL_AT[sc.id] === i && tick > i
                  const done = tick > i && !failed
                  return (
                    <li key={c} className={`flex items-center gap-3 rounded-lg px-3 py-2 ${failed ? 'bg-red-50 text-red-800' : done ? 'bg-paddy-50' : 'text-stone-400'}`}>
                      {failed ? <XCircle size={18} /> : done ? <CheckCircle2 size={18} className="text-paddy-500" /> : <span className="size-[18px] rounded-full border-2 border-stone-300" />}
                      {c}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {step === 'result' && <Result lang={lang} sc={sc} sent={sent} onSend={() => setSent(true)} onAgain={() => setStep('capture')} t={t} />}

          {step === 'history' && (
            <div className="flex-1 p-5 space-y-3">
              <p className="font-semibold text-paddy-900">{t('history')}</p>
              {HISTORY.map((h) => (
                <div key={h.d} className="flex gap-3 items-center rounded-xl border border-stone-200 p-2">
                  <LeafArt kind={h.leaf} className="w-20 rounded-lg" />
                  <div><p className="text-sm font-medium">{h.r[lang]}</p><p className="text-xs text-stone-500">{h.d} 2026</p></div>
                </div>
              ))}
              <p className="text-xs text-stone-500">{lang === 'bn' ? 'ইতিহাস শুধু আপনার ফোনে থাকে। চাইলে সব মুছে ফেলতে পারবেন।' : 'History stays on your phone only. You can delete it at any time.'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Result({ lang, sc, sent, onSend, onAgain, t }: {
  lang: Lang; sc: Scenario; sent: boolean; onSend: () => void; onAgain: () => void; t: (k: keyof typeof T) => string
}) {
  const r = RESULT[sc.id]
  const tone = {
    ok: { box: 'bg-green-50 border-green-300', icon: <CheckCircle2 className="text-green-700" size={28} /> },
    warn: { box: 'bg-amber-50 border-amber-300', icon: <AlertTriangle className="text-amber-600" size={28} /> },
    stop: { box: 'bg-sky-50 border-sky-300', icon: <HelpCircle className="text-sky-700" size={28} /> },
  }[r.tone]
  const expertRoute = sc.id === 'unsure'

  return (
    <div className="flex-1 p-5 flex flex-col gap-4">
      <span className="self-start text-[11px] rounded-full bg-straw/60 px-2 py-0.5 text-paddy-900">{t('sample')}</span>
      <div className={`rounded-2xl border-2 p-4 ${tone.box}`}>
        <div className="flex items-center gap-3">{tone.icon}<div>
          <p className="text-xl font-bold">{r.head[lang]}</p>
          <p className="text-sm text-stone-600">{r.sub[lang]}</p>
        </div></div>
        {r.bars && (
          <div className="mt-4 space-y-2">
            {r.bars.map((b) => (
              <div key={b.name.en}>
                <div className="flex justify-between text-sm"><span>{b.name[lang]}</span><span>{b.p}%</span></div>
                <div className="h-2 rounded bg-white"><div className="h-2 rounded bg-paddy-500" style={{ width: `${b.p}%` }} /></div>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => alert(lang === 'bn' ? 'ডেমো: বাংলা ভয়েস রেকর্ডিং বিল্ড পর্বে যোগ হবে' : 'Demo: recorded Bangla voice is added in the build phase')}
          className="mt-4 flex items-center gap-2 text-sm rounded-full bg-white border border-stone-300 px-3 py-1.5">
          <Volume2 size={16} />{t('listen')}
        </button>
      </div>

      <div>
        <p className="font-semibold text-paddy-900">{t('next')}</p>
        <ol className="mt-2 space-y-2">
          {r.steps[lang].map((s, i) => (
            <li key={s} className="flex gap-3 text-sm"><span className="grid place-items-center size-6 shrink-0 rounded-full bg-paddy-700 text-white text-xs">{i + 1}</span>{s}</li>
          ))}
        </ol>
      </div>

      {expertRoute && (
        <div className="grid gap-2">
          <a href="tel:16123" className="rounded-xl bg-paddy-700 text-white py-3 flex items-center justify-center gap-2 font-semibold"><Phone size={18} />{t('call')}</a>
          <button onClick={onSend} disabled={sent}
            className="rounded-xl border border-paddy-700 text-paddy-900 py-3 flex items-center justify-center gap-2 disabled:opacity-60">
            {sent ? <><Check size={18} />{t('sent')}</> : <><Send size={18} />{t('send')}</>}
          </button>
        </div>
      )}

      <p className="text-xs text-stone-500 bg-stone-100 rounded-lg p-2">{t('noPesticide')}</p>
      <button onClick={onAgain} className="mt-auto rounded-xl border border-stone-300 py-3 flex items-center justify-center gap-2"><RotateCcw size={18} />{t('again')}</button>
    </div>
  )
}
