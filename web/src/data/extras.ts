import type { Txt } from '../lib/i18n'
import type { ClassId } from './diseases'

const d = (bn: string, en: string): Txt => ({ bn, en })

// ---- Growth stages (Round 1: hand-written guidance, no model involved) ----
export type Stage = 'seedling' | 'tillering' | 'booting' | 'ripening'
export const STAGES: { id: Stage; name: Txt; days: Txt; note: Txt }[] = [
  { id: 'seedling', name: d('চারা', 'Seedling'), days: d('রোপণের ০-২০ দিন', '0-20 days after transplanting'), note: d('চারা অবস্থায় ক্ষতি পরে পুষিয়ে নেওয়া যায়, তবে বীজতলা থেকে রোগ ছড়াতে পারে।', 'Early damage can recover, but disease can spread from the seedbed.') },
  { id: 'tillering', name: d('কুশি', 'Tillering'), days: d('২০-৫০ দিন', '20-50 days'), note: d('এই সময়ে সারের ভুলে রোগ সবচেয়ে বেশি বাড়ে। ইউরিয়া কিস্তিতে দিন।', 'Fertiliser mistakes feed disease most at this stage. Split urea.') },
  { id: 'booting', name: d('থোড় ও ফুল', 'Booting and flowering'), days: d('৫০-৮০ দিন', '50-80 days'), note: d('সবচেয়ে ঝুঁকির সময়: শীষে রোগ পৌঁছালে ফলন সরাসরি কমে।', 'Highest-risk stage: disease reaching the panicle cuts yield directly.') },
  { id: 'ripening', name: d('দানা পাকা', 'Grain filling and ripening'), days: d('৮০ দিনের পর', 'after 80 days'), note: d('এখন বড় খরচের ব্যবস্থা সাধারণত লাভজনক নয়; পরের মৌসুমের জন্য শিখে রাখুন।', 'Costly action rarely pays now; note it for next season.') },
]

type Risk = 'low' | 'mid' | 'high'
// How much each condition matters at each stage (from IRRI Rice Knowledge Bank / BRRI guidance, simplified).
export const STAGE_RISK: Record<ClassId, Record<Stage, Risk>> = {
  blast: { seedling: 'mid', tillering: 'high', booting: 'high', ripening: 'mid' },
  brown_spot: { seedling: 'mid', tillering: 'mid', booting: 'mid', ripening: 'low' },
  leaf_smut: { seedling: 'low', tillering: 'low', booting: 'mid', ripening: 'low' },
  sheath_blight: { seedling: 'low', tillering: 'mid', booting: 'high', ripening: 'mid' },
  tungro: { seedling: 'high', tillering: 'high', booting: 'mid', ripening: 'low' },
  healthy: { seedling: 'low', tillering: 'low', booting: 'low', ripening: 'low' },
}
export const STAGE_TIP: Partial<Record<ClassId, Partial<Record<Stage, Txt>>>> = {
  blast: { booting: d('শীষের গোড়ায় (নেক ব্লাস্ট) দাগ দেখলে আজই কর্মকর্তাকে জানান: এই সময়ে ক্ষতি সবচেয়ে বেশি।', 'Check the panicle neck (neck blast) and tell an officer today: losses are highest now.') },
  sheath_blight: { booting: d('দাগ উপরের পাতায় উঠলে শীষ ক্ষতিগ্রস্ত হয়। পানি সরিয়ে জমি শুকাতে দিন ও কর্মকর্তাকে দেখান।', 'If patches reach upper leaves the panicle suffers. Drain the field and show an officer.') },
  tungro: { seedling: d('অল্প বয়সে টুংরো হলে গাছ প্রায় ফলন দেয় না। আক্রান্ত গাছ তুলে ফেলুন।', 'Young plants with tungro give almost no grain. Pull out infected plants.'), tillering: d('পাতাফড়িং গুনুন; আশপাশের জমিতেও খোঁজ নিন।', 'Count leafhoppers and check the neighbouring fields too.') },
}
export const RISK_UI: Record<Risk, { label: Txt; cls: string }> = {
  low: { label: d('এই পর্যায়ে ঝুঁকি কম', 'Low risk at this stage'), cls: 'bg-green-100 text-green-800' },
  mid: { label: d('এই পর্যায়ে মাঝারি ঝুঁকি', 'Medium risk at this stage'), cls: 'bg-amber-100 text-amber-800' },
  high: { label: d('এই পর্যায়ে ঝুঁকি বেশি', 'High risk at this stage'), cls: 'bg-red-100 text-red-800' },
}

