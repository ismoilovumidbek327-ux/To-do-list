import { BiographyPerson } from '../types';

export const BIOGRAPHIES_PART_2: BiographyPerson[] = [
  {
    id: 'aristotle',
    name: 'Aristotle',
    category: 'Philosophers & Thinkers',
    categoryUz: 'Faylasuflar va mutafakkirlar',
    era: 'Classical Greece',
    dates: '384 – 322 BCE',
    origin: { en: 'Stagira, Ancient Greece', uz: 'Stagira, Qadimgi Yunoniston' },
    initials: 'AR',
    accentHex: '#C4B5FD',
    tagline: {
      en: 'Foundational thinker of logic, ethics, politics, biology, and habit-based excellence.',
      uz: 'Mantiq, axloq, siyosat, biologiya va odatlar falsafasi asoschilaridan biri.',
    },
    childhood: {
      en: 'Son of a royal Macedonian court physician; exposed early to biological observation and empirical reasoning.',
      uz: 'Saroy tabibining o‘g‘li bo‘lib, bolaligidan kuzatuv va tabiatni o‘rganish muhitida ulg‘aygan.',
    },
    education: {
      en: 'Spent 20 years studying and teaching at Plato’s Academy in Athens before founding his own Lyceum.',
      uz: 'Afinadagi Platon akademiyasida 20 yil o‘qib, keyin o‘zining Litsey maktabini ochgan.',
    },
    difficulties: {
      en: 'Passed over for leadership of Plato’s Academy; later forced to flee Athens due to rising anti-Macedonian hostility.',
      uz: 'Platon akademiyasi rahbarligiga saylanmagan va umrining oxirida siyosiy bosim sababli Afinadan ketishga majbur bo‘lgan.',
    },
    careerBeginnings: {
      en: 'Tutored young Alexander of Macedon, then returned to Athens to build one of history’s first empirical research schools.',
      uz: 'Aleksandr Makedonskiyga ustozlik qilgach, Afinada tarixdagi ilk tadqiqot maktablaridan birini qurgan.',
    },
    achievements: [
      { en: 'Systematized formal logic (syllogisms), rhetoric, virtue ethics, and scientific classification.', uz: 'Mantiq, ritorika, fazilat axloqi va ilmiy tasniflashni tizimlashtirdi.' },
    ],
    keyDecisions: [
      { en: 'Shifted inquiry from pure abstract ideals toward hands-on observation of real nature and human societies.', uz: 'Faqat mavhum g‘oyalardan real tabiat va jamiyatni kuzatishga o‘tdi.' },
    ],
    strategies: [
      { en: 'Seek the Golden Mean: balanced courage between recklessness and cowardice.', uz: 'Oltin o‘rtalikni toping: o‘ylamay tavakkal qilish va qo‘rqoqlik o‘rtasidagi jasorat.' },
    ],
    habits: {
      en: 'Taught while walking the shaded walkways of the Lyceum (the Peripatetic tradition).',
      uz: 'Litsey yo‘laklarida shogirdlar bilan piyoda yurib dars bergan.',
    },
    leadershipPrinciples: [
      { en: 'Character is formed through repeated voluntary actions, not occasional speeches.', uz: 'Xarakter chiroyli gaplar bilan emas, takrorlanuvchi ongli harakatlar bilan shakllanadi.' },
    ],
    quotes: [
      {
        text: {
          en: 'Knowing yourself is the beginning of all wisdom.',
          uz: 'O‘zingni anglash barcha donishmandlikning boshlanishidir.',
        },
        source: 'Widely attributed maxim associated with classical Aristotelian/Delphic tradition',
      },
    ],
    mistakesAndLessons: {
      en: 'Some scientific assumptions (like heavier objects falling faster) persisted unchallenged for centuries — reminding us to test even revered authorities.',
      uz: 'Ba’zi taxminlari asrlar davomida sinovsiz qabul qilingan — eng buyuk ustozlarning ham fikrini tajriba bilan tekshirish zarur.',
    },
    philosophy: {
      en: 'Human flourishing (eudaimonia) comes from practicing virtue, reason, and excellence consistently.',
      uz: 'Inson saodati aql, fazilat va mukammallikni muntazam amalda qo‘llashdan keladi.',
    },
    practicalAdvice: {
      en: 'Choose one virtue you want (discipline, courage, honesty) and practice it in one small decision today.',
      uz: 'Bugun bitta fazilatni (intizom, jasorat yoki halollik) tanlab, uni kichik bir qaroringizda amalda qo‘llang.',
    },
    timeline: [
      { year: '384 BCE', event: { en: 'Born in Stagira', uz: 'Stagirada tug‘ildi' } },
      { year: '367 BCE', event: { en: 'Entered Plato’s Academy', uz: 'Platon akademiyasiga kirdi' } },
      { year: '335 BCE', event: { en: 'Founded the Lyceum in Athens', uz: 'Afinada Litseyni ochdi' } },
    ],
    recommendedResources: ['Nicomachean Ethics', 'Rhetoric'],
  },
  {
    id: 'marcus-aurelius',
    name: 'Marcus Aurelius',
    category: 'Philosophers & Thinkers',
    categoryUz: 'Faylasuflar va mutafakkirlar',
    era: 'Roman Empire',
    dates: '121 – 180 CE',
    origin: { en: 'Rome, Italy', uz: 'Rim, Italiya' },
    initials: 'MA',
    accentHex: '#D4AF37',
    tagline: {
      en: 'Roman Emperor and Stoic philosopher who governed through plague, war, and personal loss.',
      uz: 'Vabo, urush va yo‘qotishlar ichida ham xotirjamlikni saqlagan Rim imperatori va stoik faylasuf.',
    },
    childhood: {
      en: 'Adopted into the imperial line as a teen, known for earnestness and simple living despite palace wealth.',
      uz: 'O‘spirinlikda imperatorlik vorisligiga tayinlangan, saroy hashamatiga qaramay oddiylikni tanlagan.',
    },
    education: {
      en: 'Tutored by leading Stoic thinkers, especially Rusticus, who gifted him Epictetus’s lecture notes.',
      uz: 'Eng yaxshi stoik ustozlardan saboq olib, Epiktet ta’limotidan chuqur ilhomlangan.',
    },
    difficulties: {
      en: 'Endured the Antonine Plague, relentless frontier wars, betrayal by trusted general Avidius Cassius, and the deaths of several of his children.',
      uz: 'Antonin vabosi, og‘ir urushlar, sodiq qo‘mondonining xiyonati va farzandlarini yo‘qotish sinovlaridan o‘tgan.',
    },
    careerBeginnings: {
      en: 'Served diligently under Emperor Antoninus Pius before becoming Emperor himself in 161 CE.',
      uz: 'Milodiy 161-yilda imperator bo‘lib, davlatni adolat va mas’uliyat bilan boshqargan.',
    },
    achievements: [
      { en: 'Authored Meditations — private journal notes never meant for publication, now timeless guidance on self-mastery.', uz: 'Nashr uchun yozilmagan, ammo asrlar osha yashayotgan "O‘zim bilan suhbatlar" (Meditations) asarini qoldirdi.' },
    ],
    keyDecisions: [
      { en: 'Practiced nightly written self-examination to keep absolute power from corrupting his character.', uz: 'Hokimiyat uni buzmasligi uchun har kecha o‘zini yozma tahlil qilib borgan.' },
    ],
    strategies: [
      { en: 'Separate strictly what is within your control (thoughts, actions) from what is outside it.', uz: 'Faqat o‘z nazoratingizdagi narsaga (fikr va harakatga) e’tibor qarating.' },
    ],
    habits: {
      en: 'Journaled privately by tent light during military campaigns, reminding himself to be patient, fair, and grounded.',
      uz: 'Urush lagerlarida ham chodir chirog‘ida kundalik yozib, sabr va adolatni o‘ziga eslatib turgan.',
    },
    leadershipPrinciples: [
      { en: 'Stay calm amid chaos; never complain about conditions — do your duty right now.', uz: 'Tartibsizlikda xotirjam qoling; shikoyat qilmay, hozirgi burchingizni bajaring.' },
    ],
    quotes: [
      {
        text: {
          en: 'You have power over your mind — not outside events. Realize this, and you will find strength.',
          uz: 'Tashqi voqealar emas, o‘z onging ustidan kuching bor. Buni angla va qudrat topasan.',
        },
        source: 'Meditations (common paraphrase of Book IV / VI themes)',
      },
    ],
    mistakesAndLessons: {
      en: 'Leaving imperial succession to his erratic biological son Commodus rather than choosing a proven leader weakened Rome.',
      uz: 'Taxtni munosib nomzod o‘rniga tajribasiz o‘g‘li Kommodga qoldirishi Rimni zaiflashtirdi.',
    },
    philosophy: {
      en: 'Stoic duty: accept reality without bitterness, control your reaction, and serve the common good.',
      uz: 'Voqelikni alamzadaliksiz qabul qil, munosabatingni boshqar va umumiy manfaatga xizmat qil.',
    },
    practicalAdvice: {
      en: 'Every evening, write one frustration you felt and ask: "Was this inside my control, and how can I respond better tomorrow?"',
      uz: 'Har kech bitta asabiylashgan vaziyatingizni yozib, "Bu mening nazoratimdamidi?" deb o‘zingizga savol bering.',
    },
    timeline: [
      { year: '121 CE', event: { en: 'Born in Rome', uz: 'Rimda tug‘ildi' } },
      { year: '161 CE', event: { en: 'Became Roman Emperor', uz: 'Rim imperatori bo‘ldi' } },
      { year: '170–180 CE', event: { en: 'Wrote Meditations during campaigns', uz: 'Meditations asarini yozdi' } },
    ],
    recommendedResources: ['Marcus Aurelius — Meditations (Gregory Hays translation)', 'Donald Robertson — How to Think Like a Roman Emperor'],
  },
  {
    id: 'nelson-mandela',
    name: 'Nelson Mandela',
    category: 'Leaders & Historical Figures',
    categoryUz: 'Liderlar va tarixiy shaxslar',
    era: '20th Century',
    dates: '1918 – 2013',
    origin: { en: 'Mvezo, South Africa', uz: 'Mvezo, Janubiy Afrika' },
    initials: 'NM',
    accentHex: '#14B8A6',
    tagline: {
      en: 'Anti-apartheid leader who turned 27 years in prison into peaceful national reconciliation.',
      uz: '27 yillik qamoqdan keyin nafrat emas, tinch yarashuvni tanlagan buyuk yetakchi.',
    },
    childhood: {
      en: 'Raised in rural Thembu royalty, listening to elders resolve tribal disputes through patience and consensus.',
      uz: 'Qishloq muhitida oqsoqollarning bahslarni sabr va kelishuv bilan hal qilishini kuzatib o‘sgan.',
    },
    education: {
      en: 'Studied law at Fort Hare and University of the Witwatersrand, opening one of South Africa’s first Black law firms.',
      uz: 'Huquqshunoslik bo‘yicha tahsil olib, mamlakatdagi ilk qora tanlilar yuridik firmalaridan birini ochgan.',
    },
    difficulties: {
      en: 'Imprisoned for 27 years — 18 of them in cramped conditions on Robben Island breaking limestone.',
      uz: '27 yil qamoqda, jumladan 18 yil Robben orolida og‘ir sharoitda kun kechirgan.',
    },
    careerBeginnings: {
      en: 'Rose through the African National Congress (ANC) opposing legalized racial segregation.',
      uz: 'Aparteidga qarshi kurashib, ANC yetakchilari safidan joy olgan.',
    },
    achievements: [
      { en: 'Ended apartheid peacefully and became South Africa’s first democratically elected Black president.', uz: 'Aparteidni tinch yo‘l bilan tugatib, Janubiy Afrikaning birinchi demokratik prezidenti bo‘ldi.' },
      { en: 'Co-awarded the 1993 Nobel Peace Prize.', uz: '1993-yilda Tinchlik bo‘yicha Nobel mukofotini oldi.' },
    ],
    keyDecisions: [
      { en: 'Learned his jailers’ language and history to understand them and win long-term respect.', uz: 'Uzoq muddatli hurmat va muloqot uchun hatto qo‘riqchilar tilini o‘rgangan.' },
    ],
    strategies: [
      { en: 'Conquer resentment before negotiating power — bitterness traps the future.', uz: 'Muzokara boshlashdan oldin ichki nafratni yenging.' },
    ],
    habits: {
      en: 'Exercised daily in his tiny cell (running in place, push-ups) to keep both body and mind unbreakable.',
      uz: 'Kichkina kamerada ham har kuni jismoniy mashq qilib, tanasi va ruhini mustahkam saqlagan.',
    },
    leadershipPrinciples: [
      { en: 'Lead from the back when building consensus, step to the front when danger strikes.', uz: 'Kelishuv paytida orqadan boshqaring, xavf paytida oldinga chiqing.' },
    ],
    quotes: [
      {
        text: {
          en: 'I learned that courage was not the absence of fear, but the triumph over it.',
          uz: 'Jasorat qo‘rquvning yo‘qligi emas, balki uning ustidan g‘alaba qozonish ekanligini angladim.',
        },
        source: 'Long Walk to Freedom (1994)',
      },
    ],
    mistakesAndLessons: {
      en: 'Mandela openly admitted shortcomings in family life and later governance challenges — humility deepened public trust.',
      uz: 'Oila hayoti va boshqaruvdagi kamchiliklarini ochiq tan olishi xalq ishonchini yanada oshirgan.',
    },
    philosophy: {
      en: 'Freedom includes liberating both the oppressed and the oppressor from hatred.',
      uz: 'Ozodlik — ham mazlumni, ham zolimni nafrat zanjiridan xalos etishdir.',
    },
    practicalAdvice: {
      en: 'When facing unfair delays, keep training your body, sharpening your mind, and refusing bitterness.',
      uz: 'Adolatsiz kechikishlar paytida ham tanangizni chiniqtiring, aqlingizni charxlang va alamga berilmang.',
    },
    timeline: [
      { year: '1918', event: { en: 'Born in Mvezo', uz: 'Mvezoda tug‘ildi' } },
      { year: '1964', event: { en: 'Sentenced to life imprisonment', uz: 'Umrbod qamoqqa hukm qilindi' } },
      { year: '1990', event: { en: 'Released from prison', uz: 'Ozodlikka chiqdi' } },
      { year: '1994', event: { en: 'Elected President of South Africa', uz: 'Janubiy Afrika prezidenti etib saylandi' } },
    ],
    recommendedResources: ['Nelson Mandela — Long Walk to Freedom'],
  },
  {
    id: 'benjamin-franklin',
    name: 'Benjamin Franklin',
    category: 'Leaders & Historical Figures',
    categoryUz: 'Liderlar va tarixiy shaxslar',
    era: 'Enlightenment Era',
    dates: '1706 – 1790',
    origin: { en: 'Boston / Philadelphia, USA', uz: 'Boston / Filadelfiya, AQSh' },
    initials: 'BF',
    accentHex: '#EAB308',
    tagline: {
      en: 'Self-taught printer, scientist, inventor, diplomat, and architect of daily habit tracking.',
      uz: 'Mustaqil o‘rgangan olim, noshir, diplomat va kunlik odatlar kuzatuvi muallifi.',
    },
    childhood: {
      en: 'Tenth son of a candle maker with only two years of formal schooling; apprenticed at age 12 in his brother’s print shop.',
      uz: 'Atigi 2 yil maktabda o‘qigan va 12 yoshida bosmaxonada shogirdlik qilgan.',
    },
    education: {
      en: 'Taught himself writing by rewriting classic essays from memory, plus French, Italian, Spanish, and physics.',
      uz: 'Mashhur maqolalarni xotiradan qayta yozib yozuvchilikni va bir nechta xorijiy tillarni mustaqil o‘rgangan.',
    },
    difficulties: {
      en: 'Ran away from an abusive apprenticeship with almost no money in Philadelphia, building his reputation from zero.',
      uz: 'Yoshligida pulsiz Filadelfiyaga kelib, obro‘sini noldan tiklagan.',
    },
    careerBeginnings: {
      en: 'Launched a thriving printing business and Poor Richard’s Almanack before retiring from business at age 42 to focus on science and public service.',
      uz: 'Bosmaxona va "Poor Richard’s Almanack" nashrini yurgizib, 42 yoshida ilm-fan va jamoat ishlariga o‘tgan.',
    },
    achievements: [
      { en: 'Invented bifocals, the lightning rod, and founded public libraries and fire departments.', uz: 'Chaqmoq qaytargich, bifokal ko‘zoynak ixtiro qildi va jamoat kutubxonalariga asos soldi.' },
    ],
    keyDecisions: [
      { en: 'Created his famous 13 Virtues weekly tracking chart to systematically improve one habit at a time.', uz: 'O‘zini tarbiyalash uchun mashhur "13 fazilat" haftalik kuzatuv jadvalini yaratdi.' },
    ],
    strategies: [
      { en: 'Form a small peer accountability club (like Franklin’s Junto) to sharpen ideas weekly.', uz: 'Har hafta g‘oyalarni muhokama qiladigan kichik hamfikrlar guruhini tuzing.' },
    ],
    habits: {
      en: 'Asked every morning: "What good shall I do this day?" and every evening: "What good have I done today?"',
      uz: 'Har tong: "Bugun qanday yaxshilik qilaman?", har kech: "Bugun qanday foydali ish qildim?" deb so‘ragan.',
    },
    leadershipPrinciples: [
      { en: 'Listen humbly and avoid dogmatic arguing; persuade through curiosity and mutual benefit.', uz: 'Kamtarlik bilan tinglang va bahs o‘rniga o‘zaro foyda orqali ishontiring.' },
    ],
    quotes: [
      {
        text: {
          en: 'An investment in knowledge pays the best interest.',
          uz: 'Bilimga kiritilgan sarmoya eng katta foyda keltiradi.',
        },
        source: 'The Way to Wealth (1758)',
      },
    ],
    mistakesAndLessons: {
      en: 'Never reached perfection in his "order" virtue — and wisely accepted that consistent progress beats rigid guilt.',
      uz: 'Tartib odatida to‘liq mukammallikka erisha olmaganini tan olgan — uzluksiz yaxshilanish aybdorlik hissiga qaraganda muhimroq.',
    },
    philosophy: {
      en: 'Practical self-improvement paired with civic usefulness creates a rich life.',
      uz: 'Amaliy o‘zini rivojlantirish va jamiyatga foyda keltirish mazmunli hayot asosidir.',
    },
    practicalAdvice: {
      en: 'Track just ONE habit per week using a simple paper grid instead of trying to overhaul your entire life overnight.',
      uz: 'Butun hayotni bir kunda o‘zgartirish o‘rniga haftasiga bitta odatni izchil kuzating.',
    },
    timeline: [
      { year: '1706', event: { en: 'Born in Boston', uz: 'Bostonda tug‘ildi' } },
      { year: '1732', event: { en: 'First Poor Richard’s Almanack', uz: 'Birinchi almanax nashr etildi' } },
      { year: '1752', event: { en: 'Conducted electrical kite experiments', uz: 'Elektr tajribalarini o‘tkazdi' } },
    ],
    recommendedResources: ['The Autobiography of Benjamin Franklin', 'Walter Isaacson — Benjamin Franklin'],
  },
  {
    id: 'thomas-edison',
    name: 'Thomas Edison',
    category: 'Scientists & Inventors',
    categoryUz: 'Olimlar va ixtirochilar',
    era: 'Industrial Revolution',
    dates: '1847 – 1931',
    origin: { en: 'Milan, Ohio, USA', uz: 'Ogaio, AQSh' },
    initials: 'TE',
    accentHex: '#F97316',
    tagline: {
      en: 'Prolific inventor who built the world’s first industrial R&D lab at Menlo Park.',
      uz: 'Dunyodagi ilk sanoat ilmiy-tadqiqot laboratoriyasini yaratgan sermahsul ixtirochi.',
    },
    childhood: {
      en: 'Struggled in rigid schooling and lost much of his hearing young; home-schooled by his mother while selling newspapers on trains.',
      uz: 'Maktabda qiynalgan va eshitish qobiliyatini yo‘qotgan; onasi uyda o‘qitgan va poyezdda gazeta sotib tajriba qilgan.',
    },
    education: {
      en: 'Largely self-educated through obsessive reading at Detroit public libraries and hands-on telegraphy.',
      uz: 'Kutubxonalarda tinimsiz o‘qish va telegrafiya tajribasi orqali mustaqil bilim olgan.',
    },
    difficulties: {
      en: 'Thousands of failed filament materials; his massive West Orange factory burned down in 1914 yet he vowed to rebuild the next morning.',
      uz: 'Minglab muvaffaqiyatsiz sinovlar; 1914-yilda zavodi yonib ketganida ham ertasi kuni qayta qurishni boshlagan.',
    },
    careerBeginnings: {
      en: 'Worked as a fast telegraph operator and built practical improvements to stock tickers and quadruplex telegraphs.',
      uz: 'Telegraf operatoridan boshlab amaliy texnik takomillashtirishlar orqali ilk kapitalini yig‘gan.',
    },
    achievements: [
      { en: 'Held over 1,093 U.S. patents including the phonograph, practical light bulb systems, and motion picture tech.', uz: '1093 dan ortiq patent, jumladan fonograf va elektr yoritish tizimini yaratdi.' },
    ],
    keyDecisions: [
      { en: 'Built a collaborative team lab (Menlo Park) turning invention into a repeatable system.', uz: 'Ixtirochilikni jamoaviy tizimga aylantirgan Menlo Park laboratoriyasini ochdi.' },
    ],
    strategies: [
      { en: 'Rapid systematic iteration: test one variable at a time and keep meticulous lab notebooks.', uz: 'Tez va tizimli sinov: bitta o‘zgaruvchini tekshirib, natijani daftarga qayd eting.' },
    ],
    habits: {
      en: 'Maintained thousands of experimental notebooks logging every failed and successful trial.',
      uz: 'Har bir sinov va xatoni minglab ilmiy daftarlarga yozib borgan.',
    },
    leadershipPrinciples: [
      { en: 'Create environments where curiosity, testing, and clear market usefulness meet.', uz: 'Tajriba va bozor ehtiyoji kesishadigan muhit yarating.' },
    ],
    quotes: [
      {
        text: {
          en: 'Genius is one percent inspiration and ninety-nine percent perspiration.',
          uz: 'Daho bir foiz ilhom va to‘qson to‘qqiz foiz mehnatdan iborat.',
        },
        source: 'Harper’s Monthly Magazine interview, 1932 (original remark c. 1903)',
      },
    ],
    mistakesAndLessons: {
      en: 'Clinging stubbornly to DC power against clearly superior AC transmission wasted years and capital.',
      uz: 'AC tizimi ustun bo‘lsa-da DC’da qattiq turib olish katta vaqt va mablag‘ yo‘qotilishiga olib kelgan.',
    },
    philosophy: {
      en: 'Invention matters only when it becomes practical and improves everyday life.',
      uz: 'Ixtiro faqat kundalik hayotni yaxshilagandagina haqiqiy qiymatga ega.',
    },
    practicalAdvice: {
      en: 'Keep an experiment log: treat every setback as data showing what not to repeat.',
      uz: 'Tajriba daftari tuting: har bir muvaffaqiyatsizlik — takrorlamaslik kerak bo‘lgan qimmatli ma’lumot.',
    },
    timeline: [
      { year: '1847', event: { en: 'Born in Milan, Ohio', uz: 'Ogaioda tug‘ildi' } },
      { year: '1876', event: { en: 'Opened Menlo Park laboratory', uz: 'Menlo Park laboratoriyasini ochdi' } },
      { year: '1879', event: { en: 'Demonstrated practical incandescent lamp', uz: 'Amaliy elektr lampani namoyish etdi' } },
    ],
    recommendedResources: ['Edmund Morris — Edison'],
  },
  {
    id: 'cristiano-ronaldo',
    name: 'Cristiano Ronaldo',
    category: 'Athletes',
    categoryUz: 'Sportchilar',
    era: 'Modern Era',
    dates: '1985 – Present',
    origin: { en: 'Madeira, Portugal', uz: 'Madeyra, Portugaliya' },
    initials: 'CR',
    accentHex: '#EF4444',
    tagline: {
      en: 'Relentless athlete redefining longevity, discipline, and competitive obsession in football.',
      uz: 'Futbolda intizom, uzoq umrli forma va tinimsiz mehnat ramziga aylangan sportchi.',
    },
    childhood: {
      en: 'Grew up in modest conditions on Madeira; moved alone to Lisbon at age 12 leaving his family behind, crying daily from homesickness.',
      uz: 'Kamtarin oilada o‘sgan; 12 yoshida oilasidan uzoqda Lissabonga ko‘chib, sog‘inch va qiyinchiliklarga chidagan.',
    },
    education: {
      en: 'Left formal schooling at 14 to pursue professional football full time through Sporting CP’s academy.',
      uz: '14 yoshida Sporting CP akademiyasida professional futbolga to‘liq o‘tgan.',
    },
    difficulties: {
      en: 'Diagnosed with a racing heart condition at 15 requiring surgery; lost his father at age 20; initially criticized as overly flashy.',
      uz: '15 yoshida yurak jarrohligini boshdan kechirgan; 20 yoshida otasini yo‘qotgan.',
    },
    careerBeginnings: {
      en: 'Impressed Sir Alex Ferguson in a 2003 friendly and transferred to Manchester United.',
      uz: '2003-yilda Manchester Yunaytedga o‘tib, jahon darajasiga ko‘tarilgan.',
    },
    achievements: [
      { en: 'Five-time Ballon d’Or winner and all-time men’s international top scorer.', uz: '5 karra "Oltin to‘p" sohibi va terma jamoalar tarixidagi eng yaxshi to‘purar.' },
    ],
    keyDecisions: [
      { en: 'Treated sleep, nutrition, recovery, and extra training as a full-time science.', uz: 'Uyqu, ovqatlanish, tiklanish va qo‘shimcha mashqni ilmiy tizimga aylantirdi.' },
    ],
    strategies: [
      { en: 'Outwork talent through boring daily consistency long after applause stops.', uz: 'Iste’doddan ko‘ra har kungi zerikarli, ammo barqaror mehnat g‘alaba keltiradi.' },
    ],
    habits: {
      en: 'Arrives early to training, follows structured recovery naps, clean nutrition, and individual skill drills.',
      uz: 'Mashg‘ulotga erta borish, qat’iy ovqatlanish va qo‘shimcha individual mashqlarni odat qilgan.',
    },
    leadershipPrinciples: [
      { en: 'Set the physical and mental standard by example before demanding it from teammates.', uz: 'Boshqalardan talab qilishdan oldin o‘zingiz namuna bo‘ling.' },
    ],
    quotes: [
      {
        text: {
          en: 'Talent without working hard is nothing.',
          uz: 'Mehnat bo‘lmasa, iste’dod hech narsa emas.',
        },
        source: 'Repeatedly stated across career interviews',
      },
    ],
    mistakesAndLessons: {
      en: 'Ego friction in later career chapters proved even icons benefit from graceful adaptability as roles evolve.',
      uz: 'Faoliyatining keyingi bosqichlaridagi keskinliklar o‘zgaruvchan rolga moslashish muhimligini ko‘rsatdi.',
    },
    philosophy: {
      en: 'Your main rival is yesterday’s version of yourself.',
      uz: 'Eng asosiy raqibingiz — kechagi o‘zingiz.',
    },
    practicalAdvice: {
      en: 'Protect your sleep, train consistently even when unmotivated, and track measurable progress weekly.',
      uz: 'Uyquingizni asrang, kayfiyat bo‘lmasa ham mashq qiling va natijani har hafta o‘lchang.',
    },
    timeline: [
      { year: '1985', event: { en: 'Born in Madeira', uz: 'Madeyrada tug‘ildi' } },
      { year: '2003', event: { en: 'Joined Manchester United', uz: 'Manchester Yunaytedga qo‘shildi' } },
      { year: '2008', event: { en: 'Won first Ballon d’Or', uz: 'Birinchi "Oltin to‘p"ni qo‘lga kiritdi' } },
    ],
    recommendedResources: ['Guillem Balagué — Cristiano Ronaldo: The Biography'],
  },
  {
    id: 'michael-jordan',
    name: 'Michael Jordan',
    category: 'Athletes',
    categoryUz: 'Sportchilar',
    era: 'Modern Era',
    dates: '1963 – Present',
    origin: { en: 'Brooklyn / Wilmington, North Carolina, USA', uz: 'Nyu-York / Shimoliy Karolina, AQSh' },
    initials: 'MJ',
    accentHex: '#DC2626',
    tagline: {
      en: 'Six-time NBA Finals MVP who transformed competitive pressure into peak execution.',
      uz: 'Raqobat bosimini eng yuksak natijaga aylantirgan 6 karra NBA chempioni.',
    },
    childhood: {
      en: 'Grew up competing fiercely with his older brother Larry in Wilmington, sharpening grit and hatred of losing.',
      uz: 'Akasi bilan tinimsiz bellashib, yutqazishni yoqtirmaydigan qat’iyatli xarakter shakllantirgan.',
    },
    education: {
      en: 'Played at University of North Carolina under Dean Smith, hitting the 1982 NCAA championship game-winner.',
      uz: 'Shimoliy Karolina universitetida o‘qib, 1982-yilgi finalda g‘alaba to‘pini kiritgan.',
    },
    difficulties: {
      en: 'Left off his high school varsity basketball team as a sophomore; endured repeated physical playoff defeats to Detroit before finally breaking through.',
      uz: 'Maktabning asosiy jamoasidan tushib qolgan; chempionlikdan oldin bir necha yil pley-offda mag‘lubiyat alamini totgan.',
    },
    careerBeginnings: {
      en: 'Drafted 3rd overall by the Chicago Bulls in 1984 and partnered with Nike to redefine athlete branding.',
      uz: '1984-yilda Chikago Bullzga qo‘shilib, Nike bilan hamkorlikda sport brendi tarixini o‘zgartirgan.',
    },
    achievements: [
      { en: 'Six NBA championships, six Finals MVPs, and built the iconic Jordan Brand.', uz: '6 ta NBA chempionligi, 6 ta final MVP va global Jordan brendiga asos soldi.' },
    ],
    keyDecisions: [
      { en: 'Started strength training heavily with Tim Grover to overcome Detroit’s physical defense.', uz: 'Raqibning jismoniy bosimini yengish uchun maxsus kuch mashqlarini boshladi.' },
    ],
    strategies: [
      { en: 'Reframe every setback or slight as controlled fuel for preparation.', uz: 'Har bir mag‘lubiyatni tayyorgarlik uchun yoqilg‘iga aylantiring.' },
    ],
    habits: {
      en: 'Practiced game-speed fundamentals ruthlessly so pressure moments felt familiar.',
      uz: 'Hal qiluvchi daqiqalar odatiy tuyulishi uchun asosiy ko‘nikmalarni maksimal tezlikda mashq qilgan.',
    },
    leadershipPrinciples: [
      { en: 'Demand peak preparation from yourself first, then elevate the whole room.', uz: 'Eng avvalo o‘zingizdan maksimal tayyorgarlikni talab qiling.' },
    ],
    quotes: [
      {
        text: {
          en: 'I have failed over and over and over again in my life. And that is why I succeed.',
          uz: 'Men hayotimda qayta-qayta yutqazganman. Aynan shuning uchun muvaffaqiyatga erishdim.',
        },
        source: 'Nike commercial transcript, 1997',
      },
    ],
    mistakesAndLessons: {
      en: 'Excessive perfectionism sometimes crossed into harshness toward teammates — high standards work best when paired with trust.',
      uz: 'Haddan tashqari talabchanlik ba’zan jamoadoshlariga nisbatan qattiqqo‘llikka aylangan.',
    },
    philosophy: {
      en: 'Fear disappears when preparation exceeds the moment.',
      uz: 'Tayyorgarlik vaziyatdan kuchli bo‘lganda qo‘rquv yo‘qoladi.',
    },
    practicalAdvice: {
      en: 'Stop fearing missed shots — break your weakness into one daily drill and repeat it relentlessly.',
      uz: 'Xato qilishdan qo‘rqmang — zaif tomoningizni aniqlab, har kuni uni mashq qiling.',
    },
    timeline: [
      { year: '1963', event: { en: 'Born in Brooklyn', uz: 'Bruklinda tug‘ildi' } },
      { year: '1984', event: { en: 'Drafted by Chicago Bulls', uz: 'Chikago Bullzga qo‘shildi' } },
      { year: '1991–1998', event: { en: 'Won six NBA titles', uz: 'Oltita NBA chempionligini yutdi' } },
    ],
    recommendedResources: ['Roland Lazenby — Michael Jordan: The Life'],
  },
  {
    id: 'oprah-winfrey',
    name: 'Oprah Winfrey',
    category: 'Artists & Creators',
    categoryUz: 'San’atkorlar va ijodkorlar',
    era: 'Modern Era',
    dates: '1954 – Present',
    origin: { en: 'Kosciusko, Mississippi, USA', uz: 'Missisipi, AQSh' },
    initials: 'OW',
    accentHex: '#C084FC',
    tagline: {
      en: 'Media entrepreneur who built trust, empathy, and ownership into a global platform.',
      uz: 'Samimiyat, ishonch va egalik huquqi orqali global media imperiya qurgan tadbirkor.',
    },
    childhood: {
      en: 'Born January 29, 1954, in rural Kosciusko, Mississippi, to unmarried teenage parents. For her first six years she was raised in deep poverty by her grandmother Hattie Mae Lee — wearing dresses sewn from potato sacks — yet Hattie Mae taught her to read before age three and took her to church where Oprah recited Bible verses and earned the nickname "The Preacher." At age six she moved to inner-city Milwaukee to live with her mother, where she endured severe abuse and neglect during painful teenage years. Moving to Nashville at age 14 to live with her strict, loving father Vernon Winfrey transformed her life: he enforced weekly library reading and book reports, giving her discipline, safety, and confidence.',
      uz: '1954-yil 29-yanvarda Missisipi shtatidagi qishloqda kambag‘al oilada tug‘ilgan. Ilk olti yilini buvisi Xetti Mey qo‘lida o‘tkazgan — kartoshka qopidan tikilgan ko‘ylaklar kiyib ulg‘aysa-da, buvisi unga 3 yoshga to‘lmasdan o‘qishni o‘rgatgan va cherkovda nutq so‘zlatib, o‘ziga ishonch uyg‘otgan. Miluokida onasi bilan yashagan o‘spirinlik yillarida og‘ir zo‘ravonlik va xo‘rliklarni boshdan kechirgan. 14 yoshida Nashvillga, qattiqqo‘l ammo mehribon otasi Vernon oldiga ko‘chib o‘tishi hayotini o‘zgartirdi: otasi undan har hafta kutubxonadan kitob o‘qib hisobot berishni talab qilib, qat’iy intizom berdi.',
    },
    education: {
      en: 'Won an oratory contest at age 17 earning a full scholarship to Tennessee State University, where she studied communication while simultaneously breaking barriers as Nashville’s youngest and first Black female TV news anchor at age 19.',
      uz: '17 yoshida notiqlik tanlovida g‘olib bo‘lib, Tennessi universitetida kommunikatsiya yo‘nalishida bepul grant asosida o‘qigan. 19 yoshida Nashvill televideniyesida ilk qora tanli ayol yangiliklar boshlovchisi bo‘lgan.',
    },
    difficulties: {
      en: 'At age 22 she was hired as a news co-anchor in Baltimore, where producers told her she got too emotionally invested in stories and was "unfit for television news." She was demoted to a low-rated morning chat show — yet that setback led her to discover her natural gift for warm, unscripted conversation. Throughout her early career she also fought intense body-shaming, industry bias, and the burden of rebuilding from severe childhood trauma.',
      uz: '22 yoshida Baltimordagi telekanalda yangiliklar boshlovchisi bo‘lganida rahbariyat uni voqealarga haddan tashqari hissiy munosabatda bo‘lgani uchun "televideniyega mos emas" deb lavozimidan tushirgan. Ammo aynan shu mag‘lubiyat uni oddiy tonggi tok-shouga olib keldi va u o‘zining samimiy suhbat qurish iste’dodini kashf etdi.',
    },
    careerBeginnings: {
      en: 'Began in radio at age 17 while still in high school (WVOL). In 1984 she moved to Chicago to host WLS-TV’s struggling half-hour program AM Chicago; within months she pushed it past Phil Donahue’s dominant national talk show. In 1986 she launched The Oprah Winfrey Show nationwide and formed Harpo Productions ("Oprah" spelled backwards), boldly insisting on full ownership of her program instead of a mere host salary.',
      uz: 'Maktabda o‘qib yurganida 17 yoshida radioda ish boshlagan. 1984-yilda Chikagodagi reytingi past AM Chicago ko‘rsatuvini qabul qilib, bir necha oyda uni mamlakatdagi eng mashhur tok-shouga aylantirgan. 1986-yilda o‘zining The Oprah Winfrey Show dasturini boshlab, shunchaki maosh olish o‘rniga Harpo Productions orqali ko‘rsatuvga to‘liq egalik huquqini qo‘lga kiritgan.',
    },
    achievements: [
      { en: 'Built Harpo Productions, retaining ownership over her creative work for 25 seasons of the highest-rated daytime talk show in U.S. history.', uz: 'Harpo Productions orqali 25 mavsum davom etgan tarixdagi eng mashhur tok-shousiga to‘liq egalik qildi.' },
      { en: 'Became North America’s first Black female billionaire, launched O, The Oprah Magazine, Oprah’s Book Club (shaping global publishing), and OWN network.', uz: 'Shimoliy Amerikadagi ilk qora tanli ayol milliarderga aylandi; O jurnali, kitob klubi va OWN telekanalini ochdi.' },
    ],
    keyDecisions: [
      { en: 'Insisted on owning her show rather than merely collecting a host salary — the defining wealth-creation lesson of modern media.', uz: 'Shunchaki boshlovchi maoshi olish o‘rniga o‘z ko‘rsatuvining egasi bo‘lishni tanladi.' },
      { en: 'Pivoted away from sensationalist 1990s tabloid TV toward purposeful self-development and honest human storytelling.', uz: '1990-yillardagi shov-shuvli shoulardan voz kechib, shaxsiy o‘sish va samimiy hayot hikoyalariga o‘tdi.' },
    ],
    strategies: [
      { en: 'Authentic listening creates deeper loyalty than loud self-promotion.', uz: 'Samimiy tinglash balandparvoz reklamadan ko‘ra mustahkam ishonch yaratadi.' },
    ],
    habits: {
      en: 'Maintains a daily gratitude journal (writing 5 things she is grateful for every day for decades) and prepares thoughtfully before every interview.',
      uz: 'Har kuni shukronalik kundaligini yozadi (har kuni 5 ta sabab) va har bir suhbatga puxta tayyorlanadi.',
    },
    leadershipPrinciples: [
      { en: 'Own your work and align your platform with genuine human growth.', uz: 'O‘z mehnatingizga egalik qiling va uni insonlar o‘sishiga yo‘naltiring.' },
    ],
    quotes: [
      {
        text: {
          en: 'Turn your wounds into wisdom.',
          uz: 'Jarohatlaringizni donishmandlikka aylantiring.',
        },
        source: 'Widely cited remark from Oprah Winfrey speeches',
      },
    ],
    mistakesAndLessons: {
      en: 'Early ventures taught her to separate emotional generosity from disciplined business contracts and due diligence.',
      uz: 'Dastlabki loyihalar his-tuyg‘u va biznes intizomini ajratib olish zarurligini o‘rgatdi.',
    },
    philosophy: {
      en: 'Every person seeks to be heard, understood, and encouraged toward dignity.',
      uz: 'Har bir inson eshitilish, tushunilish va qadr-qimmatini his qilishni istaydi.',
    },
    practicalAdvice: {
      en: 'Build ownership — create assets, audiences, or skills that stay yours across jobs.',
      uz: 'Egalik yarating — ishingiz o‘zgarsa ham o‘zingizda qoladigan bilim, auditoriya yoki aktiv qurishga intiling.',
    },
    timeline: [
      { year: '1954', event: { en: 'Born in Kosciusko, Mississippi', uz: 'Missisipida tug‘ildi' } },
      { year: '1971', event: { en: 'First radio job & university scholarship at 17', uz: '17 yoshida radioda ish boshladi va grant yutdi' } },
      { year: '1976', event: { en: 'Demoted from Baltimore TV news anchor role', uz: 'Baltimor yangiliklaridan pastroq lavozimga tushirildi' } },
      { year: '1984', event: { en: 'Transformed AM Chicago ratings', uz: 'AM Chicago ko‘rsatuvini yuksaltirdi' } },
      { year: '1986', event: { en: 'Launched national Oprah Winfrey Show & Harpo', uz: 'Milliy tok-shousi va Harpo’ni ishga tushirdi' } },
      { year: '2011', event: { en: 'Launched OWN network', uz: 'OWN telekanalini ochdi' } },
    ],
    recommendedResources: ['Oprah Winfrey — What I Know For Sure', 'Kitty Kelley — Oprah: A Biography'],
  },
  {
    id: 'jack-ma',
    name: 'Jack Ma',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Modern Era',
    dates: '1964 – Present',
    origin: { en: 'Hangzhou, China', uz: 'Xanchjou, Xitoy' },
    initials: 'JM',
    accentHex: '#FB923C',
    tagline: {
      en: 'Former English teacher who overcame repeated rejections to co-found Alibaba.',
      uz: 'Ko‘plab rad javoblarini yengib, Alibaba’ga asos solgan sobiq ingliz tili o‘qituvchisi.',
    },
    childhood: {
      en: 'Born Ma Yun on September 10, 1964, in Hangzhou, China, into a modest family of traditional Pingtan storyteller-musicians during the Cultural Revolution. Small in stature and poor in mathematics, Jack fell fiercely in love with English after U.S. President Nixon visited Hangzhou in 1972 and foreign tourists began arriving. Starting around age 12, Jack woke at 5:00 a.m. every morning and biked 40 minutes to the Hangzhou Hotel for nine straight years — rain or shine — offering free city tours to Western visitors purely to practice speaking real English and broaden his worldview.',
      uz: '1964-yil 10-sentabrda Xitoyning Xanchjou shahrida an’anaviy musiqachi va hikoyachi oilasida tug‘ilgan (haqiqiy ismi Ma Yun). Jussasi kichik, matematikada qiynaladigan bola bo‘lgan. 1972-yilda AQSh prezidenti Nikson Xanchjouga tashrif buyurgach, xorijiy sayyohlar kela boshlagan. Taxminan 12 yoshidan boshlab Jek 9 yil davomida har tong soat 5:00 da uyg‘onib, yomg‘ir-qorga qaramay 40 daqiqa velosipedda mehmonxonaga borgan va faqat ingliz tilini o‘rganish hamda dunyoqarashini kengaytirish uchun sayyohlarga bepul gidlik qilgan.',
    },
    education: {
      en: 'Failed China’s grueling Gaokao university entrance exam twice (scoring just 1 out of 120 in math on his first attempt!). Refusing to quit, he studied relentlessly and passed on his third attempt, graduating in English from Hangzhou Normal University in 1988. He also later joked about applying to Harvard ten times and being rejected every single time.',
      uz: 'Universitetga kirish imtihonidan (Gaokao) ikki marta yiqilgan — birinchi urinishda matematikadan 120 balldan atigi 1 ball olgan! Ammo taslim bo‘lmay uchinchi urinishda Xanchjou pedagogika universitetiga kirib, 1988-yilda ingliz tili o‘qituvchisi mutaxassisligini bitirgan. Keyinchalik hazil bilan Garvardga 10 marta hujjat topshirib, 10 marta rad javobi olganini ham aytib o‘tgan.',
    },
    difficulties: {
      en: 'After graduating he faced over 30 job rejections — famously applying to KFC when it opened in Hangzhou: out of 24 applicants, 23 were hired and Jack was the only one rejected. He settled for teaching English at roughly $12/month. His first internet startup, China Pages (1995), struggled financially and lost control to state partners, and a second government-backed web venture frustrated him before Alibaba itself nearly ran out of cash during the 2000–2001 dot-com crash.',
      uz: 'O‘qishni tugatgach 30 dan ortiq ish joyidan rad javobi olgan — Xanchjouda KFC ochilganda 24 nomzoddan 23 nafari qabul qilinib, faqat Jek rad etilgan. Oxiri oyiga qariyb 12 dollar maoshga ingliz tilidan dars bera boshlagan. 1995-yilda ochgan ilk internet loyihasi (China Pages) ham muvaffaqiyatsiz tugagan; 2000-yil inqirozida esa Alibaba ham puldan qisilib, yopilish yoqasiga kelgan.',
    },
    careerBeginnings: {
      en: 'Started a small translation agency in Hangzhou. During a 1995 business trip to Seattle, a friend introduced him to the World Wide Web; Jack typed "beer" into a search engine and found zero Chinese results — spotting a generational opportunity. In February 1999 he gathered 17 friends in his modest apartment, pitched his vision for two hours on a video camera ("If we fail, at least we tried"), pooled ~$60,000, and launched Alibaba to connect small Chinese factories directly with global buyers.',
      uz: 'Xanchjouda kichik tarjima agentligini ochgan. 1995-yilda AQShga safar paytida internet bilan tanishib, qidiruv tizimiga "pivo" so‘zini yozganda Xitoydan bitta ham natija chiqmaganini ko‘rgan va ulkan bo‘shliqni sezgan. 1999-yil fevralda uyiga 17 do‘stini yig‘ib, 2 soat davomida ishtiyoq bilan rejasini tushuntirgan, qariyb 60 ming dollar yig‘ib, kichik xitoy fabrikalarini jahon xaridorlari bilan bog‘lovchi Alibaba’ni ishga tushirgan.',
    },
    achievements: [
      { en: 'Scaled Alibaba, Taobao (defeating eBay in China), and Alipay into a global e-commerce ecosystem serving hundreds of millions of merchants and buyers.', uz: 'Alibaba, Taobao va Alipay orqali millionlab kichik bizneslar uchun elektron tijorat eshigini ochdi.' },
      { en: 'Led Alibaba’s 2014 New York Stock Exchange IPO — the largest global IPO in history at the time ($25 billion raised).', uz: '2014-yilda Nyu-York birjasida o‘sha davr uchun tarixdagi eng yirik IPO’ni ($25 mlrd) amalga oshirdi.' },
    ],
    keyDecisions: [
      { en: 'Built Alipay escrow payments so buyers could trust unknown online sellers — unlocking Chinese e-commerce.', uz: 'Tez daromaddan ko‘ra xaridor va sotuvchi o‘rtasidagi ishonch tizimini (Alipay) birinchi o‘ringa qo‘ydi.' },
      { en: 'Kept Taobao free for small sellers to out-compete eBay’s paid-listing model in China.', uz: 'Xitoy bozorida eBay’ni yengish uchun Taobao platformasini kichik sotuvchilar uchun bepul qildi.' },
    ],
    strategies: [
      { en: 'Use English and global curiosity to bridge local markets to international opportunities.', uz: 'Mahalliy bozorni xalqaro imkoniyatlar bilan bog‘lashda ingliz tilidan ko‘prik sifatida foydalaning.' },
    ],
    habits: {
      en: 'Treated rejection as routine training, kept deep storytelling clarity across the company, and practiced Tai Chi daily for mental calm.',
      uz: 'Rad javobini oddiy mashq sifatida qabul qilgan va xotirjamlik uchun har kuni Tay-Chi bilan shug‘ullangan.',
    },
    leadershipPrinciples: [
      { en: 'Customers first, employees second, shareholders third.', uz: 'Birinchi mijozlar, ikkinchi xodimlar, uchinchi aksiyadorlar.' },
    ],
    quotes: [
      {
        text: {
          en: 'Never give up. Today is hard, tomorrow will be worse, but the day after tomorrow will be sunshine.',
          uz: 'Hech qachon taslim bo‘lmang. Bugun qiyin, ertaga bundan ham og‘ir bo‘lishi mumkin, ammo indinga quyosh chiqadi.',
        },
        source: 'Alibaba documentary / public speech remarks',
      },
    ],
    mistakesAndLessons: {
      en: 'Aggressive regulatory friction in 2020 (halting Ant Group’s IPO) later demonstrated that even tech giants must harmonize growth with public institutions.',
      uz: '2020-yilda davlat tartibga solish qoidalari bilan ziddiyatlar katta kompaniyalar ham barqaror muvozanatni saqlashi kerakligini ko‘rsatdi.',
    },
    philosophy: {
      en: 'Make it easy to do business anywhere — empower the small seller.',
      uz: 'Kichik tadbirkorlarga kuch berib, biznes qilishni hamma joyda osonlashtirish.',
    },
    practicalAdvice: {
      en: 'Practice English like Jack Ma: speak daily with courage, ignore embarrassment, and keep applying after rejections.',
      uz: 'Ingliz tilini uyalmasdan har kuni mashq qiling va rad javoblaridan keyin ham to‘xtamang.',
    },
    timeline: [
      { year: '1964', event: { en: 'Born in Hangzhou, China', uz: 'Xanchjouda tug‘ildi' } },
      { year: '1976–1985', event: { en: 'Biked to hotel daily for 9 years to learn English', uz: '9 yil sayyohlarga bepul gidlik qilib ingliz tili o‘rgandi' } },
      { year: '1988', event: { en: 'Graduated Hangzhou Normal University; taught English', uz: 'Universitetni bitirib ingliz tilidan dars berdi' } },
      { year: '1995', event: { en: 'Discovered the internet on U.S. trip', uz: 'AQSh safarida internet bilan tanishdi' } },
      { year: '1999', event: { en: 'Co-founded Alibaba with 17 partners', uz: '17 hamkor bilan Alibaba’ga asos soldi' } },
      { year: '2003–2004', event: { en: 'Launched Taobao and Alipay', uz: 'Taobao va Alipay’ni ishga tushirdi' } },
      { year: '2014', event: { en: 'Alibaba record $25B NYSE IPO', uz: 'Alibaba’ning tarixiy $25 mlrdlik IPO chiqishi' } },
    ],
    recommendedResources: ['Duncan Clark — Alibaba: The House That Jack Ma Built'],
  },
  {
    id: 'mark-zuckerberg',
    name: 'Mark Zuckerberg',
    category: 'Modern Innovators',
    categoryUz: 'Zamonaviy innovatorlar',
    era: 'Digital Era',
    dates: '1984 – Present',
    origin: { en: 'White Plains, New York, USA', uz: 'Nyu-York, AQSh' },
    initials: 'MZ',
    accentHex: '#3B82F6',
    tagline: {
      en: 'Co-founder of Meta who scaled social networking and pivoted aggressively toward AI and spatial computing.',
      uz: 'Ijtimoiy tarmoqlarni global masshtabga olib chiqqan Meta hammuassisi.',
    },
    childhood: {
      en: 'Born May 14, 1984, in White Plains, New York, and raised in nearby Dobbs Ferry. His father Edward was a dentist who ran a practice attached to the family home, and his mother Karen was a psychiatrist. In middle school Mark learned Atari BASIC from his father and then studied under software tutor David Newman, who jokingly called him a "prodigy." At age 12 he built "ZuckNet," an instant messaging program linking his family home computers with his father’s dental office downstairs. During high school at Ardsley and Phillips Exeter Academy (where he excelled in Latin, Ancient Greek, and fencing), he co-created Synapse Media Player — an early AI-like music recommender that drew reported buyout interest from AOL and Microsoft, which Mark turned down to attend college.',
      uz: '1984-yil 14-mayda Nyu-York shtatidagi Uayt-Pleynsda tug‘ilib, Dobbs Ferri shaharchasida ulg‘aygan: otasi stomatolog, onasi psixiatr bo‘lgan. Maktab davridayoq otasidan dasturlash asoslarini o‘rgangan va 12 yoshida uydagi kompyuterlarni otasining tish klinikasi bilan bog‘laydigan "ZuckNet" messenjerini yaratgan. Phillips Exeter akademiyasida o‘qiyotganida (qadimgi yunon tili, lotin tili va qilichbozlik bilan ham shug‘ullangan) musiqiy didni o‘rganuvchi Synapse dasturini tuzgan; Microsoft va AOL uni sotib olishga qiziqqan, ammo Mark rad etib o‘qishga kirishni tanlagan.',
    },
    education: {
      en: 'Entered Harvard University in 2002 studying psychology and computer science, quickly gaining a reputation as a fast, pragmatic coder (building CourseMatch to help students pick classes and the controversial FaceMash). In summer 2004 he took a leave of absence to move to Palo Alto, California, and scale Facebook full time.',
      uz: '2002-yilda Garvard universitetida psixologiya va informatika yo‘nalishida o‘qishni boshlab, talabalar dars tanlashi uchun CourseMatch kabi foydali ilovalar yaratgan. 2004-yil yozida Facebook’ni kengaytirish uchun Palo-Altoga ko‘chib o‘tib, o‘qishni to‘xtatgan.',
    },
    difficulties: {
      en: 'Endured bitter early lawsuits from Harvard classmates (the Winklevoss twins) and co-founder Eduardo Saverin, Yahoo’s $1 billion buyout pressure in 2006 (when nearly his entire executive team urged him to sell — Mark stood alone at age 22 and said no), a turbulent 2012 IPO and botched mobile pivot, major global privacy scandals (Cambridge Analytica), and a brutal ~75% stock drawdown in 2022 before launching his disciplined 2023 "Year of Efficiency."',
      uz: 'Garvarddagi sobiq hamkasblar va hammuassis bilan uzoq sud jarayonlarini boshdan kechirgan. 2006-yilda Yahoo 1 milliard dollar taklif qilganda deyarli butun rahbariyat sotishni so‘ragan — 22 yoshli Mark yolg‘iz rad javobini bergan. Keyinchalik 2012-yilgi og‘ir IPO, maxfiylik mojarolari (Cambridge Analytica) va 2022-yilda aksiyalar qariyb 75 foizga qulaganidan so‘ng 2023-yilda qat’iy samaradorlik islohotini amalga oshirdi.',
    },
    careerBeginnings: {
      en: 'On February 4, 2004, from Kirkland House dorm room H33 at Harvard, Zuckerberg and roommates Eduardo Saverin, Andrew McCollum, Dustin Moskovitz, and Chris Hughes launched TheFacebook. Focusing on real college email identity, over half of Harvard undergraduates signed up in the first 24 hours; it spread rapidly across Ivy League campuses, dropped "The" after acquiring facebook.com, and grew into the world’s largest social network.',
      uz: '2004-yil 4-fevralda Garvard yotoqxonasidagi xonadan do‘stlari bilan birga TheFacebook’ni ishga tushirgan. Haqiqiy universitet pochtasi bilan ro‘yxatdan o‘tish tizimi tufayli birinchi kunning o‘zidayoq Garvard talabalarining yarmidan ko‘pi ro‘yxatdan o‘tgan va tarmoq tezda butun AQSh universitetlariga, so‘ng dunyoga yoyilgan.',
    },
    achievements: [
      { en: 'Scaled Facebook, Instagram, WhatsApp, and Threads to over 3 billion daily active users across Meta’s family of apps.', uz: 'Facebook, Instagram, WhatsApp va Threads orqali kuniga 3 milliarddan ortiq foydalanuvchini birlashtirdi.' },
      { en: 'Positioned Meta as a major leader in open-weight AI models (Llama) and smart glasses/VR.', uz: 'Meta’ni ochiq AI modellari (Llama) va aqlli ko‘zoynak/VR texnologiyalari yetakchilaridan biriga aylantirdi.' },
    ],
    keyDecisions: [
      { en: 'Turned down Yahoo’s $1B acquisition offer in 2006 at age 22.', uz: '2006-yilda 22 yoshida Yahoo’ning $1 mlrdlik taklifini rad etdi.' },
      { en: 'Acquired Instagram (2012, ~$1B) and WhatsApp (2014, ~$19B) early before mobile disruption could overtake Facebook.', uz: 'Raqobatdan orqada qolmaslik uchun Instagram ($1 mlrd) va WhatsApp’ni ($19 mlrd) o‘z vaqtida sotib oldi.' },
    ],
    strategies: [
      { en: 'Ship quickly, measure real behavior, and make bold platform transitions before old products peak.', uz: 'Tez ishga tushiring, real foydalanuvchi xatti-harakatini o‘lchang va vaqtida yangi texnologiyaga o‘ting.' },
    ],
    habits: {
      en: 'Sets concrete annual personal learning challenges (reading, Mandarin Chinese, Brazilian Jiu-Jitsu/MMA) and keeps a calm minimalist daily routine.',
      uz: 'Har yili bitta yangi shaxsiy sinov (til o‘rganish, kitob o‘qish, jang san’ati) qo‘yishi bilan mashhur.',
    },
    leadershipPrinciples: [
      { en: 'Protect long-term founder conviction even when quarterly sentiment turns negative.', uz: 'Qisqa muddatli tanqidlarga qaramay uzoq muddatli ishonchni saqlang.' },
    ],
    quotes: [
      {
        text: {
          en: 'The biggest risk is not taking any risk.',
          uz: 'Eng katta xavf — umuman tavakkal qilmaslikdir.',
        },
        source: 'Y Combinator Startup School interview, 2011',
      },
    ],
    mistakesAndLessons: {
      en: '"Move fast and break things" caused serious societal trust costs at billion-user scale — speed must mature into responsibility.',
      uz: '"Tez yur va buz" yondashuvi milliardlab foydalanuvchi darajasida jiddiy ishonch muammolariga olib keldi.',
    },
    philosophy: {
      en: 'Build tools that bring people closer and iterate relentlessly on core technology.',
      uz: 'Odamlarni yaqinlashtiruvchi texnologiyalarni yaratish va ularni uzluksiz takomillashtirish.',
    },
    practicalAdvice: {
      en: 'Launch a small version early to real users instead of hiding in private perfectionism for a year.',
      uz: 'Bir yil mukammallashtirib o‘tirish o‘rniga kichik ishlaydigan versiyani tezroq real foydalanuvchiga bering.',
    },
    timeline: [
      { year: '1984', event: { en: 'Born in White Plains, New York', uz: 'Nyu-Yorkda tug‘ildi' } },
      { year: '1996', event: { en: 'Built ZuckNet home/clinic messenger at age 12', uz: '12 yoshida ZuckNet messenjerini yaratdi' } },
      { year: '2004', event: { en: 'Launched TheFacebook at Harvard', uz: 'Garvardda TheFacebook’ni ishga tushirdi' } },
      { year: '2006', event: { en: 'Rejected Yahoo’s $1B acquisition offer', uz: 'Yahoo’ning $1 mlrdlik taklifini rad etdi' } },
      { year: '2012', event: { en: 'Acquired Instagram; Facebook IPO', uz: 'Instagram sotib olindi; IPO' } },
      { year: '2014', event: { en: 'Acquired WhatsApp ($19B)', uz: 'WhatsApp sotib olindi ($19 mlrd)' } },
      { year: '2021', event: { en: 'Rebranded company to Meta', uz: 'Kompaniya Meta deb qayta nomlandi' } },
    ],
    recommendedResources: ['Steven Levy — Facebook: The Inside Story'],
  },
];
