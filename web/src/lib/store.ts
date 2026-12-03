import { useSyncExternalStore } from 'react'
import type { ClassId } from '../data/diseases'
import type { Txt } from './i18n'

// ---- Simulated outcomes. Round 1 has NO model: every result below is scripted demo data. ----
export type Tier = 'high' | 'top2' | 'unsure' | 'notRice' | 'quality'
export interface Outcome {
  tier: Tier
  probs: { id: ClassId; p: number }[]
  quality: { light: number; sharp: number; leaf: number } // 0-100 sample scores
  area?: 'small' | 'medium' | 'large'
  sevPct?: number // sample share of leaf area affected, percent
  heat?: { x: number; y: number; r: number }[] // sample "why" overlay, percent units
}

export const OUTCOMES: Record<string, Outcome> = {
  blast: { tier: 'high', probs: [{ id: 'blast', p: 93 }, { id: 'brown_spot', p: 4 }, { id: 'leaf_smut', p: 3 }], quality: { light: 82, sharp: 88, leaf: 96 }, area: 'medium', sevPct: 18, heat: [{ x: 58, y: 48, r: 18 }, { x: 36, y: 62, r: 12 }] },
  brown_spot: { tier: 'high', probs: [{ id: 'brown_spot', p: 88 }, { id: 'blast', p: 7 }, { id: 'leaf_smut', p: 5 }], quality: { light: 76, sharp: 84, leaf: 94 }, area: 'small', sevPct: 7, heat: [{ x: 45, y: 40, r: 14 }, { x: 62, y: 66, r: 12 }] },
  sheath_blight: { tier: 'high', probs: [{ id: 'sheath_blight', p: 91 }, { id: 'blast', p: 5 }, { id: 'healthy', p: 4 }], quality: { light: 80, sharp: 86, leaf: 92 }, area: 'large', sevPct: 34, heat: [{ x: 50, y: 55, r: 24 }] },
  healthy: { tier: 'high', probs: [{ id: 'healthy', p: 95 }, { id: 'brown_spot', p: 3 }, { id: 'tungro', p: 2 }], quality: { light: 88, sharp: 90, leaf: 97 } },
  leaf_smut: { tier: 'top2', probs: [{ id: 'leaf_smut', p: 52 }, { id: 'blast', p: 38 }, { id: 'brown_spot', p: 10 }], quality: { light: 74, sharp: 79, leaf: 93 }, area: 'small', heat: [{ x: 40, y: 45, r: 16 }, { x: 64, y: 58, r: 14 }] },
  tungro: { tier: 'unsure', probs: [{ id: 'tungro', p: 41 }, { id: 'healthy', p: 33 }, { id: 'leaf_smut', p: 18 }], quality: { light: 79, sharp: 81, leaf: 90 }, heat: [{ x: 50, y: 30, r: 22 }, { x: 50, y: 72, r: 20 }] },
  mango_leaf: { tier: 'notRice', probs: [], quality: { light: 85, sharp: 87, leaf: 8 } },
  blurry: { tier: 'quality', probs: [], quality: { light: 70, sharp: 12, leaf: 60 } },
}

