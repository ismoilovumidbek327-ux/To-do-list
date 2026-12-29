import { LocalizedText } from '../types';

export const DAILY_QUOTES: Array<{ text: LocalizedText; author: string; source: string }> = [
  {
    text: {
      en: 'Waste no more time arguing about what a good man should be. Be one.',
      uz: 'Yaxshi inson qanday bo‘lishi kerakligi haqida bahslashishni to‘xtat. Shunday inson bo‘l.',
    },
    author: 'Marcus Aurelius',
    source: 'Meditations, Book X.16',
  },
  {
    text: {
      en: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
      uz: 'Biz doimiy ravishda qiladigan ishlarimizning natijasimiz. Mukammallik bir martalik harakat emas, balki odatdir.',
    },
    author: 'Will Durant (summarizing Aristotle)',
    source: 'The Story of Philosophy, 1926 (paraphrase of Nicomachean Ethics)',
  },
  {
    text: {
      en: 'Energy and persistence conquer all things.',
      uz: 'Quvvat va sabr-toqat hamma narsani yengadi.',
    },
    author: 'Benjamin Franklin',
    source: 'Letter to Josiah Quincy, 1783',
  },
  {
    text: {
      en: 'It always seems impossible until it is done.',
      uz: 'Biror ish amalga oshmaguncha har doim imkonsizdek tuyuladi.',
    },
    author: 'Nelson Mandela',
    source: 'Documented in Long Walk to Freedom era remarks (1990s)',
  },
  {
    text: {
      en: 'I have not failed. I have just found 10,000 ways that will not work.',
      uz: 'Men yutqazmadim. Shunchaki ishlamaydigan 10 000 ta usulni topdim.',
    },
    author: 'Thomas Edison',
    source: 'Reported in early 20th-century interviews on storage battery experiments',
  },
];

