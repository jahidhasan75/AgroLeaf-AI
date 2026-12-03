import type { Txt } from '../lib/i18n'

// Farmer-facing content. Plain-language guidance only: no pesticide names or doses, by design.
export type ClassId = 'blast' | 'brown_spot' | 'leaf_smut' | 'sheath_blight' | 'tungro' | 'healthy'
export type Severity = 'none' | 'moderate' | 'high'

export interface Disease {
  id: ClassId
  name: Txt
  sci: Txt
  severity: Severity
  summary: Txt
  symptoms: Txt[]
  causes: Txt[]
  prevention: Txt[]
  expert: Txt
  plan: { today: Txt; week: Txt; day7: Txt }
  weather: Txt
  source: string
}

const d = (bn: string, en: string): Txt => ({ bn, en })

export const DISEASES: Record<ClassId, Disease> = {
  blast: {
    id: 'blast', name: d('ব্লাস্ট রোগ', 'Rice blast'), sci: d('Magnaporthe oryzae (ছত্রাক)', 'Magnaporthe oryzae (fungus)'), severity: 'high',
    summary: d('ছত্রাকজনিত রোগ। দ্রুত ছড়ায়, শীষে পৌঁছালে ফলন অনেক কমে যেতে পারে।', 'A fungal disease that spreads fast and can cut yield badly if it reaches the panicle.'),
    symptoms: [d('মাকু বা চোখের মতো দাগ, মাঝখানে ধূসর-সাদা, কিনারা বাদামি', 'Spindle or eye-shaped spots with grey-white centres and brown edges'), d('অনেক দাগ মিলে পাতা পুড়ে যাওয়ার মতো শুকিয়ে যায়', 'Spots merge and the leaf dries as if scorched')],
    causes: [d('বেশি ইউরিয়া, রাতে শিশির ও দিনে মেঘলা-আর্দ্র আবহাওয়া', 'Too much urea, night dew and cloudy humid days'), d('ঘন করে লাগানো চারা, বাতাস চলাচল কম', 'Dense planting with little air flow')],
    prevention: [d('ইউরিয়া কয়েক কিস্তিতে দিন, একবারে বেশি নয়', 'Split urea into several small doses'), d('জমিতে ছিপছিপে পানি ধরে রাখুন', 'Keep a shallow layer of water in the field'), d('পরের মৌসুমে প্রতিরোধী জাত ও সুস্থ বীজ ব্যবহার করুন', 'Use resistant varieties and clean seed next season')],
    expert: d('শীষের গোড়ায় দাগ বা দ্রুত ছড়ালে আজই কৃষি কর্মকর্তা বা ১৬১২৩-এ জানান।', 'If spots reach the panicle neck or spread fast, tell an officer or call 16123 today.'),
    plan: { today: d('আক্রান্ত অংশ চিহ্নিত করুন, আশেপাশের ১০টি গাছ দেখুন', 'Mark the patch and check 10 nearby plants'), week: d('ইউরিয়া আপাতত বন্ধ রাখুন, পানি ধরে রাখুন, কর্মকর্তাকে দেখান', 'Pause extra urea, keep water in, show an officer'), day7: d('একই জায়গার পাতার আবার ছবি তুলে তুলনা করুন', 'Re-scan the same patch and compare') },
    weather: d('আগামী ৩ দিন আর্দ্রতা ৮৫%-এর বেশি: ব্লাস্ট ছড়ানোর ঝুঁকি বেশি।', 'Humidity above 85% for the next 3 days: high risk of blast spreading.'),
    source: 'IRRI Rice Knowledge Bank · BRRI',
  },
  brown_spot: {
    id: 'brown_spot', name: d('বাদামি দাগ রোগ', 'Brown spot'), sci: d('Bipolaris oryzae (ছত্রাক)', 'Bipolaris oryzae (fungus)'), severity: 'moderate',
    summary: d('মাটিতে পুষ্টির ঘাটতি থাকলে বেশি হয়। নিয়ন্ত্রণ করা যায়।', 'Common where soil is poor in nutrients. Manageable with good care.'),
    symptoms: [d('তিলের দানার মতো ছোট গোল বাদামি দাগ', 'Small round brown spots, like sesame seeds'), d('দাগের চারপাশে হালকা হলুদ আভা', 'A faint yellow halo around spots')],
    causes: [d('পটাশ বা অন্যান্য পুষ্টির অভাব, খরা', 'Low potash or other nutrients, drought stress'), d('আক্রান্ত বীজ', 'Infected seed')],
    prevention: [d('মাটি পরীক্ষা করে সুষম সার দিন', 'Test the soil and use balanced fertiliser'), d('শোধন করা সুস্থ বীজ ব্যবহার করুন', 'Use clean, treated seed')],
    expert: d('দাগ দ্রুত বাড়লে বা পুরো জমিতে ছড়ালে কর্মকর্তার পরামর্শ নিন।', 'If spots spread across the field, ask an officer.'),
    plan: { today: d('কতটা জায়গায় দাগ আছে দেখুন', 'Check how much of the field has spots'), week: d('মাটি পরীক্ষার জন্য উপজেলা কৃষি অফিসে যোগাযোগ করুন', 'Ask the upazila office about a soil test'), day7: d('নতুন পাতায় দাগ আসছে কিনা আবার স্ক্যান করুন', 'Re-scan to see if new leaves get spots') },
    weather: d('গরম ও শুকনো দিন আসছে: সেচ ঠিক রাখুন।', 'Hot dry days ahead: keep irrigation steady.'),
    source: 'IRRI Rice Knowledge Bank',
  },
  leaf_smut: {
    id: 'leaf_smut', name: d('পাতার স্মাট (কালো দাগ)', 'Leaf smut'), sci: d('Entyloma oryzae (ছত্রাক)', 'Entyloma oryzae (fungus)'), severity: 'moderate',
    summary: d('সাধারণত হালকা রোগ, তবে বেশি হলে পাতা আগেভাগে শুকায়।', 'Usually mild, but heavy cases make leaves dry early.'),
    symptoms: [d('পাতায় ছোট, কালো, সামান্য উঁচু লম্বাটে দাগ', 'Tiny black, slightly raised, oblong spots on the leaf'), d('পাতার আগা ধূসর হয়ে ফেটে যেতে পারে', 'Leaf tips may turn grey and split')],
    causes: [d('বেশি নাইট্রোজেন সার', 'High nitrogen fertiliser'), d('আগের ফসলের আক্রান্ত খড়', 'Infected straw from the last crop')],
    prevention: [d('নাইট্রোজেন সার পরিমিত রাখুন', 'Keep nitrogen moderate'), d('আক্রান্ত খড় ও নাড়া সরিয়ে ফেলুন', 'Remove infected straw and stubble')],
    expert: d('অনেক পাতায় ছড়ালে কর্মকর্তাকে দেখান।', 'If many leaves are affected, show an officer.'),
    plan: { today: d('কতগুলো গাছে দাগ আছে গুনে দেখুন', 'Count how many plants have spots'), week: d('নাইট্রোজেন সার কমান', 'Reduce nitrogen'), day7: d('আবার স্ক্যান করে তুলনা করুন', 'Re-scan and compare') },
    weather: d('আর্দ্র আবহাওয়ায় সামান্য বাড়তে পারে।', 'May increase slightly in humid weather.'),
    source: 'IRRI Rice Knowledge Bank',
  },
  sheath_blight: {
    id: 'sheath_blight', name: d('খোলপোড়া রোগ', 'Sheath blight'), sci: d('Rhizoctonia solani (ছত্রাক)', 'Rhizoctonia solani (fungus)'), severity: 'high',
    summary: d('গাছের খোলে শুরু হয়ে উপরে ওঠে। ঘন ও বেশি সার দেওয়া জমিতে বেশি হয়।', 'Starts on the sheath and climbs up. Worse in dense, heavily fertilised fields.'),
    symptoms: [d('খোল ও পাতায় ধূসর-সবুজ, ডিমের মতো বড় দাগ', 'Large grey-green oval patches on sheath and leaf'), d('দাগের কিনারা বাদামি, সাপের চামড়ার মতো নকশা', 'Brown edges, a snake-skin pattern')],
    causes: [d('ঘন চারা, বেশি ইউরিয়া, জমে থাকা পানি', 'Dense planting, high urea, standing water'), d('মাটিতে থাকা ছত্রাকের দানা', 'Fungal bodies left in the soil')],
    prevention: [d('সঠিক দূরত্বে চারা লাগান', 'Plant with proper spacing'), d('মাঝে মাঝে জমির পানি সরিয়ে শুকাতে দিন', 'Drain the field from time to time'), d('আগাছা ও আক্রান্ত নাড়া পরিষ্কার করুন', 'Clear weeds and infected stubble')],
    expert: d('দাগ পাতার উপরের দিকে উঠলে আজই কর্মকর্তা বা ১৬১২৩।', 'If patches climb to upper leaves, contact an officer or 16123 today.'),
    plan: { today: d('আক্রান্ত গাছের সংখ্যা ও জায়গা চিহ্নিত করুন', 'Mark affected hills and area'), week: d('পানি সরিয়ে ২-৩ দিন জমি শুকাতে দিন, কর্মকর্তাকে দেখান', 'Drain for 2-3 days and show an officer'), day7: d('দাগ উপরে উঠছে কিনা আবার স্ক্যান করুন', 'Re-scan to see if it is climbing') },
    weather: d('গরম ও আর্দ্র রাত: খোলপোড়া ছড়ানোর ঝুঁকি।', 'Warm humid nights: risk of sheath blight spreading.'),
    source: 'IRRI Rice Knowledge Bank · BRRI',
  },
  tungro: {
    id: 'tungro', name: d('টুংরো রোগ', 'Rice tungro'), sci: d('টুংরো ভাইরাস, সবুজ পাতাফড়িং ছড়ায়', 'Tungro virus, spread by green leafhopper'), severity: 'high',
    summary: d('ভাইরাসজনিত রোগ, সবুজ পাতাফড়িং ছড়ায়। গাছ খাটো ও হলুদ-কমলা হয়।', 'A viral disease spread by green leafhoppers. Plants turn short and yellow-orange.'),
    symptoms: [d('পাতা হলুদ থেকে কমলা, আগা থেকে শুরু', 'Leaves turn yellow to orange, starting at the tip'), d('গাছ খাটো, কুশি কম', 'Stunted plants with fewer tillers')],
    causes: [d('সবুজ পাতাফড়িং', 'Green leafhopper'), d('আক্রান্ত গাছ জমিতে থেকে যাওয়া', 'Infected plants left in the field')],
    prevention: [d('আক্রান্ত গাছ তুলে মাটিতে পুঁতে ফেলুন', 'Pull out and bury infected plants'), d('আলোর ফাঁদ দিয়ে পাতাফড়িং দেখুন', 'Monitor leafhoppers with a light trap')],
    expert: d('ভাইরাস রোগ: নিশ্চিত হতে অবশ্যই কর্মকর্তাকে দেখান।', 'Viral disease: always confirm with an officer.'),
    plan: { today: d('হলুদ গাছগুলো আলাদা করে চিহ্নিত করুন', 'Mark the yellow plants'), week: d('কর্মকর্তাকে জমি দেখান, পাতাফড়িং গুনুন', 'Show an officer, count leafhoppers'), day7: d('নতুন গাছ হলুদ হচ্ছে কিনা দেখুন', 'Check if new plants turn yellow') },
    weather: d('গরম আবহাওয়ায় পাতাফড়িং বাড়ে।', 'Leafhoppers increase in warm weather.'),
    source: 'IRRI Rice Knowledge Bank',
  },
  healthy: {
    id: 'healthy', name: d('সুস্থ ধানপাতা', 'Healthy leaf'), sci: d('-', '-'), severity: 'none',
    summary: d('রোগের কোনো লক্ষণ দেখা যাচ্ছে না।', 'No signs of disease are visible.'),
    symptoms: [d('পাতা সমান সবুজ ও সতেজ', 'Leaf is evenly green and fresh')],
    causes: [d('সুষম সার ও ভালো পরিচর্যা', 'Balanced fertiliser and good care')],
    prevention: [d('সপ্তাহে একবার জমি ঘুরে দেখুন', 'Walk the field once a week'), d('সুষম সার ও সঠিক সেচ বজায় রাখুন', 'Keep fertiliser balanced and irrigation steady')],
    expert: d('নতুন ধরনের দাগ দেখলে আবার স্ক্যান করুন বা ১৬১২৩-এ জানান।', 'If new spots appear, scan again or call 16123.'),
    plan: { today: d('কিছু করার দরকার নেই', 'Nothing to do now'), week: d('নিয়মিত জমি দেখুন', 'Keep checking the field'), day7: d('আবার স্ক্যান করে নিশ্চিত হোন', 'Scan again to stay sure') },
    weather: d('আগামী সপ্তাহে আর্দ্রতা বাড়বে: ব্লাস্টের দিকে নজর রাখুন।', 'Humidity rises next week: watch for blast.'),
    source: 'IRRI Rice Knowledge Bank',
  },
}
