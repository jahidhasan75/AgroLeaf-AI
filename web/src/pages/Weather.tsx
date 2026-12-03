import { useState } from 'react'
import { CloudRain, CloudSun, Droplets, Sun, Thermometer } from 'lucide-react'
import { useLang } from '../lib/i18n'

// SIMULATED forecast for the Round 1 prototype. The build phase uses a public forecast API.
const DIVS = [
  { bn: 'ময়মনসিংহ', en: 'Mymensingh', base: 88 }, { bn: 'রংপুর', en: 'Rangpur', base: 80 }, { bn: 'সিলেট', en: 'Sylhet', base: 92 },
  { bn: 'রাজশাহী', en: 'Rajshahi', base: 68 }, { bn: 'বরিশাল', en: 'Barishal', base: 86 }, { bn: 'খুলনা', en: 'Khulna', base: 78 },
  { bn: 'ঢাকা', en: 'Dhaka', base: 76 }, { bn: 'চট্টগ্রাম', en: 'Chattogram', base: 84 },
]
const WD_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহস্পতি', 'শুক্র', 'শনি']
const WD_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const dayLabel = (i: number, bn: boolean) => {
  if (i === 0) return bn ? 'আজ' : 'Today'
  if (i === 1) return bn ? 'কাল' : 'Tmrw'
  const w = (new Date().getDay() + i) % 7
  return bn ? WD_BN[w] : WD_EN[w]
}

export default function Weather() {
  const { tx, t, num, lang } = useLang()
  const [d, setD] = useState(0)
  const div = DIVS[d]
  const days = Array.from({ length: 7 }, (_, i) => {
    const hum = Math.min(98, div.base + ((i * 7 + d * 3) % 9) - 4)
    const rain = (i + d) % 3 === 0 ? 70 : (i + d) % 3 === 1 ? 30 : 10
    const temp = 24 + ((i + d) % 5)
    const risk = hum >= 88 && temp <= 28 ? 'high' : hum >= 80 ? 'mid' : 'low'
    return { hum, rain, temp, risk }
  })
  const high = days.filter((x) => x.risk === 'high').length
  const riskCls = { high: 'bg-red-100 text-red-800', mid: 'bg-amber-100 text-amber-800', low: 'bg-green-100 text-green-800' }
  const riskTxt = { high: tx('বেশি', 'High'), mid: tx('মাঝারি', 'Medium'), low: tx('কম', 'Low') }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-paddy-900">{tx('আবহাওয়া ও রোগের ঝুঁকি', 'Weather and disease risk')}</h1>
        <p className="text-stone-600">{tx('আর্দ্র, মেঘলা আর ঠান্ডা রাতে ব্লাস্ট দ্রুত ছড়ায়। আগে জানলে আগে ব্যবস্থা।', 'Blast spreads fast on humid, cloudy, cool nights. Know early, act early.')}</p>
        <span className="mt-2 inline-block text-xs rounded-full bg-straw/50 px-3 py-1 text-paddy-900">{tx('নমুনা পূর্বাভাস', 'Simulated forecast')}</span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {DIVS.map((x, i) => (
          <button key={x.en} onClick={() => setD(i)} className={`shrink-0 rounded-full px-4 py-2 text-sm border ${i === d ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-300'}`}>{t(x)}</button>
        ))}
      </div>

      <div className={`rounded-3xl p-5 flex gap-4 items-center ${high >= 3 ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
        <CloudRain size={36} className={high >= 3 ? 'text-red-700' : 'text-green-700'} />
        <div>
          <p className="font-bold text-lg">{high >= 3 ? tx(`${div.bn}: এই সপ্তাহে ব্লাস্টের ঝুঁকি বেশি`, `${div.en}: high blast risk this week`) : tx(`${div.bn}: এই সপ্তাহে ঝুঁকি কম`, `${div.en}: risk under control`)}</p>
          <p className="text-sm text-stone-700">{high >= 3 ? tx('ইউরিয়া কিস্তিতে দিন, জমিতে পানি রাখুন, প্রতিদিন পাতা দেখুন।', 'Split urea, keep water in the field, check leaves daily.') : tx('সপ্তাহে একবার জমি ঘুরে দেখুন।', 'Walk the field once this week.')}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {days.map((x, i) => (
          <div key={i} className="rounded-2xl bg-white border border-stone-200 p-3 text-center">
            <p className="text-sm font-semibold">{dayLabel(i, lang === 'bn')}</p>
            <div className="my-2 grid place-items-center text-paddy-700">{x.rain >= 70 ? <CloudRain /> : x.rain >= 30 ? <CloudSun /> : <Sun />}</div>
            <p className="text-xs flex items-center justify-center gap-1"><Thermometer size={12} />{num(x.temp)}°</p>
            <p className="text-xs flex items-center justify-center gap-1"><Droplets size={12} />{num(x.hum)}%</p>
            <span className={`mt-2 inline-block text-[11px] rounded-full px-2 py-0.5 ${riskCls[x.risk as keyof typeof riskCls]}`}>{riskTxt[x.risk as keyof typeof riskTxt]}</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-stone-500">{tx('পরিকল্পিত: Open-Meteo / BMD পূর্বাভাস + জেলার স্ক্যান প্রবণতা মিলিয়ে SMS সতর্কবার্তা।', 'Planned: Open-Meteo / BMD forecast combined with district scan trends to send SMS alerts.')}</p>
    </div>
  )
}