export const BUSINESS_FUNDAMENTALS: Array<{
  id: string;
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  keyRule: LocalizedText;
  actionTask: LocalizedText;
}> = [
  {
    id: 'what-is-business',
    number: '01',
    title: { en: 'What Is Business?', uz: 'Biznes o‘zi nima?' },
    summary: {
      en: 'Business is solving a real problem for a specific group of people repeatedly at a price greater than the cost to deliver it. If nobody feels pain without your solution, you have a hobby — not a business.',
      uz: 'Biznes — ma’lum guruh odamlarning haqiqiy muammosini takrorlanuvchi tarzda hal qilib, xarajatdan yuqori qiymatga sotish tizimidir. Agar sizning yechimingizsiz hech kim qiynalmasa, bu biznes emas, balki xobbidir.',
    },
    keyRule: {
      en: 'Value delivered must exceed price paid; price paid must exceed total delivery cost.',
      uz: 'Yaratilgan qiymat narxdan baland bo‘lishi, narx esa xarajatdan baland bo‘lishi kerak.',
    },
    actionTask: {
      en: 'List 5 recurring frustrations you observed around you in the past 7 days.',
      uz: 'Oxirgi 7 kun ichida atrofingizda kuzatgan 5 ta takrorlanuvchi muammoni yozib chiqing.',
    },
  },
  {
    id: 'profitable-opportunities',
    number: '02',
    title: { en: 'Finding Profitable Opportunities', uz: 'Foydali imkoniyatlarni topish' },
    summary: {
      en: 'Look where people already spend money, time, or emotional energy. Boring, underserved local markets (logistics, B2B tools, education, home services) frequently outperform crowded hype industries.',
      uz: 'Odamlar allaqachon pul, vaqt yoki kuch sarflayotgan sohalarga qarang. Ko‘zga tashlanmaydigan, ammo talab bor bozorlar (logistika, B2B xizmatlar, ta’lim, servis) ko‘pincha shov-shuvli g‘oyalardan tezroq daromad keltiradi.',
    },
    keyRule: {
      en: 'Follow existing complaints and spending rather than inventing demand from zero.',
      uz: 'Yo‘q joydan talab o‘ylab topish o‘rniga, mavjud shikoyat va xarajatlarni kuzating.',
    },
    actionTask: {
      en: 'Interview 3 business owners about their single most time-consuming weekly task.',
      uz: '3 ta tadbirkor bilan haftasiga eng ko‘p vaqt oladigan vazifasi haqida suhbatlashing.',
    },
  },
  {
    id: 'market-research',
    number: '03',
    title: { en: 'Market Research', uz: 'Bozor tadqiqoti' },
    summary: {
      en: 'Never confuse compliments with demand. Friends say "great idea" to be polite. True validation is when strangers give you their time, contact details, or a pre-order deposit.',
      uz: 'Maqtovni talab bilan adashtirmang. Do‘stlar odob yuzasidan "zo‘r g‘oya" deyishadi. Haqiqiy tasdiq — begona mijoz sizga vaqt, kontakt yoki oldindan to‘lov berganda bo‘ladi.',
    },
    keyRule: {
      en: 'Ask about past behavior ("When did you last pay to solve this?"), never hypothetical futures.',
      uz: '"Kelajakda olasizmi?" emas, "Oxirgi marta buni hal qilish uchun qachon pul to‘lagansiz?" deb so‘rang.',
    },
    actionTask: {
      en: 'Run 10 short customer discovery conversations before building anything.',
      uz: 'Biror narsa qurishdan oldin 10 ta potensial mijoz bilan qisqa suhbat o‘tkazing.',
    },
  },
  {
    id: 'customer-problems',
    number: '04',
    title: { en: 'Identifying Customer Problems', uz: 'Mijoz muammolarini aniqlash' },
    summary: {
      en: 'Painkillers sell faster than vitamins. Urgent problems that cost customers money, reputation, or hours every week create immediate willingness to pay.',
      uz: 'Og‘riq qoldiruvchi yechimlar vitaminlardan tezroq sotiladi. Har hafta mijozning puli, obro‘si yoki vaqtini yeb yotgan shoshilinch muammolar tezda to‘lov keltiradi.',
    },
    keyRule: {
      en: 'Rank problems by frequency, severity, and current budget spent.',
      uz: 'Muammoni takrorlanishi, og‘irligi va unga ajratilayotgan byudjetga qarab baholang.',
    },
    actionTask: {
      en: 'Write a 1-sentence problem statement specifying WHO hurts, WHEN, and HOW MUCH it costs them.',
      uz: 'Kim qiynalayotgani, qachon va bu unga qanchaga tushayotganini 1 gap bilan yozing.',
    },
  },
  {
    id: 'business-models',
    number: '05',
    title: { en: 'Business Models', uz: 'Biznes modellari' },
    summary: {
      en: 'A business model explains how value turns into repeatable cash: direct sales, subscriptions, commissions/marketplaces, retainers, licensing, or freemium upgrades.',
      uz: 'Biznes modeli qiymat qanday qilib barqaror daromadga aylanishini belgilaydi: to‘g‘ridan-to‘g‘ri savdo, obuna, komissiya/marketpleys, oylik xizmat yoki litsenziya.',
    },
    keyRule: {
      en: 'Match your pricing structure to how often the customer receives value.',
      uz: 'Narx modelini mijoz foydani qanchalik tez-tez olishiga moslang.',
    },
    actionTask: {
      en: 'Compare two monetization options (one-time vs recurring) for your idea.',
      uz: 'G‘oyangiz uchun ikki xil daromad modelini (bir martalik va obuna) solishtiring.',
    },
  },
  {
    id: 'revenue-profit',
    number: '06',
    title: { en: 'Revenue & Profit', uz: 'Tushum va sof foyda' },
    summary: {
      en: 'Revenue is vanity; profit keeps the company alive. Know your gross margin (revenue minus direct cost of goods/service) and net profit (after rent, salaries, ads, taxes).',
      uz: 'Tushum — tashqi ko‘rinish; foyda — biznesning hayotiy quvvati. Yalpi marjani va barcha xarajatlardan keyingi sof foydani aniq hisoblang.',
    },
    keyRule: {
      en: 'Never scale paid advertising before your unit economics are positive.',
      uz: 'Har bir mijozdan keladigan birlik iqtisodiyoti ijobiy bo‘lmaguncha reklamani kengaytirmang.',
    },
    actionTask: {
      en: 'Calculate exact unit cost, selling price, and break-even number of monthly sales.',
      uz: 'Bitta mahsulot tannarxi, sotuv narxi va zararsizlik nuqtasini hisoblang.',
    },
  },
  {
    id: 'cash-flow',
    number: '07',
    title: { en: 'Cash Flow', uz: 'Pul oqimi (Cash Flow)' },
    summary: {
      en: 'Profitable businesses go bankrupt every day because cash enters slower than bills leave. Collect deposits upfront when possible and maintain an operating reserve.',
      uz: 'Foyda ko‘rsatayotgan bizneslar ham pul kech tushgani uchun yopilishi mumkin. Iloji bo‘lsa oldindan to‘lov oling va doimiy moliyaviy zaxira saqlang.',
    },
    keyRule: {
      en: 'Track actual cash in the bank separately from invoiced receivables.',
      uz: 'Hisobdagi haqiqiy naqd pulni vaʼda qilingan to‘lovlardan alohida kuzating.',
    },
    actionTask: {
      en: 'Map your next 30 days of expected cash inflows and mandatory outflows.',
      uz: 'Keyingi 30 kun ichidagi kutilayotgan kirim va majburiy chiqimlarni jadvalga tushiring.',
    },
  },
  {
    id: 'marketing',
    number: '08',
    title: { en: 'Marketing & Distribution', uz: 'Marketing va tarqatish' },
    summary: {
      en: 'Great products fail silently without distribution. Pick one primary channel where your target buyers already gather (Telegram, Instagram, search, direct outreach, referrals) and master it before expanding.',
      uz: 'Yaxshi mahsulot ham tarqatishsiz jimjit yiqiladi. Mijozlaringiz to‘plangan bitta asosiy kanalni (Telegram, Instagram, qidiruv, to‘g‘ridan-to‘g‘ri aloqa) tanlab, mukammal o‘zlashtiring.',
    },
    keyRule: {
      en: 'Speak the exact words your customers use to describe their problem.',
      uz: 'Mijozlaringiz o‘z muammosini aynan qanday so‘zlar bilan aytsa, reklamadagi matnni shunday yozing.',
    },
    actionTask: {
      en: 'Draft one clear offer headline stating outcome + timeframe + who it is for.',
      uz: 'Natija, muddat va kim uchun ekanini ko‘rsatuvchi bitta aniq taklif sarlavhasini yozing.',
    },
  },
  {
    id: 'sales',
    number: '09',
    title: { en: 'Sales', uz: 'Sotuv san’ati' },
    summary: {
      en: 'Honest sales is structured listening. Understand the buyer’s situation, clarify the cost of doing nothing, explain your solution plainly, answer objections without pressure, and ask for a decision.',
      uz: 'Halol sotuv — bu tizimli tinglashdir. Mijoz holatini tushuning, muammo hal bo‘lmasligi qanchaga tushishini ko‘rsating, yechimingizni sodda tushuntiring va qaror so‘rang.',
    },
    keyRule: {
      en: 'Diagnose before prescribing — talk less than 40% of a discovery call.',
      uz: 'Tavsiya berishdan oldin tashxis qo‘ying — suhbatning 40 foizidan kamini o‘zingiz gapiring.',
    },
    actionTask: {
      en: 'Send 5 helpful, non-spammy personal messages to ideal prospects today.',
      uz: 'Bugun 5 ta ideal mijozga foydali va samimiy shaxsiy xabar yuboring.',
    },
  },
  {
    id: 'branding',
    number: '10',
    title: { en: 'Branding & Trust', uz: 'Brend va ishonch' },
    summary: {
      en: 'A brand is not just a logo — it is the reputation you earn every time you keep a promise. Clear positioning, consistent quality, and honest communication compound faster than ads.',
      uz: 'Brend shunchaki logotip emas — bu har safar va’dangizni bajarganingizda yig‘iladigan obro‘dir. Aniq pozitsiya va barqaror sifat reklamadan tezroq natija beradi.',
    },
    keyRule: {
      en: 'Be reliably specific: promise one clear standard and deliver it every single time.',
      uz: 'Bitta aniq standartga va’da bering va uni har safar bexato bajaring.',
    },
    actionTask: {
      en: 'Write down 3 customer promises your brand refuses to break.',
      uz: 'Brendingiz hech qachon buzmaydigan 3 ta mijoz va’dasini belgilang.',
    },
  },
  {
    id: 'customer-psychology',
    number: '11',
    title: { en: 'Customer Psychology', uz: 'Mijoz psixologiyasi' },
    summary: {
      en: 'People make buying decisions to reduce risk, save time, gain certainty, or improve status — then justify them logically. Lower friction, offer real proof, and make onboarding effortless.',
      uz: 'Odamlar xavfni kamaytirish, vaqt tejash, ishonch olish yoki mavqeini oshirish uchun sotib olishadi. Xarid jarayonini sodda qiling va real isbotlarni ko‘rsating.',
    },
    keyRule: {
      en: 'Reduce uncertainty first: clear pricing, transparent terms, and authentic testimonials.',
      uz: 'Avval noaniqlikni yo‘qoting: shaffof narx, aniq shartlar va haqiqiy mijoz fikrlari.',
    },
    actionTask: {
      en: 'Remove one unnecessary step or confusion point from how customers buy from you.',
      uz: 'Xarid qilish jarayonidagi bitta ortiqcha yoki tushunarsiz qadamni olib tashlang.',
    },
  },
];