export interface Sample { key: keyof typeof OUTCOMES; src: string; label: Txt; hint: Txt }
const s = (bn: string, en: string): Txt => ({ bn, en })
export const SAMPLES: Sample[] = [
  { key: 'blast', src: '/samples/blast.jpg', label: s('ব্লাস্ট', 'Blast'), hint: s('নিশ্চিত ফলাফল', 'Confident') },
  { key: 'brown_spot', src: '/samples/brown_spot.jpg', label: s('বাদামি দাগ', 'Brown spot'), hint: s('নিশ্চিত ফলাফল', 'Confident') },
  { key: 'sheath_blight', src: '/samples/sheath_blight.jpg', label: s('খোলপোড়া', 'Sheath blight'), hint: s('নিশ্চিত ফলাফল', 'Confident') },
  { key: 'healthy', src: '/samples/healthy.jpg', label: s('সুস্থ পাতা', 'Healthy'), hint: s('নিশ্চিত ফলাফল', 'Confident') },
  { key: 'leaf_smut', src: '/samples/leaf_smut.jpg', label: s('কালো ছোট দাগ', 'Tiny black spots'), hint: s('দুটি সম্ভাবনা', 'Top-2') },
  { key: 'tungro', src: '/samples/tungro.jpg', label: s('হলুদ-কমলা পাতা', 'Yellow-orange leaf'), hint: s('আমি নিশ্চিত নই', 'Not sure') },
  { key: 'mango_leaf', src: '/samples/mango_leaf.jpg', label: s('আমের পাতা', 'Mango leaf'), hint: s('ধানের পাতা নয়', 'Not rice') },
  { key: 'blurry', src: '/samples/blurry.jpg', label: s('ঝাপসা ছবি', 'Blurry photo'), hint: s('মান যাচাই', 'Quality check') },
]

// For a photo the user uploads, the demo lets them pick which planned outcome to preview.
export const UPLOAD_CHOICES: { key: keyof typeof OUTCOMES; label: Txt }[] = [
  { key: 'blast', label: s('নিশ্চিত', 'Confident') },
  { key: 'leaf_smut', label: s('দুটি সম্ভাবনা', 'Top-2') },
  { key: 'tungro', label: s('নিশ্চিত নই', 'Not sure') },
  { key: 'mango_leaf', label: s('ধানের পাতা নয়', 'Not rice') },
  { key: 'blurry', label: s('ঝাপসা', 'Blurry') },
]

// Place names and seeded notes in both languages (the toggle must switch everything).
export const PLACES = ['Sadar, Mymensingh', 'Gaibandha Sadar, Gaibandha', 'Sylhet Sadar, Sylhet', 'Bogura Sadar, Bogura', 'Barishal Sadar, Barishal']
export const PLACE_BN: Record<string, string> = { 'Sadar, Mymensingh': 'সদর, ময়মনসিংহ', 'Gaibandha Sadar, Gaibandha': 'গাইবান্ধা সদর, গাইবান্ধা', 'Sylhet Sadar, Sylhet': 'সিলেট সদর, সিলেট', 'Bogura Sadar, Bogura': 'বগুড়া সদর, বগুড়া', 'Barishal Sadar, Barishal': 'বরিশাল সদর, বরিশাল' }
export const NOTE_EN: Record<string, string> = {
  'পাতার আগা হলুদ, গাছ খাটো লাগছে': 'Leaf tips yellow, plants look short',
  'দ্বিতীয় ছবিতেও পরিষ্কার না': 'Still unclear in the second photo',
  'একই জমিতে অনেক গাছে দাগ': 'Spots on many plants in the same field',
  'জমিতে পানি ধরে রাখুন। ইউরিয়া আপাতত বন্ধ। কাল সকালে জমি দেখতে আসব।': 'Keep water in the field. Pause urea for now. I will visit tomorrow morning.',
  'জমিতে পানি ধরে রাখুন। আক্রান্ত গাছ আলাদা করুন। কাল সকালে জমি দেখতে আসব।': 'Keep water in the field. Separate the affected plants. I will visit tomorrow morning.',
  'পাতায় দাগ, নিশ্চিত নই': 'Spots on the leaf, not sure',
}

export const noteIn = (s: string, lang: 'bn' | 'en') => (lang === 'en' ? NOTE_EN[s] ?? s : s)

// ---- tiny store with localStorage persistence ----
export interface Scan { id: string; img: string; key: keyof typeof OUTCOMES; at: number; uploaded?: boolean }
export interface Case { id: string; scanId?: string; img: string; key: keyof typeof OUTCOMES; at: number; place: string; note: string; reply?: { label: string; text: string; at: number } }

