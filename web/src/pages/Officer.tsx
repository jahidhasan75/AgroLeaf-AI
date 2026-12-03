import { useState } from 'react'
import { CheckCircle2, Clock, MapPin, MessageSquare } from 'lucide-react'
import LeafArt, { type LeafKind } from '../components/LeafArt'

interface Case { id: string; leaf: LeafKind; place: string; age: string; app: string; note: string }

// Sample escalated cases (fictional). Only farmers who consent are sent here.
const CASES: Case[] = [
  { id: 'C-1042', leaf: 'blight', place: 'Sadar upazila, Mymensingh', age: '35 min', app: 'Not sure (BLB 41% / Leaf scald 33%)', note: 'Yellowing from the tip, after heavy rain' },
  { id: 'C-1039', leaf: 'brownspot', place: 'Gaibandha Sadar, Gaibandha', age: '2 h', app: 'Brown spot 54% / Narrow brown spot 38%', note: 'Second photo also unclear' },
  { id: 'C-1031', leaf: 'blast', place: 'Sylhet Sadar, Sylhet', age: '5 h', app: 'Not sure (new district: low confidence)', note: 'Many plants in the same plot' },
]
const LABELS = ['Leaf blast', 'Brown spot', 'Narrow brown spot', 'Bacterial leaf blight', 'Leaf scald', 'Healthy', 'Other / visit needed']

export default function Officer() {
  const [sel, setSel] = useState(CASES[0])
  const [done, setDone] = useState<Record<string, string>>({})
  const [label, setLabel] = useState(LABELS[3])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <p className="text-sm font-medium text-paddy-700 uppercase tracking-wide">Officer console · B2G / NGO tool</p>
      <h1 className="text-3xl font-bold mt-1 text-paddy-900">Escalated cases, ready to answer</h1>
      <p className="mt-2 text-stone-600 max-w-3xl">
        When the app is not sure, the farmer can send the case with consent. A field officer sees the photo, what the app
        thought, and the farmer's note, then replies in Bangla. Each confirmed label becomes reviewed training data.
        Sample cases only.
      </p>

      <div className="mt-8 grid lg:grid-cols-[340px_1fr] gap-6">
        <div className="space-y-3">
          {CASES.map((c) => (
            <button key={c.id} onClick={() => setSel(c)}
              className={`w-full text-left rounded-xl border p-3 flex gap-3 bg-white ${sel.id === c.id ? 'border-paddy-500 ring-2 ring-paddy-100' : 'border-stone-200'}`}>
              <LeafArt kind={c.leaf} className="w-20 rounded-lg shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold flex items-center gap-2">{c.id}
                  {done[c.id] && <CheckCircle2 size={14} className="text-green-600" />}</p>
                <p className="text-xs text-stone-500 truncate">{c.place}</p>
                <p className="text-xs text-stone-500 flex items-center gap-1"><Clock size={12} />{c.age} ago</p>
              </div>
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-white border border-stone-200 p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <LeafArt kind={sel.leaf} className="w-full rounded-xl" />
            <dl className="text-sm space-y-3">
              <div><dt className="text-stone-500">Case</dt><dd className="font-semibold">{sel.id}</dd></div>
              <div><dt className="text-stone-500">Location (upazila only)</dt><dd className="flex items-center gap-1"><MapPin size={14} />{sel.place}</dd></div>
              <div><dt className="text-stone-500">What the app said</dt><dd>{sel.app}</dd></div>
              <div><dt className="text-stone-500">Farmer's note</dt><dd className="flex items-start gap-1"><MessageSquare size={14} className="mt-0.5" />{sel.note}</dd></div>
            </dl>
          </div>
          {done[sel.id] ? (
            <div className="mt-6 rounded-xl bg-green-50 border border-green-200 p-4 text-sm">
              Answered as <b>{done[sel.id]}</b>. The farmer gets a Bangla SMS and in-app message (demo).
            </div>
          ) : (
            <div className="mt-6 grid gap-3">
              <label className="text-sm font-medium">Your diagnosis
                <select value={label} onChange={(e) => setLabel(e.target.value)} className="mt-1 w-full rounded-lg border border-stone-300 p-2">
                  {LABELS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </label>
              <textarea rows={3} className="bn rounded-lg border border-stone-300 p-2 text-sm"
                defaultValue="জমিতে পানি ধরে রাখুন। আগামীকাল সকালে আমি জমি দেখতে আসব।" aria-label="Reply to farmer" />
              <button onClick={() => setDone({ ...done, [sel.id]: label })}
                className="justify-self-start rounded-lg bg-paddy-700 text-white px-4 py-2 text-sm font-semibold">Send reply</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