export const STARTUP_BUILDER_STEPS: Array<{ step: number; title: LocalizedText; promptHint: LocalizedText }> = [
  { step: 1, title: { en: 'Idea Generation', uz: 'G‘oya shakllantirish' }, promptHint: { en: 'Skills, local bottlenecks, and real pain points.', uz: 'Ko‘nikmalar, mahalliy muammolar va real ehtiyojlar.' } },
  { step: 2, title: { en: 'Problem Identification', uz: 'Muammoni aniqlash' }, promptHint: { en: 'Who suffers most and how they cope today?', uz: 'Kim eng ko‘p qiynalmoqda va hozir qanday hal qilyapti?' } },
  { step: 3, title: { en: 'Target Audience', uz: 'Maqsadli auditoriya' }, promptHint: { en: 'Define your first narrow beachhead customer segment.', uz: 'Birinchi tor va aniq mijoz guruhingizni belgilang.' } },
  { step: 4, title: { en: 'Competitor Research', uz: 'Raqobatchilar tahlili' }, promptHint: { en: 'Direct competitors, indirect alternatives, and gaps.', uz: 'Bevosita va bilvosita raqobatchilar hamda bo‘shliqlar.' } },
  { step: 5, title: { en: 'Market Validation', uz: 'Bozorni tekshirish' }, promptHint: { en: 'Fastest low-cost test to prove real willingness to pay.', uz: 'To‘lovga tayyorlikni eng arzon usulda tekshirish.' } },
  { step: 6, title: { en: 'Business Model', uz: 'Biznes modeli' }, promptHint: { en: 'How value flows into predictable cash.', uz: 'Qiymat qanday qilib barqaror pul oqimiga aylanadi.' } },
  { step: 7, title: { en: 'Product Development', uz: 'Mahsulotni loyihalash' }, promptHint: { en: 'Core workflow that solves the #1 pain cleanly.', uz: 'Asosiy muammoni sodda hal qiladigan yechim.' } },
  { step: 8, title: { en: 'MVP Creation', uz: 'MVP yaratish' }, promptHint: { en: 'Smallest useful version shippable within 14 days.', uz: '14 kun ichida chiqarish mumkin bo‘lgan eng sodda versiya.' } },
  { step: 9, title: { en: 'Marketing Strategy', uz: 'Marketing strategiyasi' }, promptHint: { en: 'One focused distribution channel for your first 50 buyers.', uz: 'Birinchi 50 mijoz uchun bitta asosiy kanal.' } },
  { step: 10, title: { en: 'Pricing Strategy', uz: 'Narx belgilash' }, promptHint: { en: 'Anchor price to customer value and unit costs.', uz: 'Mijozga beriladigan qiymat va tannarxga asoslangan narx.' } },
  { step: 11, title: { en: 'Financial Projections', uz: 'Moliyaviy prognoz' }, promptHint: { en: 'Conservative assumptions for costs, runway, and break-even.', uz: 'Xarajat, zaxira va zararsizlik nuqtasi bo‘yicha ehtiyotkor hisob.' } },
  { step: 12, title: { en: 'Launch Roadmap', uz: 'Ishga tushirish rejasi' }, promptHint: { en: 'Exact first 30 days of execution milestones.', uz: 'Ilk 30 kunlik aniq ijro qadamlari.' } },
];

