const PIPE = [
  { h: 'Phone camera', p: 'Capture guide, Bangla tips' },
  { h: 'Input checks', p: 'File, light, blur, rice-leaf gate' },
  { h: 'On-device model', p: 'ONNX Runtime Web, 6 rice conditions' },
  { h: 'Trust layer', p: 'Calibration + conformal set' },
  { h: '3-state answer', p: 'Confident · top-2 · not sure' },
]

const PLAN = [
  ['Day 1 (11 Dec)', 'Repo structure, API skeleton, data pipeline and frozen train / validation / external test splits'],
  ['Day 2-3', 'Train the rice-leaf model and rice / not-rice gate on Kaggle GPU; log every run'],
  ['Day 4', 'Calibration (temperature scaling), conformal thresholds, ONNX export and in-browser inference'],
  ['Day 5', 'Input checks (blur, light, file) and the 3-state decision wired into the farmer app'],
  ['Day 6', 'Officer console backend: cases, consent, replies; PostgreSQL schema'],
  ['Day 7', 'Trend dashboard from real (consented) case counts, k-anonymity threshold'],
  ['Day 8', 'Bangla voice, offline mode (service worker), low-end phone benchmarks'],
  ['Day 9', 'Tests, evidence report (macro-F1, per-class recall, calibration, failure cases)'],
  ['Day 10 (20 Dec)', 'Field test with farmers / officer, fixes, demo rehearsal, README update'],
]

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <p className="text-sm font-medium text-paddy-700 uppercase tracking-wide">System architecture · planned for the 11-20 Dec build</p>
      <h1 className="text-3xl font-bold mt-1 text-paddy-900">How AgroLeaf AI will work</h1>

      <div className="mt-8 flex flex-col md:flex-row gap-3 items-stretch">
        {PIPE.map((s, i) => (
          <div key={s.h} className="flex md:flex-col items-center gap-3 flex-1">
            <div className="flex-1 w-full rounded-2xl bg-white border border-stone-200 p-4 text-center">
              <p className="text-xs text-stone-400">Step {i + 1}</p>
              <p className="font-semibold">{s.h}</p>
              <p className="text-xs text-stone-600 mt-1">{s.p}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid md:grid-cols-3 gap-3 text-sm">
        <div className="rounded-2xl bg-green-50 border border-green-200 p-4"><b>Confident</b> → condition card, next steps, Bangla voice</div>
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4"><b>Top-2</b> → two options, retake tip</div>
        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4"><b>Not sure / not rice</b> → 16123 or officer (with consent)</div>
      </div>
      <div className="mt-3 rounded-2xl bg-paddy-900 text-white p-5 text-sm">
        <b>Server side (only for consented cases):</b> FastAPI API → PostgreSQL (cases, replies, anonymised counts) →
        officer console and district trend dashboard. Diagnosis itself never needs the server, so the app keeps working on
        weak networks.
      </div>

      <div className="mt-12 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">Technology</h2>
          <table className="mt-4 w-full text-sm bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <tbody className="divide-y divide-stone-200">
              {[
                ['Frontend', 'React, TypeScript, Vite, Tailwind CSS, PWA'],
                ['AI model', 'PyTorch CNN trained on Bangladeshi rice-leaf data, exported to ONNX'],
                ['In-browser inference', 'ONNX Runtime Web (WASM / WebGPU)'],
                ['Trust layer', 'Temperature scaling, conformal prediction, rice / not-rice gate'],
                ['Backend', 'FastAPI (Python), PostgreSQL'],
                ['Hosting', 'Vercel (frontend), managed Postgres, free GPU for training'],
              ].map(([k, v]) => <tr key={k}><td className="p-3 font-medium w-44">{k}</td><td className="p-3 text-stone-600">{v}</td></tr>)}
            </tbody>
          </table>
          <h3 className="mt-8 font-semibold">Evidence we will publish (never hidden)</h3>
          <ul className="mt-2 text-sm list-disc pl-5 text-stone-600 space-y-1">
            <li>Macro-F1 and per-class recall on a frozen test set and an external, unseen-source set</li>
            <li>Calibration error before and after temperature scaling; risk-coverage curve</li>
            <li>Non-rice rejection rate; model size, load time and inference time on a low-end phone</li>
            <li>Failure cases, including the ones that look bad</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-paddy-900">10-day build plan</h2>
          <ol className="mt-4 space-y-2 text-sm">
            {PLAN.map(([d, p]) => (
              <li key={d} className="rounded-xl bg-white border border-stone-200 p-3 flex gap-3">
                <span className="font-semibold text-paddy-700 w-28 shrink-0">{d}</span><span className="text-stone-600">{p}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-stone-500">Round 1 rule: no backend, database or AI code exists in this repository before 11 Dec 2026, 12:00 PM.</p>
        </div>
      </div>
    </div>
  )
}
