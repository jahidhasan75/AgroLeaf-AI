import { useEffect, useState } from 'react'
import {
  AlertTriangle, ArrowLeft, Ban, CalendarDays, Check, CheckCircle2, CloudRain, Eye, EyeOff, HelpCircle, Phone, RotateCcw,
  FileText, Gauge, Send, Share2, ShieldAlert, Sprout, ThumbsDown, ThumbsUp, Volume2, X,
} from 'lucide-react'
import { useLang, type Txt } from '../lib/i18n'
import { OUTCOMES, PLACES, PLACE_BN, store, useStore, type Case } from '../lib/store'
import { DISEASES, type ClassId } from '../data/diseases'
import { RISK_UI, STAGES, STAGE_RISK, STAGE_TIP, sevBand, type Stage } from '../data/extras'

const TIER: Record<string, { label: Txt; tone: string; icon: React.ReactNode }> = {
  high: { label: { bn: 'নিশ্চিত ফলাফল', en: 'Confident result' }, tone: 'bg-green-50 border-green-300 text-green-900', icon: <CheckCircle2 className="text-green-700" /> },
  top2: { label: { bn: 'দুটি সম্ভাবনা', en: 'Two possibilities' }, tone: 'bg-amber-50 border-amber-300 text-amber-900', icon: <AlertTriangle className="text-amber-600" /> },
  unsure: { label: { bn: 'আমি নিশ্চিত নই', en: 'I am not sure' }, tone: 'bg-sky-50 border-sky-300 text-sky-900', icon: <HelpCircle className="text-sky-700" /> },
  notRice: { label: { bn: 'ধানের পাতা পাওয়া যায়নি', en: 'No rice leaf found' }, tone: 'bg-stone-100 border-stone-300 text-stone-900', icon: <Ban className="text-stone-700" /> },
  quality: { label: { bn: 'ছবি ঝাপসা', en: 'Photo is blurry' }, tone: 'bg-orange-50 border-orange-300 text-orange-900', icon: <ShieldAlert className="text-orange-600" /> },
}
const SEV: Record<string, { label: Txt; cls: string }> = {
  none: { label: { bn: 'চিন্তার কিছু নেই', en: 'No concern' }, cls: 'bg-green-100 text-green-800' },
  moderate: { label: { bn: 'মাঝারি', en: 'Moderate' }, cls: 'bg-amber-100 text-amber-800' },
  high: { label: { bn: 'দ্রুত ব্যবস্থা নিন', en: 'Act fast' }, cls: 'bg-red-100 text-red-800' },
}
const AREA: Record<string, Txt> = { small: { bn: 'পাতার অল্প অংশে', en: 'Small area' }, medium: { bn: 'পাতার মাঝারি অংশে', en: 'Medium area' }, large: { bn: 'পাতার বড় অংশে', en: 'Large area' } }

// Symptom questions that separate look-alike pairs (top-2 state).
const QUESTIONS: { q: Txt; yes: ClassId }[] = [
  { q: { bn: 'দাগ কি চোখ বা মাকুর মতো, মাঝখানে ধূসর-সাদা?', en: 'Are the spots eye-shaped with a grey-white centre?' }, yes: 'blast' },
  { q: { bn: 'দাগ কি খুব ছোট, কালো আর সামান্য উঁচু?', en: 'Are the spots tiny, black and slightly raised?' }, yes: 'leaf_smut' },
]