export const ENGLISH_TOPICS = [
  'Business',
  'Successful People',
  'Science',
  'Technology',
  'Daily Life',
  'Leadership',
  'Personal Development',
];

export const ENGLISH_CHALLENGES: Array<{ title: string; promptEn: string; tipUz: string }> = [
  {
    title: '60-Second Vision Pitch',
    promptEn: 'Explain the career or business you want to build over the next 3 years and why it matters to you.',
    tipUz: 'Aniq kelajak zamon (will / going to / plan to) va sabab bog‘lovchilaridan (because, since) foydalaning.',
  },
  {
    title: 'Lesson From a Failure',
    promptEn: 'Describe a real mistake you made and how it changed your daily habits afterwards.',
    tipUz: 'O‘tgan zamon fe’llarini to‘g‘ri ishlating (realized, learned, decided to change).',
  },
  {
    title: 'Negotiation Roleplay',
    promptEn: 'Convince a skeptical client why your service is worth $500 instead of choosing a cheaper alternative.',
    tipUz: 'Xotirjam, ishonchli va qiymatga asoslangan iboralardan foydalaning: "Compared to…", "The real cost of…".',
  },
  {
    title: 'Historical Mind Debate',
    promptEn: 'Whose life philosophy resonates more with you today — Marcus Aurelius or Elon Musk? Defend your answer.',
    tipUz: 'Fikrni dalillash uchun "On the one hand… on the other hand…", "What stands out to me is…" iboralarini qo‘llang.',
  },
];