// ---- Severity bands for the (sample) affected-leaf-area estimate ----
export function sevBand(pct: number): { label: Txt; cls: string; bar: string } {
  if (pct < 5) return { label: d('হালকা', 'Mild'), cls: 'text-green-700', bar: 'bg-green-500' }
  if (pct < 25) return { label: d('মাঝারি', 'Moderate'), cls: 'text-amber-700', bar: 'bg-amber-500' }
  return { label: d('গুরুতর', 'Severe'), cls: 'text-red-700', bar: 'bg-red-500' }
}

// ---- Look-alikes shown in the disease library ----
export const LOOKALIKE: Partial<Record<ClassId, { other: ClassId; tell: Txt }>> = {
  blast: { other: 'brown_spot', tell: d('ব্লাস্টের দাগ মাকুর মতো লম্বা, মাঝখানে ধূসর; বাদামি দাগ গোল ও ছোট, মাঝখানে ধূসর নয়।', 'Blast spots are spindle-shaped with grey centres; brown spots are small, round and brown throughout.') },
  brown_spot: { other: 'blast', tell: d('বাদামি দাগ তিলের দানার মতো গোল; ব্লাস্ট চোখের মতো লম্বা।', 'Brown spot looks like sesame seeds; blast is eye-shaped and longer.') },
  leaf_smut: { other: 'blast', tell: d('স্মাটের দাগ খুব ছোট, কালো ও সামান্য উঁচু; ব্লাস্টের দাগ বড় ও চ্যাপ্টা।', 'Smut spots are tiny, black and raised; blast spots are larger and flat.') },
  sheath_blight: { other: 'blast', tell: d('খোলপোড়া শুরু হয় গাছের গোড়ার খোলে, সাপের চামড়ার মতো নকশা।', 'Sheath blight starts low on the sheath with a snake-skin pattern.') },
  tungro: { other: 'healthy', tell: d('টুংরোতে পুরো পাতা হলুদ-কমলা, দাগ নয়; পুষ্টির অভাবেও হলুদ হয়, তাই কর্মকর্তা দেখান।', 'Tungro turns the whole leaf yellow-orange, with no spots; nutrient shortage looks similar, so ask an officer.') },
}