export type Feedback = 'right' | 'wrong' | 'unsure'
interface State { current: Scan | null; history: Scan[]; cases: Case[]; feedback: Record<string, Feedback> }

const now = Date.now()
const DAY = 86_400_000
const SEED: State = {
  current: null,
  history: [
    { id: 'S-0910', img: '/samples/brown_spot.jpg', key: 'brown_spot', at: now - 6 * DAY },
    { id: 'S-0874', img: '/samples/healthy.jpg', key: 'healthy', at: now - 13 * DAY },
  ],
  cases: [
    { id: 'C-1042', img: '/samples/tungro.jpg', key: 'tungro', at: now - 35 * 60_000, place: 'Sadar, Mymensingh', note: 'পাতার আগা হলুদ, গাছ খাটো লাগছে' },
    { id: 'C-1039', img: '/samples/leaf_smut.jpg', key: 'leaf_smut', at: now - 2 * 3_600_000, place: 'Gaibandha Sadar, Gaibandha', note: 'দ্বিতীয় ছবিতেও পরিষ্কার না' },
    { id: 'C-1031', img: '/samples/blast.jpg', key: 'blast', at: now - 5 * 3_600_000, place: 'Sylhet Sadar, Sylhet', note: 'একই জমিতে অনেক গাছে দাগ', reply: { label: 'Leaf blast', text: 'জমিতে পানি ধরে রাখুন। ইউরিয়া আপাতত বন্ধ। কাল সকালে জমি দেখতে আসব।', at: now - 4 * 3_600_000 } },
  ],
  feedback: { 'S-0910': 'right' },
}

const KEY = 'agroleaf.v1'
function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) { const p = JSON.parse(raw) as State; return { ...p, feedback: p.feedback ?? {}, current: p.current?.img.startsWith('blob:') ? null : p.current } }
  } catch { /* ignore */ }
  return SEED
}
let state: State = load()
const subs = new Set<() => void>()
function set(next: Partial<State>) {
  state = { ...state, ...next }
  // Uploaded photos stay in memory only (blob URLs are not persisted): privacy by default.
  const persist = { ...state, history: state.history.filter((h) => !h.img.startsWith('blob:')), cases: state.cases.filter((c) => !c.img.startsWith('blob:')) }
  localStorage.setItem(KEY, JSON.stringify(persist))
  subs.forEach((f) => f())
}

export const store = {
  subscribe: (f: () => void) => { subs.add(f); return () => subs.delete(f) },
  get: () => state,
  startScan(img: string, key: keyof typeof OUTCOMES, uploaded = false) {
    const scan: Scan = { id: `S-${Math.floor(1000 + Math.random() * 8999)}`, img, key, at: Date.now(), uploaded }
    set({ current: scan })
    return scan
  },
  setOutcome(key: keyof typeof OUTCOMES) { if (state.current) set({ current: { ...state.current, key } }) },
  saveCurrent() {
    const c = state.current
    if (c && !state.history.some((h) => h.id === c.id)) set({ history: [c, ...state.history] })
  },
  sendCase(note: string, place: string) {
    const c = state.current
    if (!c) return null
    const kase: Case = { id: `C-${Math.floor(1100 + Math.random() * 8800)}`, scanId: c.id, img: c.img, key: c.key, at: Date.now(), place, note }
    set({ cases: [kase, ...state.cases] })
    return kase
  },
  reply(id: string, label: string, text: string) {
    set({ cases: state.cases.map((c) => (c.id === id ? { ...c, reply: { label, text, at: Date.now() } } : c)) })
  },
  giveFeedback(scanId: string, f: Feedback) { set({ feedback: { ...state.feedback, [scanId]: f } }) },
  clearHistory() { set({ history: [] }) },
  reset() { state = SEED; localStorage.removeItem(KEY); subs.forEach((f) => f()) },
}

export function useStore() {
  return useSyncExternalStore(store.subscribe, store.get)
}