export const KNOWLEDGE_CATEGORIES = [
  'History',
  'Science',
  'Technology',
  'Psychology',
  'Philosophy',
  'Economics',
  'Business',
  'Finance',
  'Education',
  'Leadership',
  'Geography',
  'Literature',
];

export const DEFAULT_SCHEDULE: Array<{ time: string; title: LocalizedText; block: LocalizedText }> = [
  { time: '07:00', title: { en: 'Morning Reset & Goal Review', uz: 'Tonggi tiklanish va maqsadlarni ko‘rib chiqish' }, block: { en: '20 min', uz: '20 daq' } },
  { time: '08:00', title: { en: 'Deep Work Block (Highest Leverage Task)', uz: 'Chuqur ish bloki (eng muhim vazifa)' }, block: { en: '90 min', uz: '90 daq' } },
  { time: '12:30', title: { en: 'English Speaking Practice Session', uz: 'Ingliz tilida so‘zlashuv mashqi' }, block: { en: '25 min', uz: '25 daq' } },
  { time: '17:00', title: { en: 'Biography & Business Academy Study', uz: 'Buyuk shaxslar va biznes akademiya darsi' }, block: { en: '40 min', uz: '40 daq' } },
  { time: '21:30', title: { en: '5-Question Evening Reflection', uz: 'Kechki 5 savolli sarhisob' }, block: { en: '15 min', uz: '15 daq' } },
];
