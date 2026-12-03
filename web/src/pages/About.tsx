import { useLang } from '../lib/i18n'

export default function About() {
  const { tx } = useLang()

  const FACTS = [
    { n: '40+ Mt', l: tx('বছরে ধান উৎপাদন (FY24, BBS)', 'rice produced a year (FY24, BBS)') },
    { n: '≤80%', l: tx('ব্লাস্ট প্রাদুর্ভাবে আক্রান্ত জমিতে ক্ষতি (BRRI, ২০২৩)', 'loss in blast-hit fields (BRRI, 2023 outbreak)') },
    { n: '1 : 1,300', l: tx('মাঠ কর্মকর্তা : কৃষক পরিবার (১.৬৮ কোটি ÷ ~১৩,০০০ SAAO, আমাদের হিসাব)', 'field officer : farm households (16.8 M ÷ ~13,000 SAAOs, our estimate)') },
    { n: '40,832 t', l: tx('২০২৪ সালে কীটনাশক ব্যবহার, ২০২৩-এর চেয়ে বেশি (BCPA)', 'pesticide used in 2024, up from 2023 (BCPA)') },
  ]
  const PIPE = [
    [tx('ক্যামেরা', 'Camera'), tx('ছবির গাইড', 'capture guide')],
    [tx('ইনপুট যাচাই', 'Input checks'), tx('ফাইল · আলো · ঝাপসা · ধান কিনা', 'file · light · blur · rice gate')],
    [tx('ফোনেই AI মডেল', 'On-device model'), 'ONNX Runtime Web'],
    [tx('বিশ্বাসযোগ্যতা স্তর', 'Trust layer'), tx('ক্যালিব্রেশন + কনফর্মাল', 'calibration + conformal')],
    [tx('৩ ধরনের উত্তর', '3-state answer'), tx('নিশ্চিত · দুটি · নিশ্চিত নই', 'confident · top-2 · not sure')],
  ]
  const PLAN = [
    ['11 Dec', tx('রিপো কাঠামো, ডেটা ভাগ (ট্রেনিং / যাচাই / বাইরের টেস্ট সেট)', 'Repo structure, frozen data splits (train / val / external test)')],
    ['12-13', tx('Kaggle GPU-তে মডেল ও ধান/অ-ধান গেট ট্রেনিং', 'Train the model and rice / not-rice gate on Kaggle GPU')],
    ['14', tx('ক্যালিব্রেশন, কনফর্মাল থ্রেশহোল্ড, ONNX, ব্রাউজারে চালানো', 'Calibration, conformal thresholds, ONNX export, in-browser inference')],
    ['15', tx('ইনপুট যাচাই ও ৩ ধরনের উত্তর অ্যাপে যুক্ত', 'Input checks and 3-state decision wired into the app')],
    ['16', tx('FastAPI + PostgreSQL: কেস, সম্মতি, কর্মকর্তার উত্তর', 'FastAPI + PostgreSQL: cases, consent, officer replies')],
    ['17', tx('আসল ডেটা থেকে রোগের ম্যাপ, k ≥ ১০', 'Trend map from real counts, k ≥ 10')],
    ['18', tx('বাংলা ভয়েস, অফলাইন, কম দামি ফোনে পরীক্ষা', 'Bangla voice, offline mode, low-end phone benchmark')],
    ['19', tx('টেস্ট ও প্রমাণ রিপোর্ট (F1, ক্যালিব্রেশন, ভুলগুলো)', 'Tests and evidence report (F1, calibration, failures)')],
    ['20 Dec', tx('কৃষক ও কর্মকর্তার সাথে মাঠ পরীক্ষা, ডেমো রিহার্সাল', 'Field test with farmers and an officer, demo rehearsal')],
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      <section>
        <p className="text-sm font-semibold text-paddy-700 uppercase tracking-wide">{tx('সমস্যা', 'The problem')}</p>
        <h1 className="text-3xl font-bold mt-1 text-paddy-900">{tx('জমিতে রোগ এলে কৃষক পান অনুমান, নয়তো কীটনাশক', 'When disease hits, farmers get a guess, or a chemical')}</h1>
        <p className="mt-2 text-stone-600 max-w-3xl">{tx('কর্মকর্তা অনেক দূরে, ১৬১২৩ পাতাটা দেখতে পায় না, আর পাশের দোকানদার নিজেই কীটনাশক বেচেন। ছবি দেখে রোগ বলার অ্যাপ আছে (যেমন ব্রি-র রাইস সলিউশন, Plantix), কিন্তু সাধারণ ছবি-মডেল জানা রোগগুলোর একটা বেছে নিতে বাধ্য, তাই যাচাই ছাড়া ঝাপসা বা অন্য গাছের ছবিকেও কোনো রোগ বলে দেয়। একটা ভুল উত্তরেই কৃষক বিশ্বাস হারান।', 'Officers are far away, 16123 cannot see the leaf, and the shop next door sells the pesticide. Photo apps exist (BRRI Rice Solution, Plantix), but a standard image classifier must pick one of its known diseases, so without a rejection step it labels even a blurry or non-rice photo as some disease. One wrong answer and the farmer stops trusting the tool.')}</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FACTS.map((f) => (
            <div key={f.n} className="rounded-2xl bg-white border border-stone-200 p-5"><p className="text-3xl font-bold text-paddy-700">{f.n}</p><p className="mt-1 text-sm text-stone-600">{f.l}</p></div>
          ))}
        </div>
        <p className="mt-2 text-xs text-stone-400">{tx('উৎস: বাংলাদেশ পরিসংখ্যান ব্যুরো, ব্রি (টিবিএস নিউজ), কৃষি শুমারি ২০১৯, কৃষি সম্প্রসারণ অধিদপ্তর, ডেইলি স্টার (BCPA)। লিংক README-তে।', 'Sources: BBS, BRRI (TBS News), Agriculture Census 2019, DAE, Daily Star (BCPA). Links in the README.')}</p>
      </section>

      <section>
        <p className="text-sm font-semibold text-paddy-700 uppercase tracking-wide">{tx('কীভাবে কাজ করবে · ১১-২০ ডিসেম্বরে তৈরি হবে', 'How it will work · built 11-20 Dec')}</p>
        <h2 className="text-3xl font-bold mt-1 text-paddy-900">{tx('শুধু অন্যের AI-এর উপর একটা স্ক্রিন নয়: নিজস্ব মডেল, ছবি যাচাই আর নির্ভরযোগ্যতার নিয়ম', 'Not a wrapper: our own model, checks and trust logic')}</h2>
        <div className="mt-6 flex flex-col md:flex-row gap-3">
          {PIPE.map(([h, p], i) => (
            <div key={i} className={`flex-1 rounded-2xl border p-4 text-center ${i === 2 ? 'bg-paddy-900 text-white border-paddy-900' : 'bg-white border-stone-200'}`}>
              <p className="text-xs opacity-60">{tx('ধাপ', 'Step')} {i + 1}</p><p className="font-semibold">{h}</p><p className="text-xs mt-1 opacity-75">{p}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl bg-sky-50 border border-sky-200 p-4 text-sm">
          {tx('সার্ভার লাগে শুধু সম্মতি দেওয়া কেসে: FastAPI → PostgreSQL → কর্মকর্তা কনসোল ও রোগের ম্যাপ। রোগ যাচাই নিজে কখনো সার্ভারে যায় না, তাই দুর্বল নেটওয়ার্কেও চলে এবং প্রতি স্ক্যানে খরচ প্রায় শূন্য।',
            'The server is used only for consented cases: FastAPI → PostgreSQL → officer console and trend map. Screening never needs the server, so it works on weak networks and costs almost nothing per scan.')}
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('প্রযুক্তি', 'Technology')}</h2>
          <table className="mt-4 w-full text-sm bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <tbody className="divide-y divide-stone-200">
              {[
                [tx('ফ্রন্টএন্ড', 'Frontend'), tx('রিঅ্যাক্ট, টাইপস্ক্রিপ্ট, ভাইট, টেইলউইন্ড (React, TypeScript, Vite, Tailwind CSS), ইনস্টলযোগ্য ওয়েব অ্যাপ', 'React, TypeScript, Vite, Tailwind CSS, installable web app')],
                [tx('AI মডেল', 'AI model'), tx('নিজেদের ট্রেন করা CNN (PyTorch), বাংলাদেশের ধানপাতার ডেটা, ONNX-এ রূপান্তর', 'Our own CNN (PyTorch) on Bangladeshi rice-leaf data, exported to ONNX')],
                [tx('ফোনে চালানো', 'Inference'), tx('ব্রাউজারে ONNX Runtime Web (WASM / WebGPU)', 'ONNX Runtime Web (WASM / WebGPU)')],
                [tx('আস্থার স্তর', 'Trust'), tx('টেম্পারেচার স্কেলিং, কনফর্মাল প্রেডিকশন, ধান/অ-ধান গেট', 'Temperature scaling, conformal prediction, rice / not-rice gate')],
                [tx('সার্ভার', 'Backend'), tx('FastAPI (পাইথন), PostgreSQL ডেটাবেস', 'FastAPI (Python), PostgreSQL')],
                [tx('হোস্টিং', 'Hosting'), tx('Vercel, Postgres সার্ভিস, ট্রেনিংয়ে Kaggle GPU', 'Vercel, managed Postgres, Kaggle GPU (training)')],
              ].map(([k, v]) => <tr key={k}><td className="p-3 font-medium w-32">{k}</td><td className="p-3 text-stone-600">{v}</td></tr>)}
            </tbody>
          </table>
          <h3 className="mt-8 font-semibold">{tx('যে প্রমাণ আমরা প্রকাশ করব', 'Evidence we will publish')}</h3>
          <ul className="mt-2 text-sm list-disc pl-5 text-stone-600 space-y-1">
            <li>{tx('আলাদা টেস্ট সেট ও অচেনা উৎসের সেটে গড় F1 স্কোর ও প্রতিটি রোগ ধরার হার', 'Macro-F1 and per-class recall on a frozen test set and an unseen-source set')}</li>
            <li>{tx('ক্যালিব্রেশনের আগে-পরে নিশ্চয়তার ভুল (ECE), আর কতটা উত্তর দিলে কত ভুল হয় তার কার্ভ', 'Calibration error (ECE) before and after, risk-coverage curve')}</li>
            <li>{tx('অ-ধান ছবি বাতিলের হার; কম দামি ফোনে গতি', 'Non-rice rejection rate; speed on a low-end phone')}</li>
            <li>{tx('যেখানে মডেল ভুল করে, সেগুলোও', 'Failure cases, including bad ones')}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">{tx('১০ দিনের বিল্ড প্ল্যান', '10-day build plan')}</h2>
          <ol className="mt-4 space-y-2 text-sm">
            {PLAN.map(([d, p]) => (
              <li key={d} className="rounded-xl bg-white border border-stone-200 p-3 flex gap-3"><span className="font-semibold text-paddy-700 w-16 shrink-0">{d}</span><span className="text-stone-600">{p}</span></li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-stone-500">{tx('রাউন্ড ১ নিয়ম: ১১ ডিসেম্বর দুপুর ১২টার আগে এই রিপোতে কোনো সার্ভার, ডেটাবেস বা AI কোড নেই।', 'Round 1 rule: no backend, database or AI code exists in this repo before 11 Dec 2026, 12:00 PM.')}</p>
        </div>
      </section>
    </div>
  )
}
