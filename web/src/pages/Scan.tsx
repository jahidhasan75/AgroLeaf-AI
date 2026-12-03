import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Camera, CheckCircle2, Image as ImageIcon, Leaf, Lock, Rows3, Sun, Focus, XCircle, Loader2, FlaskConical } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { OUTCOMES, SAMPLES, UPLOAD_CHOICES, store, useStore } from '../lib/store'

type Step = 'pick' | 'preview' | 'analyzing'

const CHECKS = [
  { bn: 'ছবির ধরন ও আকার', en: 'File type and size' },
  { bn: 'আলো যথেষ্ট', en: 'Enough light' },
  { bn: 'ছবি পরিষ্কার', en: 'Sharp, not blurry' },
  { bn: 'এটা কি ধানের পাতা?', en: 'Is it a rice leaf?' },
  { bn: 'রোগ ও নিশ্চয়তা যাচাই', en: 'Condition and confidence' },
  { bn: 'উত্তরের ধরন ঠিক করা', en: 'Choosing the answer type' },
]

export default function Scan() {
  const { tx, t, num } = useLang()
  const { current } = useStore()
  const [step, setStep] = useState<Step>('pick')
  const [err, setErr] = useState('')
  const [tick, setTick] = useState(0)
  const cam = useRef<HTMLInputElement>(null)
  const gal = useRef<HTMLInputElement>(null)
  const samplesRef = useRef<HTMLDivElement>(null)

  // Deep links: #/scan?samples scrolls to samples, #/scan?try=<key> starts a sample directly.
  useEffect(() => {
    const q = new URLSearchParams(window.location.hash.split('?')[1] || '')
    const tryKey = q.get('try')
    if (tryKey && tryKey in OUTCOMES) {
      const s = SAMPLES.find((x) => x.key === tryKey)!
      store.startScan(s.src, s.key)
      setStep('preview')
    } else if (q.has('samples')) setTimeout(() => samplesRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
  }, [])

  const onFile = (f?: File) => {
    setErr('')
    if (!f) return
    if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(f.type)) { setErr(tx('শুধু JPG, PNG বা WebP ছবি দিন।', 'Please use a JPG, PNG or WebP photo.')); return }
    if (f.size > 15 * 1024 * 1024) { setErr(tx('ছবিটা অনেক বড় (১৫ MB-এর বেশি)।', 'The photo is too large (over 15 MB).')); return }
    store.startScan(URL.createObjectURL(f), 'blast', true)
    setStep('preview')
  }

  const analyze = () => { setTick(0); setStep('analyzing') }

  useEffect(() => {
    if (step !== 'analyzing' || !current) return
    const o = OUTCOMES[current.key]
    const failAt = o.tier === 'quality' ? 2 : o.tier === 'notRice' ? 3 : -1
    const stopAt = failAt === -1 ? CHECKS.length : failAt + 1
    if (tick >= stopAt) {
      const id = setTimeout(() => { store.saveCurrent(); window.location.hash = '#/result' }, 500)
      return () => clearTimeout(id)
    }
    const id = setTimeout(() => setTick((n) => n + 1), 420)
    return () => clearTimeout(id)
  }, [step, tick, current])

  const o = current ? OUTCOMES[current.key] : null

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <input ref={cam} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
      <input ref={gal} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />

      {step === 'pick' && (
        <>
          <div className="flex items-center gap-2 rounded-2xl bg-white border border-stone-200 p-1.5 w-full sm:w-fit">
            <span className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl bg-paddy-900 text-white px-4 py-2 text-sm font-semibold"><Leaf size={16} />{tx('একটি পাতা স্ক্যান', 'Single leaf')}</span>
            <span className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm text-stone-400" title="Pro"><Rows3 size={16} />{tx('পুরো জমির স্ক্যান (Pro, শীঘ্রই আসছে)', 'Field row (Pro, soon)')}<Lock size={14} /></span>
          </div>

          <h1 className="mt-6 text-3xl font-bold text-paddy-900">{tx('ধানপাতার ছবি দিন', 'Add a rice leaf photo')}</h1>
          <p className="mt-1 text-stone-600">{tx('ক্যামেরায় তুলুন বা গ্যালারি থেকে নিন। ছবি আপনার ফোনেই থাকে।', 'Take a photo or pick one from your gallery. The photo stays on your phone.')}</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <button onClick={() => cam.current?.click()} className="group rounded-3xl bg-paddy-700 hover:bg-paddy-900 text-white p-6 text-left">
              <Camera size={34} /><p className="mt-3 text-xl font-semibold">{tx('ক্যামেরা দিয়ে তুলুন', 'Take a photo')}</p>
              <p className="text-sm text-paddy-100">{tx('ফোনে পেছনের ক্যামেরা খুলবে', 'Opens the back camera on phones')}</p>
            </button>
            <button onClick={() => gal.current?.click()} className="rounded-3xl bg-white border-2 border-dashed border-paddy-200 hover:border-paddy-500 p-6 text-left">
              <ImageIcon size={34} className="text-paddy-700" /><p className="mt-3 text-xl font-semibold text-paddy-900">{tx('গ্যালারি থেকে নিন', 'Choose from gallery')}</p>
              <p className="text-sm text-stone-500">JPG · PNG · WebP · {tx('সর্বোচ্চ ১৫ MB', 'max 15 MB')}</p>
            </button>
          </div>
          {err && <p className="mt-3 rounded-xl bg-red-50 text-red-800 p-3 text-sm">{err}</p>}

          <div className="mt-4 grid grid-cols-3 gap-2 text-xs sm:text-sm">
            {[[<Leaf size={16} />, tx('একটা পাতা, কাছ থেকে', 'One leaf, close up')], [<Sun size={16} />, tx('দিনের আলোয়', 'In daylight')], [<Focus size={16} />, tx('স্থির হাত, দাগ মাঝখানে', 'Steady, spots centred')]].map(([i, l], k) => (
              <div key={k} className="rounded-xl bg-paddy-50 p-3 flex items-center gap-2 text-paddy-900">{i}<span>{l as string}</span></div>
            ))}
          </div>

          <div ref={samplesRef} className="mt-10 scroll-mt-24">
            <h2 className="text-xl font-bold text-paddy-900">{tx('নমুনা ছবি দিয়ে চেষ্টা করুন', 'Try a sample photo')}</h2>
            <p className="text-sm text-stone-600">{tx('প্রতিটা ছবি আলাদা ধরনের উত্তর দেখায়। ছবিতে ট্যাপ করুন।', 'Each photo shows a different kind of answer. Tap one.')}</p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SAMPLES.map((s) => (
                <button key={s.key} onClick={() => { store.startScan(s.src, s.key); setStep('preview') }}
                  className="group text-left rounded-2xl overflow-hidden bg-white border border-stone-200 hover:border-paddy-500 hover:shadow-md transition">
                  <div className="aspect-square overflow-hidden bg-stone-100"><img src={s.src} alt={t(s.label)} className="size-full object-cover group-hover:scale-105 transition" /></div>
                  <div className="p-3">
                    <p className="font-semibold text-sm">{t(s.label)}</p>
                    <p className="text-xs text-stone-500">{t(s.hint)}</p>
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-stone-400">{tx('ছবির উৎস: RiceLeafDiseaseBD (CC BY 4.0), BanglaRiceLeaf (CC0), Wikimedia Commons (CC BY-SA 4.0)', 'Photos: RiceLeafDiseaseBD (CC BY 4.0), BanglaRiceLeaf (CC0), Wikimedia Commons (CC BY-SA 4.0)')}</p>
          </div>
        </>
      )}

      {step !== 'pick' && current && o && (
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 items-start">
          <div>
            <button onClick={() => setStep('pick')} className="mb-3 inline-flex items-center gap-1 text-sm text-stone-600 hover:text-paddy-700"><ArrowLeft size={16} />{tx('অন্য ছবি', 'Another photo')}</button>
            <div className="relative rounded-3xl overflow-hidden bg-stone-900 aspect-square">
              <img src={current.img} alt="" className={`size-full object-contain ${step === 'analyzing' ? 'opacity-80' : ''}`} />
              {['top-3 left-3 border-t-4 border-l-4', 'top-3 right-3 border-t-4 border-r-4', 'bottom-3 left-3 border-b-4 border-l-4', 'bottom-3 right-3 border-b-4 border-r-4'].map((c) => (
                <span key={c} className={`absolute size-10 rounded-md border-straw ${c}`} />
              ))}
              {step === 'analyzing' && <div className="scanline absolute inset-x-0 h-1 bg-straw shadow-[0_0_20px_#e9c46a]" />}
            </div>
          </div>

          <div className="lg:pt-9">
            {step === 'preview' && (
              <div className="pop space-y-4">
                <div className="rounded-3xl bg-white border border-stone-200 p-5">
                  <p className="font-semibold text-paddy-900">{tx('ছবির মান (দ্রুত যাচাই)', 'Photo quality (quick check)')}</p>
                  {[
                    [tx('আলো', 'Light'), o.quality.light], [tx('স্পষ্টতা', 'Sharpness'), o.quality.sharp], [tx('পাতা পাওয়া গেছে', 'Leaf found'), o.quality.leaf],
                  ].map(([l, v]) => {
                    const val = v as number
                    return (
                      <div key={l as string} className="mt-3">
                        <div className="flex justify-between text-sm"><span>{l as string}</span><span className={val < 40 ? 'text-red-600 font-semibold' : 'text-stone-500'}>{val < 40 ? tx('কম', 'Low') : tx('ঠিক আছে', 'OK')}</span></div>
                        <div className="h-2 mt-1 rounded-full bg-stone-100"><div className={`h-2 rounded-full ${val < 40 ? 'bg-red-500' : 'bg-paddy-500'}`} style={{ width: `${val}%` }} /></div>
                      </div>
                    )
                  })}
                </div>

                {current.uploaded && (
                  <div className="rounded-3xl bg-straw/25 border border-straw p-4">
                    <p className="text-sm font-semibold text-paddy-900 flex items-center gap-2"><FlaskConical size={16} />{tx('ডেমো: আপনার ছবির জন্য কোন ধরনের উত্তর দেখতে চান?', 'Demo: which answer type should your photo show?')}</p>
                    <p className="text-xs text-stone-600 mt-1">{tx('রাউন্ড ১-এ আসল মডেল নেই, তাই ফলাফল আপনি বেছে নিন।', 'Round 1 has no live model, so you pick the result type.')}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {UPLOAD_CHOICES.map((c) => (
                        <button key={c.key} onClick={() => store.setOutcome(c.key)}
                          className={`rounded-full px-3 py-1.5 text-sm border ${current.key === c.key ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-300'}`}>{t(c.label)}</button>
                      ))}
                    </div>
                  </div>
                )}

                <button onClick={analyze} className="w-full rounded-2xl bg-paddy-700 hover:bg-paddy-900 text-white py-4 text-lg font-semibold">
                  {tx('রোগ যাচাই করুন', 'Check this leaf')}
                </button>
                <p className="text-xs text-stone-500 text-center">{tx('পরিকল্পিত: ফোনেই ~১ সেকেন্ডে, ইন্টারনেট ছাড়া', 'Planned: about 1 second on the phone, no internet needed')}</p>
              </div>
            )}

            {step === 'analyzing' && (
              <div className="rounded-3xl bg-white border border-stone-200 p-5">
                <p className="font-semibold text-paddy-900 flex items-center gap-2"><Loader2 className="animate-spin" size={18} />{tx('যাচাই চলছে…', 'Checking…')}</p>
                <ul className="mt-4 space-y-2">
                  {CHECKS.map((c, i) => {
                    const failAt = o.tier === 'quality' ? 2 : o.tier === 'notRice' ? 3 : -1
                    const failed = failAt === i && tick > i
                    const done = tick > i && !failed
                    const skipped = failAt !== -1 && i > failAt
                    return (
                      <li key={i} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm ${failed ? 'bg-red-50 text-red-800' : done ? 'bg-paddy-50' : skipped ? 'text-stone-300 line-through' : 'text-stone-400'}`}>
                        {failed ? <XCircle size={18} /> : done ? <CheckCircle2 size={18} className="text-paddy-500" /> : <span className="size-[18px] rounded-full border-2 border-stone-300" />}
                        <span className="flex-1">{t(c)}</span>
                        <span className="text-xs text-stone-400">{num(i + 1)}/{num(CHECKS.length)}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