// ---- Quick answers (pre-written by the team, not generated) ----
export const FAQ: { q: Txt; a: Txt; tag: Txt }[] = [
  { tag: d('খরচ', 'Cost'), q: d('অ্যাপ কি টাকা লাগে?', 'Does the app cost money?'), a: d('না। কৃষকের জন্য সবসময় বিনামূল্যে। খরচ দেয় DAE প্রকল্প, NGO ও অন্য প্রতিষ্ঠান।', 'No. It is always free for farmers. DAE projects, NGOs and other institutions pay.') },
  { tag: d('কীটনাশক', 'Pesticide'), q: d('কোন কীটনাশক দেব?', 'Which pesticide should I use?'), a: d('আমরা কোনো কীটনাশকের নাম বা মাত্রা বলি না। ভুল ওষুধে টাকা ও ফসল দুটোই নষ্ট হয়। আগে উপসহকারী কৃষি কর্মকর্তা বা ১৬১২৩-এ জিজ্ঞেস করুন।', 'We never name a pesticide or dose. The wrong chemical wastes money and crop. Ask your local agriculture officer or 16123 first.') },
  { tag: d('ছবি', 'Photo'), q: d('কেমন ছবি তুলব?', 'How should I take the photo?'), a: d('একটা আক্রান্ত পাতা, কাছ থেকে, দিনের আলোয়। দাগ ছবির মাঝখানে রাখুন, হাত স্থির রাখুন।', 'One affected leaf, close up, in daylight. Keep the spots in the centre and hold the phone steady.') },
  { tag: d('নিশ্চিত নই', 'Not sure'), q: d('অ্যাপ "নিশ্চিত নই" বললে কী করব?', 'What if the app says "not sure"?'), a: d('ভুল উত্তরের চেয়ে এটা ভালো। "কর্মকর্তাকে পাঠান" চাপুন বা ১৬১২৩-এ কল করে অ্যাপের দেওয়া কেস নম্বর বলুন।', 'That is better than a wrong answer. Tap "Send to an officer", or call 16123 and read out the case number.') },
  { tag: d('গোপনীয়তা', 'Privacy'), q: d('আমার ছবি কোথায় যায়?', 'Where does my photo go?'), a: d('ছবি আপনার ফোনেই থাকে। শুধু আপনি সম্মতি দিলে কর্মকর্তার কাছে যায়, নাম বা GPS ছাড়া, ৩০ দিন পর মুছে যায়।', 'It stays on your phone. It goes to an officer only with your consent, without your name or GPS, and is deleted after 30 days.') },
  { tag: d('ফোন', 'Phone'), q: d('স্মার্টফোন না থাকলে?', 'What if I have no smartphone?'), a: d('ইউনিয়ন ডিজিটাল সেন্টার বা পরিবারের কেউ আপনার হয়ে স্ক্যান করতে পারবেন। "স্ক্যান দিবস" পরিকল্পনায় আছে।', 'A Union Digital Centre or a family member can scan for you. "Scan days" are planned.') },
  { tag: d('রোগ', 'Disease'), q: d('কোন কোন রোগ চেনে?', 'Which diseases does it know?'), a: d('৬টি অবস্থা: ব্লাস্ট, বাদামি দাগ, পাতার স্মাট, খোলপোড়া, টুংরো ও সুস্থ পাতা। যেমন পাতাপোড়া (BLB) এখনো নেই, তাই সেসব ছবিতে "নিশ্চিত নই" বলবে।', '6 conditions: blast, brown spot, leaf smut, sheath blight, tungro and healthy. Others such as bacterial leaf blight are not covered yet, so it answers "not sure" for them.') },
  { tag: d('ইন্টারনেট', 'Internet'), q: d('ইন্টারনেট ছাড়া চলবে?', 'Does it work without internet?'), a: d('পরিকল্পনা হলো মডেলটা ফোনেই চলবে, তাই স্ক্যানে ইন্টারনেট লাগবে না। শুধু কর্মকর্তাকে পাঠাতে লাগবে। (Round 1 প্রোটোটাইপে এখনো চালু নয়।)', 'The plan is for the model to run on the phone, so scanning needs no internet; only sending to an officer does. (Not live in the Round 1 prototype.)') },
]

// ---- Sample outbreak alert (simulated) ----
export const OUTBREAK = {
  title: d('সতর্কতা (নমুনা): সিলেট ও ময়মনসিংহে ব্লাস্ট বাড়ছে', 'Alert (sample): blast rising in Sylhet and Mymensingh'),
  body: d('গত সপ্তাহে এই দুই বিভাগে ব্লাস্টের কেস ৪ সপ্তাহের গড়ের দ্বিগুণ। আর্দ্র আবহাওয়া চলবে। আজই জমি ঘুরে দেখুন।', 'Blast cases last week were double the 4-week average in these two divisions, and humid weather continues. Walk your field today.'),
}