export default function Result() {
  const { tx, t, num, lang } = useLang()
  const { current, feedback } = useStore()
  const [stage, setStage] = useState<Stage>(() => (localStorage.getItem('agroleaf.stage') as Stage) || 'tillering')
  const pickStage = (s: Stage) => { setStage(s); localStorage.setItem('agroleaf.stage', s) }
  const [heat, setHeat] = useState(false)
  const [tab, setTab] = useState<'symptoms' | 'causes' | 'prevention'>('symptoms')
  const [answers, setAnswers] = useState<Record<number, boolean>>({})
  const [consent, setConsent] = useState(false)
  const [sent, setSent] = useState<Case | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  if (!current) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="text-stone-600">{tx('এখনো কোনো ছবি স্ক্যান করা হয়নি।', 'No photo scanned yet.')}</p>
        <a href="#/scan" className="mt-4 inline-block rounded-xl bg-paddy-700 text-white px-5 py-3">{tx('স্ক্যান করুন', 'Scan a leaf')}</a>
      </div>
    )
  }

  const o = OUTCOMES[current.key]
  const tier = TIER[o.tier]
  const top = o.probs[0] ? DISEASES[o.probs[0].id] : null
  const isDiag = o.tier === 'high' || o.tier === 'top2' || o.tier === 'unsure'
  const leaning = Object.entries(answers).filter(([, v]) => v).map(([i]) => QUESTIONS[Number(i)].yes)[0]

  const speak = () => {
    const synth = window.speechSynthesis
    if (!synth) return
    synth.cancel()
    const text = top && o.tier === 'high'
      ? `${t(top.name)}. ${t(top.summary)} ${t(top.plan.today)}।`
      : t(tier.label)
    const u = new SpeechSynthesisUtterance(text)
    const v = synth.getVoices().find((x) => x.lang.startsWith(lang === 'bn' ? 'bn' : 'en'))
    if (v) u.voice = v
    u.lang = lang === 'bn' ? 'bn-BD' : 'en-US'
    synth.speak(u)
  }

  const summaryText = `AgroLeaf AI · ${current.id}\n${t(tier.label)}${top && o.tier === 'high' ? `: ${t(top.name)} (${o.probs[0].p}%)` : ''}\n${tx('ফসল: ধান', 'Crop: rice')}\n${o.probs.map((p) => `${t(DISEASES[p.id].name)} ${p.p}%`).join(', ')}`
  const share = async () => {
    if (navigator.share) { try { await navigator.share({ title: 'AgroLeaf AI', text: summaryText }) } catch { /* cancelled */ } }
    else { await navigator.clipboard?.writeText(summaryText); setCopied(true); setTimeout(() => setCopied(false), 1800) }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between">
        <a href="#/scan" className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-paddy-700"><ArrowLeft size={16} />{tx('নতুন স্ক্যান', 'New scan')}</a>
        <span className="text-xs rounded-full bg-straw/50 px-3 py-1 text-paddy-900">{tx('নমুনা ফলাফল · আসল AI নয়', 'Sample result · not a live AI')}</span>
      </div>

      <div className="mt-4 grid lg:grid-cols-[1fr_1.15fr] gap-6 items-start">
        {/* LEFT: photo + why */}
        <div className="lg:sticky lg:top-24 space-y-3">
          <div className="relative rounded-3xl overflow-hidden bg-stone-900 aspect-[4/3] lg:aspect-square">
            <img src={current.img} alt="" className="size-full object-cover" />
            {heat && o.heat?.map((h, i) => (
              <span key={i} className="absolute rounded-full mix-blend-screen pointer-events-none"
                style={{ left: `${h.x - h.r}%`, top: `${h.y - h.r}%`, width: `${h.r * 2}%`, height: `${h.r * 2}%`, background: 'radial-gradient(circle, rgba(255,60,0,.85), rgba(255,200,0,.45) 45%, transparent 70%)' }} />
            ))}
          </div>
          {o.heat && (
            <button onClick={() => setHeat(!heat)} className="w-full rounded-2xl bg-white border border-stone-200 p-3 flex items-center gap-3 text-left hover:border-paddy-500">
              {heat ? <EyeOff size={20} className="text-paddy-700" /> : <Eye size={20} className="text-paddy-700" />}
              <span className="flex-1"><b className="text-sm">{tx('কেন এই উত্তর?', 'Why this answer?')}</b><br /><span className="text-xs text-stone-500">{tx('লাল অংশে মডেল বেশি গুরুত্ব দিয়েছে (নমুনা হিটম্যাপ)', 'Red = where the model looked most (sample heatmap)')}</span></span>
              {o.area && <span className="text-xs rounded-full bg-paddy-50 px-2 py-1">{t(AREA[o.area])}</span>}
            </button>
          )}
          <p className="text-xs text-stone-400">{tx('স্ক্যান', 'Scan')} {current.id} · {tx('ছবি শুধু এই ফোনে', 'photo stays on this phone')}</p>
        </div>

        {/* RIGHT */}
        <div className="space-y-4">
          <div className={`pop rounded-3xl border-2 p-5 ${tier.tone}`}>
            <div className="flex items-center gap-2 text-sm font-semibold">{tier.icon}{t(tier.label)}</div>

            {o.tier === 'high' && top && (
              <>
                <h1 className="mt-2 text-3xl font-bold text-paddy-900">{t(top.name)}</h1>
                <p className="text-sm text-stone-600 italic">{t(top.sci)}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className={`text-xs rounded-full px-2.5 py-1 font-medium ${SEV[top.severity].cls}`}>{t(SEV[top.severity].label)}</span>
                </div>
                <p className="mt-3 text-stone-700">{t(top.summary)}</p>
              </>
            )}
            {o.tier === 'top2' && (
              <>
                <h1 className="mt-2 text-2xl font-bold">{t(DISEASES[o.probs[0].id].name)} {tx('অথবা', 'or')} {t(DISEASES[o.probs[1].id].name)}</h1>
                <p className="mt-1 text-stone-700">{tx('দুটো দেখতে কাছাকাছি। নিচের ২টা প্রশ্নের উত্তর দিন, আর আরেকটা ছবি তুলুন।', 'They look alike. Answer 2 questions below and take one more photo.')}</p>
              </>
            )}
            {o.tier === 'unsure' && (
              <>
                <h1 className="mt-2 text-2xl font-bold">{tx('ভুল বলার চেয়ে না বলা ভালো', 'Better to say so than to guess')}</h1>
                <p className="mt-1 text-stone-700">{tx('এই ছবি দেখে মডেল কোন রোগ, তা নিশ্চিত হতে পারছে না। একজন বিশেষজ্ঞ দেখলে সঠিক উত্তর পাবেন।', 'The model is split between several conditions for this photo. An expert should look at it.')}</p>
              </>
            )}
            {o.tier === 'notRice' && (
              <>
                <h1 className="mt-2 text-2xl font-bold">{tx('এটা ধানের পাতা মনে হচ্ছে না', 'This does not look like a rice leaf')}</h1>
                <p className="mt-1 text-stone-700">{tx('আমরা শুধু ধানের পাতা পরীক্ষা করি। অন্য কিছুর উপর অনুমান করে ভুল পরামর্শ দিই না।', 'We only check rice leaves, and we do not guess on anything else.')}</p>
              </>
            )}
            {o.tier === 'quality' && (
              <>
                <h1 className="mt-2 text-2xl font-bold">{tx('ছবিটা পরিষ্কার নয়', 'The photo is not sharp')}</h1>
                <p className="mt-1 text-stone-700">{tx('ঝাপসা ছবিতে রোগ বললে ভুল হতে পারে, তাই এখনো কিছু বলছি না।', 'A blurry photo could mislead, so we are not judging it yet.')}</p>
              </>
            )}

            {isDiag && (
              <div className="mt-4 space-y-2">
                {o.probs.map((p, i) => (
                  <div key={p.id}>
                    <div className="flex justify-between text-sm"><span className={i === 0 ? 'font-semibold' : ''}>{t(DISEASES[p.id].name)}</span><span>{num(p.p)}%</span></div>
                    <div className="h-2.5 rounded-full bg-white/80"><div className={`h-2.5 rounded-full ${i === 0 ? 'bg-paddy-700' : 'bg-paddy-200'}`} style={{ width: `${p.p}%` }} /></div>
                  </div>
                ))}
                <p className="text-xs text-stone-500 pt-1">{tx('পরিকল্পিত: অ্যাপ ৯০% বললে, ১০০ বারে প্রায় ৯০ বার ঠিক হবে।', 'Planned: calibrated confidence, so "90%" should be right about 90 times in 100.')}</p>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={speak} className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-300 px-4 py-2 text-sm"><Volume2 size={16} />{tx('শুনুন', 'Listen')}</button>
              <button onClick={share} className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-300 px-4 py-2 text-sm">{copied ? <Check size={16} /> : <Share2 size={16} />}{copied ? tx('কপি হয়েছে', 'Copied') : tx('শেয়ার', 'Share')}</button>
              {isDiag && <a href="#/report" className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-300 px-4 py-2 text-sm"><FileText size={16} />{tx('রিপোর্ট', 'Report')}</a>}
            </div>
          </div>

          {/* CONFIDENT: severity estimate (sample) */}
          {o.tier === 'high' && o.sevPct !== undefined && (() => {
            const b = sevBand(o.sevPct)
            return (
              <div className="rounded-3xl bg-white border border-stone-200 p-5">
                <p className="font-semibold text-paddy-900 flex items-center gap-2"><Gauge size={18} />{tx('রোগ কতটা ছড়িয়েছে', 'How far it has spread')}</p>
                <div className="mt-3 flex items-end gap-3"><span className={`text-4xl font-bold ${b.cls}`}>{num(o.sevPct)}%</span><span className="pb-1 text-sm">{tx('পাতার অংশ আক্রান্ত', 'of the leaf area affected')} · <b className={b.cls}>{t(b.label)}</b></span></div>
                <div className="mt-3 relative h-3 rounded-full bg-gradient-to-r from-green-400 via-amber-400 to-red-500">
                  <span className="absolute -top-1 size-5 rounded-full bg-white border-2 border-stone-800" style={{ left: `calc(${Math.min(o.sevPct * 2, 100)}% - 10px)` }} />
                </div>
                <div className="mt-1 flex justify-between text-[11px] text-stone-500"><span>{tx('হালকা <৫%', 'Mild <5%')}</span><span>{tx('মাঝারি ৫-২৫%', 'Moderate 5-25%')}</span><span>{tx('গুরুতর >২৫%', 'Severe >25%')}</span></div>
                <p className="mt-2 text-xs text-stone-500">{tx('নমুনা মান। পরিকল্পিত: হিটম্যাপের দাগের অংশ মেপে হিসাব।', 'Sample value. Planned: measured from the lesion area in the heatmap.')}</p>
              </div>
            )
          })()}

          {/* CONFIDENT: growth-stage-aware guidance */}
          {o.tier === 'high' && top && (
            <div className="rounded-3xl bg-white border border-stone-200 p-5">
              <p className="font-semibold text-paddy-900 flex items-center gap-2"><Sprout size={18} />{tx('ধান এখন কোন পর্যায়ে?', 'What stage is your rice at?')}</p>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {STAGES.map((st) => (
                  <button key={st.id} onClick={() => pickStage(st.id)} aria-pressed={stage === st.id}
                    className={`rounded-xl border p-2 text-left text-sm ${stage === st.id ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-300'}`}>
                    <b>{t(st.name)}</b><span className="block text-[11px] opacity-70">{t(st.days)}</span>
                  </button>
                ))}
              </div>
              {(() => {
                const r = STAGE_RISK[top.id][stage]
                const tip = STAGE_TIP[top.id]?.[stage]
                return (
                  <div className="pop mt-3 rounded-2xl bg-paddy-50 p-3 text-sm space-y-1" key={stage}>
                    <span className={`inline-block text-xs rounded-full px-2 py-0.5 ${RISK_UI[r].cls}`}>{t(RISK_UI[r].label)}</span>
                    {tip && <p className="font-medium">{t(tip)}</p>}
                    <p className="text-stone-600">{t(STAGES.find((x) => x.id === stage)!.note)}</p>
                  </div>
                )
              })()}
            </div>
          )}

          {/* TOP-2: symptom questions */}
          {o.tier === 'top2' && (
            <div className="rounded-3xl bg-white border border-stone-200 p-5">
              <p className="font-semibold text-paddy-900">{tx('২টা প্রশ্ন, পাতাটা দেখে উত্তর দিন', '2 questions: look at the leaf and answer')}</p>
              {QUESTIONS.map((q, i) => (
                <div key={i} className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2 justify-between rounded-2xl bg-paddy-50 p-3">
                  <span className="text-sm">{t(q.q)}</span>
                  <div className="flex gap-2 shrink-0">
                    {[true, false].map((v) => (
                      <button key={String(v)} onClick={() => setAnswers({ ...answers, [i]: v })}
                        className={`rounded-full px-4 py-1.5 text-sm border ${answers[i] === v ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-300'}`}>{v ? tx('হ্যাঁ', 'Yes') : tx('না', 'No')}</button>
                    ))}
                  </div>
                </div>
              ))}
              {leaning && <p className="pop mt-3 rounded-xl bg-green-50 border border-green-200 p-3 text-sm">{tx('আপনার উত্তর অনুযায়ী বেশি মিলছে:', 'Your answers point to:')} <b>{t(DISEASES[leaning].name)}</b>. {tx('নিশ্চিত হতে আরেকটা ছবি তুলুন বা কর্মকর্তাকে দেখান।', 'Take one more photo or show an officer to be sure.')}</p>}
              <a href="#/scan" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-paddy-700"><RotateCcw size={16} />{tx('আরেকটা ছবি তুলুন', 'Take another photo')}</a>
            </div>
          )}

          {/* NOT SURE: 16123 case card + send to officer */}
          {(o.tier === 'unsure' || o.tier === 'top2') && (
            <div className="rounded-3xl bg-white border border-stone-200 p-5">
              <p className="font-semibold text-paddy-900">{tx('বিশেষজ্ঞের সাহায্য নিন', 'Get an expert to look')}</p>
              <div className="mt-3 rounded-2xl bg-stone-50 border border-dashed border-stone-300 p-4 text-sm">
                <p className="text-xs text-stone-500 mb-1">{tx('১৬১২৩-এ কল করলে এটা বলুন', 'Say this when you call 16123')}</p>
                <p>{tx(`"আমার ধানের পাতায় সমস্যা। অ্যাপ বলছে ${o.probs.slice(0, 2).map((p) => DISEASES[p.id].name.bn).join(' বা ')} হতে পারে, তবে অ্যাপ নিশ্চিত নয়। কেস নম্বর ${current.id}।"`, `"My rice leaves have a problem. The app says it may be ${o.probs.slice(0, 2).map((p) => DISEASES[p.id].name.en).join(' or ')}, but it is not sure. Case number ${current.id}."`)}</p>
              </div>
              <div className="mt-3 grid sm:grid-cols-2 gap-2">
                <a href="tel:16123" className="rounded-2xl bg-paddy-700 text-white py-3 flex items-center justify-center gap-2 font-semibold"><Phone size={18} />{tx('১৬১২৩-এ কল করুন', 'Call 16123')}</a>
                {sent ? (
                  <a href="#/officer" className="rounded-2xl bg-green-50 border border-green-300 text-green-900 py-3 flex items-center justify-center gap-2 text-sm"><Check size={18} />{tx('পাঠানো হয়েছে', 'Sent')} · {sent.id}</a>
                ) : (
                  <button onClick={() => setConsent(true)} className="rounded-2xl border-2 border-paddy-700 text-paddy-900 py-3 flex items-center justify-center gap-2 font-semibold"><Send size={18} />{tx('কৃষি কর্মকর্তাকে পাঠান', 'Send to an officer')}</button>
                )}
              </div>
              {sent && <p className="mt-2 text-xs text-stone-500">{tx('উত্তর এলে হোম ও ইতিহাসে দেখাবে। ডেমো: "কর্মকর্তা" পেজে গিয়ে নিজেই উত্তর দিয়ে দেখুন।', 'The reply will show on Home and History. Demo: open the Officer page and reply yourself.')}</p>}
            </div>
          )}

          {/* NOT RICE / QUALITY: guidance */}
          {(o.tier === 'notRice' || o.tier === 'quality') && (
            <div className="rounded-3xl bg-white border border-stone-200 p-5">
              <p className="font-semibold text-paddy-900">{tx('কী করবেন', 'What to do')}</p>
              <ul className="mt-2 space-y-2 text-sm">
                {(o.tier === 'quality'
                  ? [tx('ফোন দুই হাতে স্থির রাখুন', 'Hold the phone with both hands'), tx('পাতার উপর ট্যাপ করে ফোকাস করুন', 'Tap the leaf to focus'), tx('আলোর দিকে মুখ করে তুলুন', 'Face the light')]
                  : [tx('একটা ধানের পাতার ছবি তুলুন', 'Photograph a rice leaf'), tx('পাতাটা ফ্রেমের বেশিরভাগ জুড়ে রাখুন', 'Let the leaf fill most of the frame'), tx('অন্য ফসলের জন্য শীঘ্রই আসছে', 'Other crops are coming soon')]
                ).map((s, i) => <li key={i} className="flex gap-2"><CheckCircle2 size={18} className="text-paddy-500 shrink-0" />{s}</li>)}
              </ul>
              <a href="#/scan" className="mt-4 w-full rounded-2xl bg-paddy-700 text-white py-3 flex items-center justify-center gap-2 font-semibold"><RotateCcw size={18} />{tx('আবার ছবি তুলুন', 'Retake photo')}</a>
            </div>
          )}

          {/* CONFIDENT: disease card + 7-day plan + weather */}
          {o.tier === 'high' && top && (
            <>
              <div className="rounded-3xl bg-white border border-stone-200 p-5">
                <div className="flex gap-1 rounded-xl bg-stone-100 p-1 text-sm">
                  {(['symptoms', 'causes', 'prevention'] as const).map((k) => (
                    <button key={k} onClick={() => setTab(k)} className={`flex-1 rounded-lg py-2 ${tab === k ? 'bg-white shadow font-semibold' : 'text-stone-600'}`}>
                      {k === 'symptoms' ? tx('লক্ষণ', 'Symptoms') : k === 'causes' ? tx('কারণ', 'Causes') : tx('প্রতিরোধ', 'Prevention')}
                    </button>
                  ))}
                </div>
                <ul className="mt-3 space-y-2 text-sm">{top[tab].map((x, i) => <li key={i} className="flex gap-2"><span className="mt-1.5 size-1.5 rounded-full bg-paddy-500 shrink-0" />{t(x)}</li>)}</ul>
                <p className="mt-3 text-xs text-stone-400">{tx('তথ্যসূত্র', 'Source')}: {top.source}</p>
              </div>

              <div className="rounded-3xl bg-white border border-stone-200 p-5">
                <p className="font-semibold text-paddy-900 flex items-center gap-2"><CalendarDays size={18} />{tx('পরবর্তী ৭ দিনের করণীয়', 'Next 7 days')}</p>
                <ol className="mt-3 relative border-l-2 border-paddy-200 ml-3 space-y-4">
                  {[[tx('আজ', 'Today'), top.plan.today], [tx('এই সপ্তাহে', 'This week'), top.plan.week], [tx('৭ দিন পর', 'Day 7'), top.plan.day7], [tx('কখন কল করবেন', 'When to call'), top.expert]].map(([h, p], i) => (
                    <li key={i} className="pl-5 relative">
                      <span className="absolute -left-[9px] top-1 size-4 rounded-full bg-paddy-700 ring-4 ring-white" />
                      <p className="text-xs font-semibold text-paddy-700">{h as string}</p>
                      <p className="text-sm">{t(p as Txt)}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl bg-sky-50 border border-sky-200 p-4 flex gap-3 text-sm">
                <CloudRain className="text-sky-700 shrink-0" />
                <p><b>{tx('আবহাওয়া সতর্কতা (নমুনা)', 'Weather alert (sample)')}:</b> {t(top.weather)} <a href="#/weather" className="underline">{tx('বিস্তারিত', 'Details')}</a></p>
              </div>
            </>
          )}

          {/* Farmer feedback: becomes a label for model review in the build phase */}
          {isDiag && (
            <div className="rounded-3xl bg-white border border-stone-200 p-5">
              <p className="font-semibold text-paddy-900">{tx('উত্তরটা কি মিলেছে?', 'Did this answer match what you see?')}</p>
              {feedback[current.id] ? (
                <p className="pop mt-2 text-sm text-paddy-700 flex items-center gap-2"><Check size={16} />{tx('ধন্যবাদ! আপনার মতামত মডেল যাচাইয়ে কাজে লাগবে।', 'Thank you! Your answer helps us check the model.')}</p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button onClick={() => store.giveFeedback(current.id, 'right')} className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm"><ThumbsUp size={16} />{tx('হ্যাঁ, মিলেছে', 'Yes')}</button>
                  <button onClick={() => store.giveFeedback(current.id, 'wrong')} className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm"><ThumbsDown size={16} />{tx('না, মেলেনি', 'No')}</button>
                  <button onClick={() => store.giveFeedback(current.id, 'unsure')} className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm"><HelpCircle size={16} />{tx('জানি না', "Don't know")}</button>
                </div>
              )}
              <p className="mt-2 text-xs text-stone-500">{tx('"না" বললে কেসটা কর্মকর্তার যাচাইয়ের তালিকায় যাবে (বিল্ড পর্যায়ে)।', '"No" answers go to the officer review queue (build phase).')}</p>
            </div>
          )}

          <p className="rounded-2xl bg-stone-100 p-3 text-xs text-stone-600">{tx('আমরা কোনো কীটনাশকের নাম বা মাত্রা বলি না। ওষুধ ব্যবহারের আগে উপসহকারী কৃষি কর্মকর্তার পরামর্শ নিন।', 'We never name pesticides or doses. Ask your local agriculture officer before using any chemical.')}</p>
        </div>
      </div>

      {/* Consent modal */}
      {consent && (
        <ConsentModal onClose={() => setConsent(false)} onSend={(note, place) => { setSent(store.sendCase(note, place)); setConsent(false) }} />
      )}
    </div>
  )
}

function ConsentModal({ onClose, onSend }: { onClose: () => void; onSend: (note: string, place: string) => void }) {
  const { tx } = useLang()
  const [ok, setOk] = useState(false)
  const [note, setNote] = useState('')
  const [place, setPlace] = useState('Sadar, Mymensingh')
  return (
    <div className="fixed inset-0 z-50 bg-black/50 grid place-items-end sm:place-items-center p-0 sm:p-4" role="dialog" aria-modal="true">
      <div className="pop w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-6">
        <div className="flex justify-between items-start"><p className="text-lg font-bold text-paddy-900">{tx('কর্মকর্তাকে পাঠানোর আগে', 'Before sending to an officer')}</p><button onClick={onClose} aria-label="Close"><X /></button></div>
        <ul className="mt-3 space-y-1.5 text-sm text-stone-700">
          <li>• {tx('শুধু ছবি, অ্যাপের ফলাফল আর আপনার নোট যাবে', 'Only the photo, the app result and your note are sent')}</li>
          <li>• {tx('নাম বা GPS যাবে না; শুধু উপজেলা', 'No name or GPS; upazila only')}</li>
          <li>• {tx('ফোন নম্বর শুধু SMS-এ উত্তর চাইলে (ঐচ্ছিক)', 'Phone number only if you want an SMS reply (optional)')}</li>
          <li>• {tx('৩০ দিন পর ছবি মুছে ফেলা হবে', 'The photo is deleted after 30 days')}</li>
        </ul>
        <label className="block mt-4 text-sm font-medium">{tx('উপজেলা', 'Upazila')}
          <select value={place} onChange={(e) => setPlace(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-300 p-2.5">
            {PLACES.map((p) => <option key={p} value={p}>{tx(PLACE_BN[p], p)}</option>)}
          </select>
        </label>
        <label className="block mt-3 text-sm font-medium">{tx('কী দেখছেন? (ঐচ্ছিক)', 'What do you see? (optional)')}
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} className="bn mt-1 w-full rounded-xl border border-stone-300 p-2.5" placeholder={tx('যেমন: বৃষ্টির পর থেকে পাতা হলুদ', 'e.g. leaves yellow since the rain')} />
        </label>
        <label className="mt-3 flex gap-2 items-start text-sm"><input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-1 size-4 accent-paddy-700" />{tx('আমি রাজি যে কৃষি কর্মকর্তা এই কেসটি দেখবেন।', 'I agree that an agriculture officer can see this case.')}</label>
        <button disabled={!ok} onClick={() => onSend(note || 'পাতায় দাগ, নিশ্চিত নই', place)} className="mt-4 w-full rounded-2xl bg-paddy-700 disabled:bg-stone-300 text-white py-3 font-semibold">{tx('পাঠান', 'Send')}</button>
      </div>
    </div>
  )
}
