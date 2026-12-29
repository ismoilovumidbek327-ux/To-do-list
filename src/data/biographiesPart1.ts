import { BiographyPerson } from '../types';

export const BIOGRAPHIES_PART_1: BiographyPerson[] = [
  {
    id: 'ibn-sina',
    name: 'Ibn Sina (Avicenna)',
    category: 'Scientists & Inventors',
    categoryUz: 'Olimlar va ixtirochilar',
    era: 'Islamic Golden Age',
    dates: 'c. 980 – 1037',
    origin: { en: 'Afshana (near Bukhara, modern Uzbekistan)', uz: 'Afshona (Buxoro yaqinida, O‘zbekiston)' },
    initials: 'IS',
    accentHex: '#D4AF37',
    portraitUrl: '/src/assets/images/portrait_ibn_sina_1798543343701.jpg',
    tagline: {
      en: 'Polymath physician and philosopher who shaped world medicine for six centuries.',
      uz: 'Olti asr davomida jahon tibbiyotini shakllantirgan qomusiy olim va faylasuf.',
    },
    childhood: {
      en: 'Born near Bukhara into an intellectually active family. His father hosted debates on philosophy, geometry, and astronomy at home, exposing young Husayn to rigorous inquiry from early childhood.',
      uz: 'Buxoro yaqinida ilmga chanqoq oilada tug‘ilgan. Otasining uyida falsafa, geometriya va astronomiya bo‘yicha bahslar o‘tkazilar, bu esa yosh Husaynning tafakkurini erta shakllantirgan.',
    },
    education: {
      en: 'Memorized the Quran by age 10, studied arithmetic with a greengrocer, then mastered logic, Euclidean geometry, astronomy, and medicine largely through independent study — gaining access to the Samanid royal library in Bukhara.',
      uz: '10 yoshida Qur’onni yod olgan, hisob-kitobni sabzavot sotuvchidan o‘rgangan, so‘ng mantiq, geometriya, astronomiya va tibbiyotni mustaqil ravishda Buxorodagi Somoniylar kutubxonasida mukammal o‘zlashtirgan.',
    },
    difficulties: {
      en: 'After the fall of the Samanid dynasty, political instability forced him to move repeatedly across cities. He worked under unpredictable rulers, endured brief imprisonment in the fortress of Fardajan, and still composed major philosophical works while detained.',
      uz: 'Somoniylar davlati qulagandan keyin siyosiy beqarorlik sababli bir shahardan boshqasiga ko‘chishga majbur bo‘lgan. Hatto Fardajon qal’asida hibsda bo‘lgan paytida ham muhim falsafiy asarlarini yozishda davom etgan.',
    },
    careerBeginnings: {
      en: 'By age 18 he had become a respected court physician after successfully treating the Samanid emir Nuh II, earning permission to study inside one of the richest libraries of the medieval world.',
      uz: '18 yoshida Somoniylar amiri Nuh II ni davolab, saroy tabibi sifatida e’tirof etilgan va o‘rta asrlarning eng boy kutubxonalaridan biridan foydalanish huquqini qo‘lga kiritgan.',
    },
    achievements: [
      { en: 'Authored Al-Qanun fi al-Tibb (The Canon of Medicine), a core European and Islamic medical textbook until the 17th century.', uz: 'XVII asrgacha Yevropa va Sharq tibbiyotining asosiy darsligi bo‘lgan "Tib qonunlari" asarini yozdi.' },
      { en: 'Wrote Kitab al-Shifa (The Book of Healing), a massive scientific and philosophical encyclopedia.', uz: 'Ilm-fan va falsafani jamlagan ulkan "Kitob ash-Shifo" qomusini yaratdi.' },
      { en: 'Introduced systematic experimental testing criteria for medicines and identified contagious diseases.', uz: 'Dorilarni tizimli sinash mezonlarini kiritdi va yuqumli kasalliklar tabiatini tavsifladi.' },
    ],
    keyDecisions: [
      { en: 'Prioritized deep independent reading and empirical observation over passive memorization.', uz: 'Yodlab olishdan ko‘ra chuqur mustaqil mutolaa va tajribaga asoslangan kuzatuvni ustun qo‘ydi.' },
      { en: 'Kept writing and systematizing knowledge even during exile and political chaos.', uz: 'Siyosiy beqarorlik va qiyin safarlar paytida ham yozish va bilimni tizimlashtirishni to‘xtatmadi.' },
    ],
    strategies: [
      { en: 'Synthesize across disciplines: combine logic, biology, psychology, and observation into one system.', uz: 'Fanlararo fikrlash: mantiq, biologiya, psixologiya va kuzatuvni yagona tizimga birlashtirish.' },
      { en: 'Document everything clearly so knowledge outlives your immediate era.', uz: 'Bilim asrlar osha xizmat qilishi uchun hamma narsani aniq va tizimli yozib borish.' },
    ],
    habits: {
      en: 'In his dictated autobiography, Ibn Sina described studying late into the night by oil lamp, waking to test difficult problems again, and using sleep/quiet reflection to resolve complex philosophical blocks.',
      uz: 'O‘z tarjimai holida u tun yarmigacha chiroq yorug‘ida o‘qiganini, murakkab muammolarni qayta-qayta tahlil qilganini va charchaganda qisqa dam olib yana fikrlaganini yozgan.',
    },
    leadershipPrinciples: [
      { en: 'Intellectual humility paired with relentless curiosity.', uz: 'Ilmiy kamtarlik va to‘xtovsiz qiziquvchanlik uyg‘unligi.' },
      { en: 'Serve society through reliable, structured expertise rather than superstition.', uz: 'Xurofot emas, aniq va tizimli bilim bilan jamiyatga xizmat qilish.' },
    ],
    quotes: [
      {
        text: {
          en: 'The knowledge of anything, since all things have causes, is not acquired or complete unless it is known by its causes.',
          uz: 'Har bir narsaning sababi bor; biror narsani sababi bilan anglamaguncha, u haqdagi bilim to‘liq bo‘lmaydi.',
        },
        source: 'Attributed paraphrase of Ibn Sina’s methodology in Kitab al-Shifa / Al-Burhan (Posterior Analytics)',
      },
    ],
    mistakesAndLessons: {
      en: 'Excessive physical strain, restless travel, and neglecting his own bodily recovery shortened his life at age 57. Mastery demands sustainable health alongside ambition.',
      uz: 'Doimiy safarlar, haddan tashqari zo‘riqish va o‘z sog‘lig‘iga yetarli dam bermaslik uning hayotini 57 yoshda yakunladi. Buyuklik bilan birga sog‘lom muvozanat ham shart.',
    },
    philosophy: {
      en: 'Human intellect achieves its highest dignity by seeking truth through reason, observation, and ethical discipline.',
      uz: 'Inson aqli haqiqatni mantiq, kuzatuv va axloqiy intizom orqali izlagandagina eng yuksak darajaga yetadi.',
    },
    practicalAdvice: {
      en: 'Build a personal library of core textbooks, summarize ideas in your own words, and study roots/causes — not just surface facts.',
      uz: 'Shaxsiy asosiy kitoblar kutubxonasini shakllantiring, g‘oyalarni o‘z so‘zlaringiz bilan yozing va yuzaki ma’lumot emas, sabablarni o‘rganing.',
    },
    timeline: [
      { year: 'c. 980', event: { en: 'Born in Afshana near Bukhara', uz: 'Buxoro yaqinidagi Afshonada tug‘ildi' } },
      { year: 'c. 997', event: { en: 'Treated Emir Nuh II and gained royal library access', uz: 'Amir Nuh II ni davolab, saroy kutubxonasiga kirdi' } },
      { year: '1014–1025', event: { en: 'Composed major sections of The Canon of Medicine and Book of Healing', uz: '"Tib qonunlari" va "Kitob ash-Shifo"ning asosiy qismlarini yozdi' } },
      { year: '1037', event: { en: 'Passed away in Hamadan', uz: 'Hamadonda vafot etdi' } },
    ],
    recommendedResources: [
      'The Canon of Medicine (selections)',
      'The Life of Ibn Sina (autobiography recorded by al-Juzjani)',
      'Jon McGinnis — Avicenna',
    ],
  },
  {
    id: 'al-khwarizmi',
    name: 'Muhammad ibn Musa al-Khwarizmi',
    category: 'Scientists & Inventors',
    categoryUz: 'Olimlar va ixtirochilar',
    era: 'Islamic Golden Age',
    dates: 'c. 780 – c. 850',
    origin: { en: 'Khwarazm (modern Uzbekistan)', uz: 'Xorazm (O‘zbekiston)' },
    initials: 'AK',
    accentHex: '#60A5FA',
    portraitUrl: '/src/assets/images/portrait_al_khwarizmi_1798543344696.jpg',
    tagline: {
      en: 'Founder of algebra and namesake of the word "algorithm" powering modern computing.',
      uz: 'Algebra asoschisi va zamonaviy kompyuterlar asosidagi "algoritm" atamasi sababchisi.',
    },
    childhood: {
      en: 'Born in the scholarly region of Khwarazm along the Amu Darya River, where Silk Road trade connected Greek, Persian, and Indian mathematical traditions.',
      uz: 'Amudaryo bo‘yidagi ilm-fan markazi bo‘lgan Xorazmda tug‘ilgan. Bu hudud Buyuk Ipak yo‘li orqali yunon, fors va hind ilmiy an’analarini birlashtirar edi.',
    },
    education: {
      en: 'Trained in astronomy, geography, and mathematics, then appointed to the House of Wisdom (Bayt al-Hikma) in Baghdad during Caliph al-Ma’mun’s reign.',
      uz: 'Astronomiya, geografiya va matematika bo‘yicha ta’lim olib, xalifa Ma’mun davrida Bag‘doddagi "Bayt ul-Hikma" (Donishmandlar uyi)da faoliyat yuritgan.',
    },
    difficulties: {
      en: 'Worked across fragmented ancient numeral systems and languages without printing presses or symbolic algebraic notation — writing every equation out in plain prose.',
      uz: 'Bosmaxona va zamonaviy algebraik belgilar yo‘q davrda turli tillardagi tarqoq ilmiy manbalarni tahlil qilib, barcha tenglamalarni so‘zlar bilan tushuntirgan.',
    },
    careerBeginnings: {
      en: 'Served as scholar and chief astronomer at the House of Wisdom, tasked with producing practical methods for inheritance law, land measurement, trade, and celestial tables.',
      uz: 'Donishmandlar uyida olim va bosh astronom sifatida meros taqsimoti, yer o‘lchash, savdo hisob-kitoblari va yulduzlar jadvali uchun amaliy usullar ishlab chiqqan.',
    },
    achievements: [
      { en: 'Published Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala, establishing algebra as an independent discipline.', uz: 'Algebrani mustaqil fan sifatida shakllantirgan "Al-jabr val-muqobala" asarini yozdi.' },
      { en: 'Introduced Hindu-Arabic positional decimal numerals (0–9) to the Islamic world and later Europe.', uz: 'Hind-arab o‘nlik sanoq tizimi va nol tushunchasini jahon ilm-faniga yoydi.' },
      { en: 'Produced Kitab Surat al-Ard, correcting coordinates across Ptolemy’s geography.', uz: 'Ptolemey geografiyasini aniqlashtirgan "Yer surati" kitobini tuzdi.' },
    ],
    keyDecisions: [
      { en: 'Turned abstract math into clean, repeatable step-by-step recipes useful for ordinary citizens.', uz: 'Murakkab matematikani oddiy insonlar ham ishlata oladigan aniq qadam-baqadam usullarga aylantirdi.' },
    ],
    strategies: [
      { en: 'Break overwhelming problems into standard solvable cases (reduction and balancing).', uz: 'Katta muammolarni sodda va standart yechiladigan qismlarga ajrating.' },
      { en: 'Simplify notation and workflows so others can build upon your system.', uz: 'Boshqalar davom ettira olishi uchun usul va tizimlarni maksimal soddalashtiring.' },
    ],
    habits: {
      en: 'Historical records depict patient, methodical compilation and verification of astronomical observations alongside collaborators at Baghdad’s research library.',
      uz: 'Tarixiy manbalarda uning Bag‘dod kutubxonasi olimlari bilan birgalikda astronomik kuzatuvlarni sabr va aniqlik bilan tekshirib borgani qayd etilgan.',
    },
    leadershipPrinciples: [
      { en: 'Clarity is generosity: make complex systems understandable for real-world use.', uz: 'Aniqlik — olijanoblik: murakkab tizimlarni amaliy foydalanish uchun tushunarli qiling.' },
    ],
    quotes: [
      {
        text: {
          en: 'I have composed a short work on calculating by completion and balancing, confining it to what is easiest and most useful in arithmetic.',
          uz: 'Men hisob-kitobda eng oson va eng foydali bo‘lgan usullarni jamlagan qisqa bir asar yozdim.',
        },
        source: 'Opening preface of Al-Jabr wal-Muqabala (c. 820)',
      },
    ],
    mistakesAndLessons: {
      en: 'Earlier geographical tables still carried measurement errors due to limited medieval instruments — demonstrating why continuous revision matters more than claiming perfection.',
      uz: 'O‘rta asr asboblarining cheklanganligi sababli xaritalarda ayrim o‘lchov xatolari saqlanib qolgan. Bu esa mukammallik da’vosidan ko‘ra doimiy yangilab borish muhimligini ko‘rsatadi.',
    },
    philosophy: {
      en: 'True knowledge simplifies complexity and serves practical human needs.',
      uz: 'Haqiqiy bilim murakkablikni soddalashtiradi va insoniyatning amaliy ehtiyojlariga xizmat qiladi.',
    },
    practicalAdvice: {
      en: 'Whenever facing a chaotic problem, write the exact repeatable steps ("your personal algorithm") before acting.',
      uz: 'Har qanday murakkab muammo oldida harakat qilishdan oldin aniq takrorlanuvchi qadamlaringizni (algoritmingizni) yozib oling.',
    },
    timeline: [
      { year: 'c. 780', event: { en: 'Born in Khwarazm', uz: 'Xorazmda tug‘ildi' } },
      { year: 'c. 820', event: { en: 'Wrote the foundational treatise on Algebra', uz: 'Algebra asoslari bo‘yicha risolasini yozdi' } },
      { year: 'c. 830', event: { en: 'Compiled astronomical tables and geography treatise', uz: 'Astronomik jadvallar va geografiya asarini yaratdi' } },
      { year: 'c. 850', event: { en: 'Passed away in Baghdad', uz: 'Bag‘dodda vafot etdi' } },
    ],
    recommendedResources: [
      'Al-Khwarizmi — The Compendious Book on Calculation by Completion and Balancing',
      'Jim Al-Khalili — The House of Wisdom',
    ],
  },
  {
    id: 'amir-temur',
    name: 'Amir Temur (Tamerlane)',
    category: 'Leaders & Historical Figures',
    categoryUz: 'Liderlar va tarixiy shaxslar',
    era: 'Timurid Era',
    dates: '1336 – 1405',
    origin: { en: 'Kesh (Shahrisabz, modern Uzbekistan)', uz: 'Kesh (Shahrisabz, O‘zbekiston)' },
    initials: 'AT',
    accentHex: '#C99B3B',
    portraitUrl: '/src/assets/images/portrait_amir_temur_1798543345083.jpg',
    tagline: {
      en: 'Strategic empire builder and patron of Samarkand’s architectural and scholarly renaissance.',
      uz: 'Samarqand me’moriy va ilmiy uyg‘onish davriga asos solgan buyuk sarkarda va davlat arbobi.',
    },
    childhood: {
      en: 'Born near Kesh in the Barlas tribe. Grew up during deep political fragmentation in Transoxiana, developing horsemanship, tactical judgment, and diplomatic resilience early in life.',
      uz: 'Kesh yaqinida tug‘ilgan. Movarounnahrdagi siyosiy tarqoqlik davrida o‘sib, yoshligidan chavandozlik, strategik fikrlash va diplomatiya mahoratini egallagan.',
    },
    education: {
      en: 'Studied history, governance, military tactics, and poetry; known to play chess intensely to sharpen long-range strategic foresight.',
      uz: 'Tarix, davlat boshqaruvi, harbiy taktika va adabiyotni o‘rgangan; uzoqni ko‘ra bilish qobiliyatini charxlash uchun shaxmatga alohida e’tibor bergan.',
    },
    difficulties: {
      en: 'Survived exile, betrayal by allies, and severe combat wounds to his right arm and leg in Sistan — earning the nickname Timur-i Lang while refusing to abandon his political vision.',
      uz: 'Sistonda og‘ir jarohat olgan, surgun va ittifoqchilar xiyonatini boshidan kechirgan, ammo strategik maqsadidan voz kechmagan.',
    },
    careerBeginnings: {
      en: 'Gradually unified rival factions across Transoxiana and established Samarkand as his capital in 1370.',
      uz: 'Movarounnahrdagi tarqoq kuchlarni birlashtirib, 1370-yilda Samarqandni o‘z davlatining poytaxti etib belgilagan.',
    },
    achievements: [
      { en: 'Unified Transoxiana and built a vast Eurasian state connecting Silk Road trade routes.', uz: 'Movarounnahrni birlashtirib, Buyuk Ipak yo‘lini bog‘lagan yirik davlat barpo etdi.' },
      { en: 'Transformed Samarkand into an enduring center of architecture, astronomy, crafts, and learning.', uz: 'Samarqandni me’morchilik, hunarmandchilik va ilm-fan markaziga aylantirdi.' },
      { en: 'Inspired the Timurid Renaissance carried forward by Shahrukh, Ulugh Beg, and Alisher Navoi.', uz: 'Ulug‘bek va Alisher Navoiy davri — Temuriylar uyg‘onish davriga zamin yaratdi.' },
    ],
    keyDecisions: [
      { en: 'Invested heavily in artisans, architects, engineers, and scholars gathered across his realm.', uz: 'Turli o‘lkalardan eng mohir me’morlar, muhandislar va olimlarni Samarqandga jalb qildi.' },
      { en: 'Organized governance around strict discipline, intelligence networks, and meritocratic promotion.', uz: 'Boshqaruvni qat’iy intizom, razvedka tizimi va munosib kadrlarni tanlash asosida qurdi.' },
    ],
    strategies: [
      { en: 'Plan multiple moves ahead before committing resources (chess-like strategic patience).', uz: 'Kuch sarflashdan oldin bir necha yurish oldinni hisoblab chiqing.' },
      { en: 'Build lasting institutions and infrastructure, not only short-term victories.', uz: 'Faqat bugungi g‘alaba emas, asrlarga qoladigan tizim va bunyodkorlik yarating.' },
    ],
    habits: {
      en: 'Maintained disciplined consultation councils, reviewed detailed state dispatches, and rewarded competence and loyalty systematically.',
      uz: 'Doimiy kengashlar o‘tkazgan, davlat xabarlarini shaxsan ko‘rib chiqqan va sadoqat hamda mahoratni tizimli rag‘batlantirgan.',
    },
    leadershipPrinciples: [
      { en: 'Justice and order hold a state together longer than brute force alone.', uz: 'Davlatni yolg‘iz kuch emas, adolat va qat’iy tartib mustahkam ushlab turadi.' },
      { en: 'Decisive action once deliberation is finished.', uz: 'Kengash va tahlildan keyin ikkilanmasdan qat’iy harakat qilish.' },
    ],
    quotes: [
      {
        text: {
          en: 'Strength is in justice.',
          uz: 'Kuch — adolatdadir.',
        },
        source: 'Widely cited maxim associated with the Timurid governance tradition (Tuzuk-i Timuri, note: later-compiled chronicle)',
      },
    ],
    mistakesAndLessons: {
      en: 'Extreme military brutality during conquests caused vast human suffering and instability after his death. Power built mainly on fear decays quickly compared to lasting civic trust.',
      uz: 'Harbiy yurishlardagi haddan tashqari shafqatsizlik ko‘plab yo‘qotishlarga olib kelgan va vafotidan keyin davlat parchalangan. Qo‘rquvga tayanilgan tizim ishonchga tayanilgan tizimdan tezroq zaiflashadi.',
    },
    philosophy: {
      en: 'Discipline, foresight, and grand vision turn fragmented environments into enduring civilizations.',
      uz: 'Intizom, uzoqni ko‘rish va buyuk maqsad tarqoq muhitni ham yuksak sivilizatsiyaga aylantiradi.',
    },
    practicalAdvice: {
      en: 'Think like a strategist: gather accurate information first, keep your word, and channel ambition into constructive legacy rather than ego.',
      uz: 'Strateg kabi fikrlang: avval aniq ma’lumot to‘plang, so‘zingizda turing va ambitsiyangizni ego emas, bunyodkorlikka yo‘naltiring.',
    },
    timeline: [
      { year: '1336', event: { en: 'Born near Kesh (Shahrisabz)', uz: 'Kesh yaqinida tug‘ildi' } },
      { year: '1370', event: { en: 'Established power in Samarkand', uz: 'Samarqandda hokimiyatni qo‘lga oldi' } },
      { year: '1399–1404', event: { en: 'Grand architectural expansion of Samarkand', uz: 'Samarqandda yirik me’moriy bunyodkorlik ishlari' } },
      { year: '1405', event: { en: 'Died in Otrar during eastern campaign', uz: 'O‘tror shahrida vafot etdi' } },
    ],
    recommendedResources: [
      'Ruy González de Clavijo — Embassy to Tamerlane',
      'Beatrice Forbes Manz — The Rise and Rule of Tamerlane',
    ],
  },
  {
    id: 'leonardo-da-vinci',
    name: 'Leonardo da Vinci',
    category: 'Artists & Creators',
    categoryUz: 'San’atkorlar va ijodkorlar',
    era: 'Italian Renaissance',
    dates: '1452 – 1519',
    origin: { en: 'Vinci, Republic of Florence (Italy)', uz: 'Vinchi, Florensiya (Italiya)' },
    initials: 'LV',
    accentHex: '#B89768',
    portraitUrl: '/src/assets/images/portrait_leonardo_1798543345705.jpg',
    tagline: {
      en: 'Ultimate Renaissance polymath bridging art, anatomy, engineering, and observation.',
      uz: 'San’at, anatomiya, muhandislik va kuzatuvni birlashtirgan Uyg‘onish davri dahosi.',
    },
    childhood: {
      en: 'Born out of wedlock in rural Vinci, meaning he was barred from university and classical Latin professions. He instead roamed Tuscan hills sketching water, birds, plants, and light.',
      uz: 'Vinchi qishlog‘ida tug‘ilgan va universitetga kirish imkonidan mahrum bo‘lgan. Buning o‘rniga tabiat, qushlar, suv va yorug‘likni sinchiklab kuzatib rasm chizgan.',
    },
    education: {
      en: 'Apprenticed in Andrea del Verrocchio’s workshop in Florence, mastering painting, metallurgy, drafting, and mechanics side by side.',
      uz: 'Florensiyadagi Verrokkio ustaxonasida shogird bo‘lib, rassomchilik, metallurgiya, chizmachilik va mexanikani birga o‘rgangan.',
    },
    difficulties: {
      en: 'Struggled deeply with perfectionism and leaving commissions unfinished — including years of abandoned projects and experimental fresco failures like The Battle of Anghiari.',
      uz: 'Mukammallikka intilish sababli ko‘plab buyurtmalarni tugata olmagan va tajribalarining bir qismi muvaffaqiyatsiz yakunlangan.',
    },
    careerBeginnings: {
      en: 'Moved from Florence to Milan offering services primarily as a military engineer and spectacle designer rather than just a painter.',
      uz: 'Florensiyadan Milanga ko‘chib, nafaqat rassom, balki muhandis va ixtirochi sifatida xizmatlarini taklif qilgan.',
    },
    achievements: [
      { en: 'Painted the Mona Lisa and The Last Supper, reshaping visual storytelling.', uz: '"Mona Liza" va "So‘nggi kechki ovqat" kabi durdonalarni yaratdi.' },
      { en: 'Filled thousands of notebook pages studying anatomy, optics, flight, and hydraulics.', uz: 'Anatomiya, optika, parvoz va gidravlika bo‘yicha minglab sahifalik daftarlar qoldirdi.' },
    ],
    keyDecisions: [
      { en: 'Maintained lifelong mirror-written notebooks capturing every observation and question.', uz: 'Umr bo‘yi har bir kuzatuv va savolini daftarlarga muntazam yozib borgan.' },
    ],
    strategies: [
      { en: 'Observe reality directly before trusting textbook claims.', uz: 'Darslikdagi gapga ko‘r-ko‘rona ishonishdan oldin voqelikni o‘zingiz kuzating.' },
      { en: 'Cross-pollinate art and science: creativity grows at intersections.', uz: 'San’at va ilmni birlashtiring: yangi kashfiyotlar sohalar kesishmasida tug‘iladi.' },
    ],
    habits: {
      en: 'Carried pocket notebooks daily, listed curious questions each morning (e.g., "Describe the tongue of a woodpecker"), and dissected forms geometrically.',
      uz: 'Yonida doimo daftar olib yurgan, har kuni o‘ziga qiziqarli savollar qo‘ygan va barcha shakllarni geometrik tahlil qilgan.',
    },
    leadershipPrinciples: [
      { en: 'Relentless curiosity keeps the mind alive at every age.', uz: 'To‘xtovsiz qiziquvchanlik inson aqlini har qanday yoshda yosh saqlaydi.' },
    ],
    quotes: [
      {
        text: {
          en: 'Learning never exhausts the mind.',
          uz: 'O‘rganish aqlni hech qachon charchatmaydi.',
        },
        source: 'Leonardo da Vinci Notebooks (Codex Atlanticus paraphrase widely cited)',
      },
    ],
    mistakesAndLessons: {
      en: 'Chasing infinite refinement meant many masterpieces went unfinished. Shipping finished work teaches faster than endless perfecting.',
      uz: 'Cheksiz mukammallik ortidan quvish ko‘plab ishlarni tugallanmagan qoldirdi. Ishni o‘z vaqtida yakunlash abadiy sayqallashdan foydaliroq.',
    },
    philosophy: {
      en: 'Everything in nature connects to everything else; to understand deeply is to see those hidden patterns.',
      uz: 'Tabiatdagi hamma narsa bir-biriga bog‘langan; chuqur anglash — ana shu yashirin bog‘liqliklarni ko‘ra bilishdir.',
    },
    practicalAdvice: {
      en: 'Carry a notebook and write 3 sharp observations or questions every day — then balance curiosity with strict deadlines.',
      uz: 'Har kuni daftaringizga 3 ta kuzatuv yoki savol yozing, lekin qiziquvchanlikni qat’iy muddat (deadline) bilan muvozanatlang.',
    },
    timeline: [
      { year: '1452', event: { en: 'Born in Vinci', uz: 'Vinchida tug‘ildi' } },
      { year: 'c. 1466', event: { en: 'Apprenticed under Verrocchio in Florence', uz: 'Verrokkio ustaxonasida shogirdlik' } },
      { year: '1495–1498', event: { en: 'Painted The Last Supper in Milan', uz: 'Milanda "So‘nggi kechki ovqat"ni chizdi' } },
      { year: '1503–1517', event: { en: 'Worked on the Mona Lisa', uz: '"Mona Liza" ustida ishladi' } },
    ],
    recommendedResources: ['Walter Isaacson — Leonardo da Vinci', 'The Notebooks of Leonardo da Vinci'],
  },
  {
    id: 'muhammad-al-bukhari',
    name: 'Imam Muhammad al-Bukhari',
    category: 'Philosophers & Thinkers',
    categoryUz: 'Faylasuflar va mutafakkirlar',
    era: 'Islamic Golden Age',
    dates: '810 – 870',
    origin: { en: 'Bukhara (modern Uzbekistan)', uz: 'Buxoro (O‘zbekiston)' },
    initials: 'MB',
    accentHex: '#A78BFA',
    tagline: {
      en: 'Master scholar famed for unmatched rigor in source verification and intellectual integrity.',
      uz: 'Manbalarni tekshirish aniqligi va ilmiy halolligi bilan mashhur buyuk muhaddis olim.',
    },
    childhood: {
      en: 'Lost his father early and temporarily lost his eyesight as a child before recovering. Raised with care by his mother who supported his early scholarly travels.',
      uz: 'Yoshligida otasidan ajralgan va bolaligida ko‘rish qobiliyatini vaqtincha yo‘qotgan. Onasining qo‘llab-quvvatlashi bilan ilm safarlariga otlangan.',
    },
    education: {
      en: 'Traveled across Khorasan, Iraq, Hejaz, Syria, and Egypt for decades, studying under over a thousand scholars to examine chains of narration.',
      uz: 'O‘nlab yillar davomida Xuroson, Iroq, Hijoz, Shom va Misr bo‘ylab sayohat qilib, mingdan ortiq ustozdan saboq olgan.',
    },
    difficulties: {
      en: 'Endured extreme travel hardship, poverty during journeys, and political pressure near the end of his life when rulers sought special privileges in teaching.',
      uz: 'Uzoq safar mashaqqatlari, moddiy qiyinchiliklar va umrining oxirida ilmni siyosiy manfaatga bo‘ysundirish bosimlariga duch kelgan.',
    },
    careerBeginnings: {
      en: 'Began compiling and critically authenticating reports in his late teens, gaining renown for extraordinary memory and strict evidentiary standards.',
      uz: 'O‘spirinlik davridanoq rivoyatlarni tanqidiy tekshirish va tizimlashtirishni boshlab, mustahkam xotirasi va aniqligi bilan tanilgan.',
    },
    achievements: [
      { en: 'Compiled Sahih al-Bukhari over 16 years — reviewing hundreds of thousands of reports to retain only the rigorously authenticated core.', uz: '16 yil davomida yuz minglab manbalarni elakdan o‘tkazib, eng ishonchli "Sahih al-Buxoriy" to‘plamini yaratdi.' },
    ],
    keyDecisions: [
      { en: 'Rejected hearsay regardless of speaker prestige if any link in verification failed.', uz: 'Gapiruvchining mavqeidan qat’i nazar, ishonchlilik zanjiri tasdiqlanmagan har qanday ma’lumotni rad etdi.' },
    ],
    strategies: [
      { en: 'Verify every claim at its primary source before repeating or building upon it.', uz: 'Biror ma’lumotni takrorlashdan oldin uni birlamchi manbada sinchiklab tekshiring.' },
      { en: 'Long-term devotion: a 16-year disciplined standard outlasts rushed shortcuts.', uz: 'Shoshma-shosharlikdan ko‘ra 16 yillik qat’iy sifat standarti asrlar osha yashaydi.' },
    ],
    habits: {
      en: 'Documented for waking frequently at night to write down insights, verifying reliability of every narrator, and maintaining intense spiritual and ethical discipline.',
      uz: 'Tunda ham uyg‘onib fikrlarini yozib olgani, har bir roviyning halolligini tekshirgani va qat’iy axloqiy intizomga amal qilgani bilan mashhur.',
    },
    leadershipPrinciples: [
      { en: 'Intellectual honesty cannot be bought or intimidated.', uz: 'Ilmiy halollikni sotib olish ham, qo‘rqitish ham mumkin emas.' },
    ],
    quotes: [
      {
        text: {
          en: 'Seekers of knowledge must verify integrity before trusting transmission.',
          uz: 'Ilm izlovchi kishi rivoyatga ishonishdan avval uning halolligi va aniqligini tekshirishi shart.',
        },
        source: 'Summary of al-Bukhari’s verified isnad methodology (al-Tarikh al-Kabir)',
      },
    ],
    mistakesAndLessons: {
      en: 'His uncompromising standards drew resentment from insecure authorities — reminding modern thinkers that integrity sometimes carries short-term social cost.',
      uz: 'Uning murosasiz halolligi ayrim hukmdorlarga yoqmadi — bu esa haqiqat va prinsip ba’zan qisqa muddatli sinov talab qilishini eslatadi.',
    },
    philosophy: {
      en: 'Truth is sacred; preserving it requires patience, humility, and uncompromising verification.',
      uz: 'Haqiqat muqaddasdir; uni asrab qolish sabr, kamtarlik va qat’iy tekshiruvni talab qiladi.',
    },
    practicalAdvice: {
      en: 'In an age of misinformation, adopt the verifier’s mindset: check sources, slow down before sharing, and value accuracy over speed.',
      uz: 'Yolg‘on axborot ko‘paygan davrda tekshiruvchi tafakkurini egallang: manbani tekshiring va tezlikdan ko‘ra aniqlikni ustun qo‘ying.',
    },
    timeline: [
      { year: '810', event: { en: 'Born in Bukhara', uz: 'Buxoroda tug‘ildi' } },
      { year: '826', event: { en: 'Began scholarly travels across the Islamic world', uz: 'Uzoq ilm safarlarini boshladi' } },
      { year: 'c. 846', event: { en: 'Completed core compilation of Sahih al-Bukhari', uz: '"Sahih al-Buxoriy"ni yakunladi' } },
      { year: '870', event: { en: 'Passed away in Khartang near Samarkand', uz: 'Samarqand yaqinidagi Xartangda vafot etdi' } },
    ],
    recommendedResources: ['Sahih al-Bukhari (introductory scholarly editions)', 'Al-Adab al-Mufrad'],
  },
  {
    id: 'elon-musk',
    name: 'Elon Musk',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Modern Era',
    dates: '1971 – Present',
    origin: { en: 'Pretoria, South Africa (based in USA)', uz: 'Pretoriya, Janubiy Afrika (AQSh)' },
    initials: 'EM',
    accentHex: '#38BDF8',
    tagline: {
      en: 'First-principles engineer and entrepreneur behind SpaceX and Tesla.',
      uz: 'SpaceX va Tesla ortidagi birlamchi tamoyillar (first-principles) muhandisi va tadbirkori.',
    },
    childhood: {
      en: 'Born June 28, 1971, in Pretoria, South Africa, to Maye Musk (a Canadian-born dietitian and model) and Errol Musk (an electromechanical engineer), alongside younger siblings Kimbal and Tosca. After his parents divorced when Elon was eight, he lived primarily with his father and endured a harsh, emotionally turbulent home environment. At school he was bookish, blunt, and socially isolated — severely bullied by classmates, including once being thrown down concrete stairs and beaten until hospitalized. He retreated deeply into books (reportedly reading through the Encyclopedia Britannica and sci-fi like Isaac Asimov’s Foundation and The Hitchhiker’s Guide to the Galaxy). At age 10 he got a Commodore VIC-20 computer, finished a 6-month BASIC programming manual in three days, and by age 12 wrote and sold the source code of a space shooter game called Blastar to PC and Office Technology magazine for roughly $500.',
      uz: '1971-yil 28-iyunda Janubiy Afrikaning Pretoriya shahrida kanadalik model va diyetolog Mey Mask hamda muhandis Errol Mask oilasida tug‘ilgan (ukasi Kimbal va singlisi Toska bor). Elon sakkiz yoshdaligida ota-onasi ajrashgan va u asosan otasi bilan qolib, og‘ir psixologik muhitda ulg‘aygan. Maktabda kamgap va kitobga berilgani uchun tengdoshlari tomonidan qattiq kamsitilgan va kaltaklangan — bir safar zinadan itarib yuborilib, kasalxonaga tushgan. Najotni kitoblardan topgan: butun Britannica ensiklopediyasini, Ayzek Azimovning "Foundation" asarini va ilmiy fantastikani yutib o‘qigan. 10 yoshida Commodore VIC-20 kompyuteriga ega bo‘lib, 6 oylik BASIC dasturlash darsligini 3 kunda tugatgan va 12 yoshida "Blastar" nomli kompyuter o‘yinini yaratib, uning kodini jurnalga qariyb 500 dollarga sotgan.',
    },
    education: {
      en: 'Graduated from Pretoria Boys High School. At age 17 (1989), wanting to leave South Africa to avoid compulsory apartheid-era military service and reach North America’s tech frontier, he moved to Canada using his mother’s citizenship. Before university he worked brutal manual jobs — shoveling grain at a cousin’s farm in Saskatchewan, cutting logs with a chainsaw, and cleaning boiler rooms at a lumber mill in Vancouver for $18/hour wearing a hazmat suit in extreme heat. He studied at Queen’s University (Ontario) for two years, transferred to the University of Pennsylvania on scholarship earning both a B.A. in Economics (Wharton) and a B.S. in Physics (1997). He famously ran an unlicensed weekend college speakeasy from a 10-bedroom house with roommate Adeo Ressi to pay rent. In 1995 he enrolled in Stanford’s PhD program in applied physics/materials science, only to drop out after two days to catch the early internet wave.',
      uz: 'Pretoriya Boys High maktabini bitirgach, 17 yoshida (1989) majburiy harbiy xizmatdan qochish va Shimoliy Amerikaga o‘tish uchun onasining fuqaroligi orqali Kanadaga ko‘chib ketgan. Universitetga kirishdan oldin og‘ir jismoniy mehnat qilgan: qarindoshining fermasida g‘alla kuragan, o‘rmon kesishda ishlagan va Vankuverdagi yog‘och zavodining o‘ta issiq qozonxonasini maxsus kiyimda tozalab soatiga 18 dollar olgan. Ikki yil Queen’s universitetida o‘qigach, grant bilan Pensilvaniya universitetiga o‘tib, iqtisodiyot (Wharton) va fizika bo‘yicha ikki yo‘nalishda bakalavr darajasini olgan. Talabalik davrida ijarani to‘lash uchun do‘sti bilan 10 xonali uyda dam olish kunlari talabalar kechalari tashkil etgan. 1995-yilda Stenford doktoranturasiga kirgan, ammo internet inqilobini boy bermaslik uchun atigi 2 kundan keyin o‘qishni tashlagan.',
    },
    difficulties: {
      en: 'Early at Zip2 he slept on a beanbag next to his desk, showered at the local YMCA, and used a single PC as both his daytime workstation and nighttime web server. In 2000 he was ousted as CEO of X.com (later PayPal) while flying to his honeymoon, and shortly after contracted severe falciparum malaria in South Africa that nearly killed him. Between 2006 and 2008 SpaceX suffered three consecutive Falcon 1 rocket explosions, exhausting his personal savings. Simultaneously, Tesla struggled with delayed Roadster production and skyrocketing costs during the 2008 global financial crash. Musk described late 2008 as the worst period of his life — borrowing money from friends for rent while fighting to save both companies. On September 28, 2008, SpaceX’s fourth Falcon 1 finally reached orbit (winning a $1.6B NASA contract on December 23), and Tesla closed an emergency financing round literally on Christmas Eve 2008 with hours to spare. Later, during 2017–2018 Tesla Model 3 "production hell," he again slept on the factory floor for weeks.',
      uz: 'Ilk startapi Zip2 davrida pul yetmagani uchun ofisda divanda uxlab, YMCA sport zalida yuvinib yurgan; kunduzi o‘zi kod yozadigan yagona kompyuterni kechasi veb-server sifatida ishlatgan. 2000-yilda asal oyiga uchib ketayotgan paytida X.com (PayPal) rahbarligidan chetlatilgan va ko‘p o‘tmay Janubiy Afrikada og‘ir bezgak kasalligiga chalinib, o‘lim yoqasidan qaytgan. 2006–2008-yillarda SpaceX’ning dastlabki uchta Falcon 1 raketasi portlab ketgan, barcha shaxsiy mablag‘i tugagan. Ayni paytda 2008-yilgi jahon moliyaviy inqirozi vaqtida Tesla ham bankrotlik yoqasiga kelib qolgan — Mask o‘sha oylarni hayotidagi eng og‘ir davr deb atagan, hatto uy ijarasi uchun do‘stlaridan qarz olgan. 2008-yil 28-sentabrda to‘rtinchi Falcon 1 nihoyat orbitaga chiqdi (23-dekabrda NASA bilan 1,6 mlrd dollarlik shartnoma imzolandi), ertasi kuni — Rojdestvo arafasida esa Tesla so‘nggi soatlarda qutqaruvchi investitsiyani yopdi. 2017–2018-yillarda Model 3 ishlab chiqarish inqirozi davrida u yana haftalab zavod polida uxlab ishlagan.',
    },
    careerBeginnings: {
      en: 'In 1995 he co-founded Zip2 (an early online city guide and maps directory for newspapers) with his brother Kimbal using $28,000 borrowed from their father and small angel backing. Compaq acquired Zip2 in 1999 for $307 million, leaving Elon with roughly $22 million. Rather than retiring, he plowed $10 million into founding X.com, an online bank that merged with Confinity to become PayPal. When eBay acquired PayPal for $1.5 billion in 2002, Musk walked away with around $175 million after taxes — then famously refused to diversify safely, putting $100 million into SpaceX (founded 2002 after Russian ICBM makers laughed off his purchase inquiry), $70 million into Tesla (leading Series A in 2004), and $10 million into SolarCity.',
      uz: '1995-yilda ukasi Kimbal bilan otasidan olingan 28 ming dollar va kichik investorlar mablag‘i evaziga gazetalar uchun ilk onlayn xarita va katalog — Zip2 kompaniyasiga asos solgan. 1999-yilda Compaq uni 307 million dollarga sotib olgan va Elonga qariyb 22 million dollar tekkan. Dam olish o‘rniga u 10 millionini X.com onlayn bankiga tikkan; u Confinity bilan birlashib PayPal’ga aylangan. 2002-yilda eBay PayPal’ni 1,5 milliard dollarga sotib olgach, Elonga soliqdan keyin taxminan 175 million dollar qolgan. U pulini xavfsiz joyga qo‘yish o‘rniga hammasini tavakkalga tikkan: 100 mln dollarni SpaceX’ga (Rossiyadan raketa sotib olishga urinishi rad etilgach, 2002-yilda o‘zi qurishga qaror qilgan), 70 mln dollarni Tesla’ga (2004) va 10 mln dollarni SolarCity’ga yo‘naltirgan.',
    },
    achievements: [
      { en: 'Built SpaceX into the world’s dominant orbital launch provider, pioneering reusable Falcon 9 boosters, Dragon crew capsules, Starlink satellite internet, and Starship development.', uz: 'SpaceX’ni qayta ishlatiladigan Falcon 9 raketalari, Dragon fazo kemasi, Starlink interneti va Starship loyihasi bilan jahon kosmik yetakchisiga aylantirdi.' },
      { en: 'Led Tesla from a niche electric sports car startup into a mass-market EV, battery storage, and AI/autonomous vehicle powerhouse.', uz: 'Tesla’ni kichik startapdan global elektromobil, batareya va avtonom boshqaruv gigantiga aylantirdi.' },
      { en: 'Co-founded or backed foundational ventures across payments (PayPal), neurotechnology (Neuralink), tunneling (The Boring Company), AI (OpenAI co-founder; later xAI), and acquired Twitter (rebranded X).', uz: 'PayPal, Neuralink, Boring Company, OpenAI (hammuassis) va xAI kabi yirik texnologiya loyihalarini yaratishda ishtirok etdi.' },
    ],
    keyDecisions: [
      { en: 'Applied first-principles physics thinking: discovering raw aerospace metals cost ~2% of a rocket’s sale price, he chose to build SpaceX rockets in-house rather than buying overpriced legacy hardware.', uz: 'Birlamchi tamoyillar (first-principles) usulini qo‘lladi: raketa xomashyosi sotuv narxining atigi ~2 foizini tashkil etishini hisoblab, raketalarni o‘zi ishlab chiqarishga qaror qildi.' },
      { en: 'Vertically integrated critical parts across both Tesla and SpaceX to compress iteration cycles from years to weeks.', uz: 'Sinov va takomillashtirish siklini yillardan haftalarga tushirish uchun muhim qismlarni o‘z ichida ishlab chiqardi.' },
      { en: 'Used Tesla’s "Secret Master Plan": sell an expensive low-volume sports car first (Roadster) to fund a mid-priced sedan (Model S), then a mass-market car (Model 3).', uz: 'Tesla’ning bosqichma-bosqich rejasini qo‘lladi: avval qimmat sportkar (Roadster), uning foydasidan Model S, so‘ng ommaviy Model 3.' },
    ],
    strategies: [
      { en: 'Reason from fundamental constraints (physics, raw unit cost), not industry analogy ("that is how it has always been done").', uz: 'O‘xshatish emas, eng asosiy cheklovlardan (tannarx, fizika) kelib chiqib fikrlang.' },
      { en: 'Follow the 5-step engineering algorithm: question every requirement, delete unnecessary parts/steps, simplify, accelerate cycle time, and only then automate.', uz: '5 bosqichli muhandislik qoidasi: har bir talabga shubha bilan qarang, keraksizini o‘chiring, soddalashtiring, tezlashtiring va eng oxirida avtomatlashtiring.' },
    ],
    habits: {
      en: 'Documented for relentless time-blocking, skipping large bureaucratic meetings, walking directly onto factory floors and launch pads to solve bottlenecks firsthand, and sleeping roughly 6 hours while openly acknowledging the severe personal and family toll of crisis workweeks.',
      uz: 'Qat’iy vaqt bloklash, ortiqcha majlislardan qochish va muammolarni hal qilish uchun shaxsan zavod va uchirish maydoniga tushishi bilan mashhur (shu bilan birga o‘ta og‘ir ish haftalarining shaxsiy hayotga salbiy ta’sirini ham ochiq tan olgan).',
    },
    leadershipPrinciples: [
      { en: 'Eliminate unnecessary requirements before optimizing or automating.', uz: 'Optimallashtirish yoki avtomatlashtirishdan oldin keraksiz talablarni olib tashlang.' },
      { en: 'Value direct engineering truth over corporate hierarchy — if a frontline technician sees a flaw, fix it immediately.', uz: 'Lavozim ierarxiyasidan ko‘ra muhandislik haqiqatini ustun qo‘ying.' },
    ],
    quotes: [
      {
        text: {
          en: 'Boil things down to their fundamental truths and reason up from there.',
          uz: 'Muammoni eng asosiy haqiqatlarga ajrating va shu yerdan yuqoriga qarab fikrlang.',
        },
        source: 'Kevin Rose interview, 2012 (Foundation)',
      },
    ],
    mistakesAndLessons: {
      en: 'Chronic over-optimistic delivery timelines, prematurely over-automating the Model 3 assembly line (admitting "humans are underrated"), and impulsive public statements triggered costly regulatory and reputational setbacks. Relentless ambition needs disciplined communication and sober scheduling.',
      uz: 'Haddan tashqari optimistik muddatlar, Model 3 liniyasini erta avtomatlashtirish ("odamlar qobiliyatini past baholaganman" deb tan olgan) va shoshqaloq bayonotlar qimmat xatolarga olib kelgan. Katta g‘oyaga sovuqqon muloqot va real reja ham kerak.',
    },
    philosophy: {
      en: 'Expand the scope and resilience of human consciousness and capability through relentless engineering iteration.',
      uz: 'Muhandislik va uzluksiz sinovlar orqali insoniyat imkoniyatlarini kengaytirish va kelajakni ongli qurish.',
    },
    practicalAdvice: {
      en: 'Question "that is just how it is done" — calculate raw costs, break intimidating problems into physics/math basics, and test your smallest working prototype fast.',
      uz: '"Hamma shunday qiladi" degan gapni shubha ostiga oling — real tannarxni hisoblab, eng kichik ishlaydigan prototipni tez sinang.',
    },
    timeline: [
      { year: '1971', event: { en: 'Born in Pretoria, South Africa', uz: 'Pretoriyada tug‘ildi' } },
      { year: '1983', event: { en: 'Sold Blastar game code at age 12 (~$500)', uz: '12 yoshida Blastar o‘yin kodini sotdi (~$500)' } },
      { year: '1989', event: { en: 'Moved to Canada at age 17', uz: '17 yoshida Kanadaga ko‘chdi' } },
      { year: '1995–1999', event: { en: 'Built Zip2; sold to Compaq ($307M)', uz: 'Zip2’ni yaratdi va Compaq’ga sotdi ($307 mln)' } },
      { year: '2002', event: { en: 'PayPal sold to eBay ($1.5B); founded SpaceX', uz: 'PayPal sotildi ($1,5 mlrd); SpaceX asos solindi' } },
      { year: '2004', event: { en: 'Led Tesla Series A funding round', uz: 'Tesla’ga asosiy sarmoya kiritdi' } },
      { year: '2008', event: { en: 'Falcon 1 reached orbit (4th try); NASA contract & Tesla saved', uz: 'Falcon 1 orbitaga chiqdi; NASA shartnomasi va Tesla qutqarildi' } },
      { year: '2015', event: { en: 'First Falcon 9 orbital booster landing', uz: 'Birinchi qayta qo‘ngan orbital raketa bosqichi' } },
      { year: '2022', event: { en: 'Acquired Twitter (rebranded X)', uz: 'Twitter’ni sotib olib X deb qayta nomladi' } },
    ],
    recommendedResources: ['Walter Isaacson — Elon Musk', 'Ashlee Vance — Elon Musk'],
  },
  {
    id: 'steve-jobs',
    name: 'Steve Jobs',
    category: 'Technology Pioneers',
    categoryUz: 'Texnologiya kashshoflari',
    era: 'Modern Era',
    dates: '1955 – 2011',
    origin: { en: 'San Francisco, California, USA', uz: 'San-Fransisko, AQSh' },
    initials: 'SJ',
    accentHex: '#94A3B8',
    tagline: {
      en: 'Co-founder of Apple who fused minimalist design, engineering, and consumer storytelling.',
      uz: 'Minimalistik dizayn, muhandislik va hikoya san’atini birlashtirgan Apple hammuassisi.',
    },
    childhood: {
      en: 'Born February 24, 1955, in San Francisco to Joanne Schieble and Abdulfattah Jandali, and immediately placed for adoption with Paul and Clara Jobs — a loving working-class couple in Mountain View, California (right inside early Silicon Valley). Paul, a machinist and mechanic, taught young Steve carpentry and electronics in the family garage, famously insisting that a craftsman must paint even the unseen back of a cabinet nicely because "you will know." Neighbor Larry Lang introduced Steve to Heathkit electronics, and at age 12 Jobs boldly cold-called HP co-founder Bill Hewlett asking for spare frequency-counter parts — winning both the parts and a summer job at Hewlett-Packard.',
      uz: '1955-yil 24-fevralda San-Fransiskoda tug‘ilib, darhol Mauntin-Vyudagi oddiy mehnatkash oila — Pol va Klara Jobs tomonidan asrab olingan. Mexanik va duradgor Pol kichik Stivga garajda ustachilik va elektronikani o‘rgatgan hamda ko‘rinmaydigan shkaf orqasini ham sifatli ishlash kerakligini uqtirgan ("boshqalar ko‘rmasa ham, o‘zing bilasan"). 12 yoshida Stiv qo‘rqmasdan HP asoschisi Bill Xyulettga uy telefonidan qo‘ng‘iroq qilib, detal so‘ragan va natijada nafaqat detallar, balki HP’da yozgi ishga ham ega bo‘lgan.',
    },
    education: {
      en: 'Attended Homestead High School in Cupertino, where he met Steve Wozniak and attended meetings of the Homebrew Computer Club. In 1972 he enrolled at expensive Reed College in Oregon, spending his parents’ life savings before dropping out after one semester. For 18 months he slept on friends’ dorm floors, returned Coke bottles for five-cent refunds to buy food, walked seven miles every Sunday for a free Hare Krishna temple meal, and audited classes that fascinated him — especially Robert Palladino’s calligraphy course, which directly inspired the proportional typography and multiple fonts of the first Macintosh.',
      uz: 'Kupertinodagi Homestead maktabida Stiv Voznyak bilan tanishgan va Homebrew Computer Club yig‘ilishlarida qatnashgan. 1972-yilda Oregon shtatidagi Reed kollejiga kirib, ota-onasining jamg‘armasini behuda sarflamaslik uchun bir semestrdan keyin o‘qishni tashlagan. Keyingi 18 oy do‘stlarining xonasi polida uxlagan, oziq-ovqatga pul topish uchun ichimlik shishalarini topshirgan, har yakshanba bepul tushlik uchun 7 mil piyoda yurgan va faqat o‘ziga yoqqan darslarga — xususan xattotlik kursiga qatnagan. Aynan shu xattotlik bilimi keyinchalik Macintosh shriftlarini yaratishga asos bo‘lgan.',
    },
    difficulties: {
      en: 'After working briefly at Atari and traveling to India in search of spiritual clarity, Jobs grew Apple rapidly — only to be stripped of operational control and pushed out of his own company in 1985 at age 30 by CEO John Sculley (whom Jobs himself had recruited). Calling it "the best thing that could have happened to me," he spent a challenging decade rebuilding: NeXT computers were technically brilliant yet too expensive to sell well, and Pixar burned through $50 million of his personal cash before Toy Story (1995) saved the studio. In 2003 he was diagnosed with a rare pancreatic neuroendocrine tumor, battling it for eight years while launching Apple’s greatest products.',
      uz: 'Apple tez o‘sganidan so‘ng 1985-yilda, 30 yoshida o‘zi yollagan bosh direktor Jon Skalli bilan ziddiyat oqibatida o‘zi asos solgan kompaniyadan chetlatilgan. O‘zini yo‘qotmasdan NeXT kompaniyasini tuzdi (dastlab sotuvlari og‘ir kechdi) va Pixar studiyasiga 50 million dollar shaxsiy pulini tikib, uzoq yillar foydasiz ushlab turdi — 1995-yildagi "Toy Story" multfilmi hamma narsani o‘zgartirdi. 2003-yilda oshqozon osti bezi saratoni aniqlanib, sakkiz yil kasallik bilan kurashgan holda eng mashhur mahsulotlarini taqdim etdi.',
    },
    careerBeginnings: {
      en: 'In April 1976 Jobs (age 21) and Wozniak (26) launched Apple Computer in the Jobs family garage, selling Jobs’s Volkswagen van and Wozniak’s HP calculator to fund the first Apple I circuit boards. An early $50,000 order from the Byte Shop turned hobbyists into entrepreneurs, and the Apple II (1977) — the first mass-market personal computer in a sleek plastic case — ignited the personal computing revolution. By 1980 Apple’s IPO made Jobs worth over $200 million at age 25.',
      uz: '1976-yil aprelda 21 yoshli Stiv Jobs va 26 yoshli Stiv Voznyak Jobslar oilasining garajida Apple Computer’ga asos solgan; dastlabki sarmoya uchun Stiv o‘zining Volkswagen mashinasini, Voznyak esa kalkulyatorini sotgan. Byte Shop do‘konining 50 ming dollarlik buyurtmasi ularni haqiqiy biznesga olib kirdi, 1977-yilgi Apple II shaxsiy kompyuter inqilobini boshlab berdi. 1980-yilda Apple IPO’ga chiqqanda Jobs atigi 25 yoshida 200 million dollardan ortiq boylikka ega bo‘ldi.',
    },
    achievements: [
      { en: 'Co-founded Apple and spearheaded the Apple II, Macintosh (1984), iMac, iPod, iPhone (2007), and iPad — turning Apple into the world’s most valuable company.', uz: 'Apple II, Macintosh, iMac, iPod, iPhone va iPad yaratilishiga boshchilik qilib, Apple’ni dunyodagi eng qimmatli kompaniyalardan biriga aylantirdi.' },
      { en: 'Financed and guided Pixar Animation Studios through Toy Story and a $7.4B Disney acquisition in 2006.', uz: 'Pixar studiyasini jahon animatsiya gigantiga aylantirdi (2006-yilda Disney $7,4 mlrdga sotib oldi).' },
      { en: 'Returned to Apple in 1997 when the company was roughly 90 days from bankruptcy and orchestrated one of business history’s greatest turnarounds.', uz: '1997-yilda bankrotlikka 90 kun qolgan Apple’ga qaytib, biznes tarixidagi eng buyuk tiklanishni amalga oshirdi.' },
    ],
    keyDecisions: [
      { en: 'Ruthlessly cut 70% of Apple’s bloated product line in 1997 to a simple 2×2 grid: Consumer/Pro × Desktop/Portable.', uz: '1997-yilda Apple’ning ortiqcha mahsulotlarini keskin qisqartirib, atigi 4 ta asosiy yo‘nalishga e’tibor qaratdi.' },
      { en: 'Built an end-to-end closed ecosystem pairing hardware, software, retail stores, and digital distribution (iTunes/App Store).', uz: 'Uskuna, dastur, do‘konlar va raqamli platformani (iTunes/App Store) yagona ekotizimga birlashtirdi.' },
    ],
    strategies: [
      { en: 'Focus means saying no to hundreds of good ideas.', uz: 'Fokus — yuzlab yaxshi g‘oyalarga "yo‘q" deya olishdir.' },
      { en: 'Design is how something works, not merely decoration.', uz: 'Dizayn faqat ko‘rinish emas, balki narsaning qanday ishlashidir.' },
    ],
    habits: {
      en: 'Known for long walking meetings, obsessive product critiques, and simple consistent attire (black turtleneck, jeans, sneakers) to save decision energy.',
      uz: 'Piyoda yurib muhokama o‘tkazishi va ortiqcha qarorlarga energiya sarflamaslik uchun bir xil sodda kiyinishi bilan mashhur.',
    },
    leadershipPrinciples: [
      { en: 'Small teams of exceptional people outperform massive bureaucracies.', uz: 'Katta byurokratiyadan ko‘ra kuchli mutaxassislardan iborat kichik jamoa ustun.' },
    ],
    quotes: [
      {
        text: {
          en: 'Stay hungry. Stay foolish.',
          uz: 'Ilmga chanqoq bo‘ling. Tajriba qilishdan qo‘rqmang.',
        },
        source: 'Stanford Commencement Address, June 12, 2005 (quoting The Whole Earth Catalog)',
      },
    ],
    mistakesAndLessons: {
      en: 'Early harsh management alienated talented allies, and delaying conventional cancer treatment for nine months proved tragic. Empathy and timely science-based decisions matter.',
      uz: 'Yoshligidagi keskin muomala kuchli hamkorlarni uzoqlashtirgan, tibbiy davoni to‘qqiz oyga kechiktirishi esa og‘ir oqibat bergan. Hamdardlik va o‘z vaqtida to‘g‘ri qaror muhim.',
    },
    philosophy: {
      en: 'Technology reaches its highest value when married to the liberal arts and human intuition.',
      uz: 'Texnologiya san’at va insoniy sezgi bilan qo‘shilgandagina eng yuksak qiymat yaratadi.',
    },
    practicalAdvice: {
      en: 'Audit your projects this week and ruthlessly cut distractions so your best work gets full focus.',
      uz: 'Shu hafta ishlaringizni tahlil qilib, chalg‘ituvchi ikkilamchi vazifalarni qisqartiring.',
    },
    timeline: [
      { year: '1955', event: { en: 'Born in San Francisco; adopted by Paul & Clara Jobs', uz: 'San-Fransiskoda tug‘ildi; Jobs oilasiga asrab olindi' } },
      { year: '1976', event: { en: 'Co-founded Apple Computer in family garage', uz: 'Oila garajida Apple’ga asos soldi' } },
      { year: '1984', event: { en: 'Launched the original Macintosh', uz: 'Birinchi Macintosh taqdim etildi' } },
      { year: '1985', event: { en: 'Ousted from Apple; founded NeXT & later bought Pixar', uz: 'Apple’dan ketdi; NeXT va Pixar’ni boshqardi' } },
      { year: '1997', event: { en: 'Returned as Apple CEO; streamlined products', uz: 'Apple’ga qaytib, kompaniyani qutqardi' } },
      { year: '2007', event: { en: 'Introduced the iPhone', uz: 'iPhone taqdim etildi' } },
      { year: '2011', event: { en: 'Passed away at age 56', uz: '56 yoshida vafot etdi' } },
    ],
    recommendedResources: ['Walter Isaacson — Steve Jobs', 'Stanford Commencement Speech (2005)'],
  },
  {
    id: 'bill-gates',
    name: 'Bill Gates',
    category: 'Technology Pioneers',
    categoryUz: 'Texnologiya kashshoflari',
    era: 'Modern Era',
    dates: '1955 – Present',
    origin: { en: 'Seattle, Washington, USA', uz: 'Sietl, AQSh' },
    initials: 'BG',
    accentHex: '#60A5FA',
    tagline: {
      en: 'Co-founder of Microsoft who helped place software on desks globally and pivoted to global health.',
      uz: 'Dasturiy ta’minotni butun dunyoga yoygan Microsoft hammuassisi va global xayriyachi.',
    },
    childhood: {
      en: 'Born October 28, 1955, in Seattle into an affluent, intellectually demanding family: his father William H. Gates II was a prominent lawyer and his mother Mary Maxwell Gates served on major corporate and charity boards. As a boy ("Trey"), Bill was intensely competitive and a voracious reader — memorizing World Book Encyclopedia entries and getting bored in standard classrooms. At age 13 his parents moved him to private Lakeside School, whose Mothers’ Club astonishingly funded a Teletype terminal connected to a GE mainframe. There Bill met older student Paul Allen; together they coded a tic-tac-toe program, exploited computer bugs for free hours, and started Traf-O-Data (a traffic-counting startup) as teenagers.',
      uz: '1955-yil 28-oktabrda Sietlda o‘qimishli va faol oilada tug‘ilgan: otasi taniqli advokat, onasi esa yirik jamoat va kompaniya kengashlari a’zosi bo‘lgan. Yoshligidan kuchli raqobat ruhiga ega va o‘ta ko‘p o‘qiydigan bola bo‘lib, hatto ensiklopediyani boshidan oxirigacha o‘qib chiqqan. 13 yoshida ota-onasi uni xususiy Lakeside maktabiga o‘tkazgan — aynan shu maktabning ota-onalar qo‘mitasi kompyuter terminalini ijaraga olgani uning taqdirini o‘zgartirdi. U yerda Pol Allen bilan tanishib, minglab soat dasturlash bilan shug‘ullandi va o‘spirinligidayoq yo‘l harakatini hisoblaydigan Traf-O-Data startapini boshladi.',
    },
    education: {
      en: 'Scored 1590 out of 1600 on the SAT and enrolled at Harvard University in 1973 intending pre-law before gravitating toward advanced mathematics and graduate computer science. In December 1974 Paul Allen showed him the cover of Popular Electronics featuring the Altair 8800 kit computer — realizing the personal computer revolution was starting without them, Gates took a leave of absence (never returning to finish his degree) to build Microsoft.',
      uz: 'SAT imtihonidan 1600 dan 1590 ball olib, 1973-yilda Garvard universitetiga kirgan va dastlab huquqshunoslik, so‘ng matematika hamda informatikaga chuqur sho‘ng‘igan. 1974-yil dekabrda Pol Allen unga Altair 8800 kompyuteri tasvirlangan jurnalni ko‘rsatganida, shaxsiy kompyuterlar davri boshlanganini tushunib, 1975-yilda o‘qishni to‘xtatib Microsoft’ni qurishga otlangan.',
    },
    difficulties: {
      en: 'Early software piracy angered him as hobbyists copied Altair BASIC without paying — pushing him to write his controversial 1976 "Open Letter to Hobbyists." In the late 1990s Microsoft endured a bruising U.S. Department of Justice antitrust lawsuit that nearly broke up the company and drained years of leadership focus, contributing to Microsoft missing early smartphone OS dominance to Apple and Google. Gates also had to grow past abrasive micromanaging (reviewing every line of employee code) to trust executives.',
      uz: '1970-yillarda dasturlarning bepul ko‘chirib olinishiga qarshi kurashib, o‘zining mashhur "Xobbi ishqibozlariga ochiq xat"ini yozgan. 1990-yillar oxirida AQSh Adliya vazirligining monopoliyaga qarshi uzoq sud jarayoni kompaniyani bo‘lib yuborish xavfini keltirib chiqardi va rahbariyat e’tiborini chalg‘itib, mobil operatsion tizimlar (smartfonlar) davrini Apple va Google’ga boy berishga sabab bo‘ldi.',
    },
    careerBeginnings: {
      en: 'Gates and Allen wrote an Altair BASIC interpreter in eight weeks without even owning an Altair machine, demonstrating it successfully in Albuquerque in 1975 and co-founding Microsoft (originally "Micro-Soft"). The decisive breakthrough came in 1980 when IBM asked Microsoft for an operating system for its new PC: Gates bought rights to an existing OS (86-DOS) from Seattle Computer Products, adapted it as MS-DOS, and crucially licensed it *non-exclusively* to IBM — allowing Microsoft to sell DOS to every IBM-clone maker on Earth.',
      uz: '1975-yilda ular qo‘lida Altair kompyuteri bo‘lmay turib, simulyatorda 8 hafta ichida BASIC interpretatorini yozib, uni muvaffaqiyatli namoyish etgan va Microsoft’ga asos solgan. 1980-yilda eng hal qiluvchi burilish yuz berdi: IBM shaxsiy kompyuteri uchun operatsion tizim so‘raganida, Gates Seattle Computer Products’dan 86-DOS huquqini sotib olib, uni MS-DOS sifatida IBM’ga *eksklyuziv bo‘lmagan* litsenziya asosida berdi — bu Microsoft’ga butun dunyodagi boshqa kompyuter ishlab chiqaruvchilarga ham dastur sotish imkonini yaratdi.',
    },
    achievements: [
      { en: 'Scaled Microsoft Windows and Office into universal global software standards, making him the world’s youngest self-made billionaire at age 31 (1987).', uz: 'Windows va Office dasturlarini global standartga aylantirib, 31 yoshida (1987) dunyodagi eng yosh milliarderga aylandi.' },
      { en: 'Co-founded the Bill & Melinda Gates Foundation, deploying tens of billions toward global vaccines, malaria, polio eradication, sanitation, and education.', uz: 'Gates Foundation orqali vaksinalar, bezgak va poliomiyelitga qarshi kurash hamda ta’limga o‘nlab milliard dollar yo‘naltirdi.' },
    ],
    keyDecisions: [
      { en: 'Licensed MS-DOS non-exclusively to IBM rather than selling away ownership — establishing the highest-leverage software platform model in modern business.', uz: 'Uskuna ishlab chiqarish yoki dasturni butunlay sotib yuborish o‘rniga dasturiy litsenziya standartiga egalik qilishni tanladi.' },
      { en: 'Transitioned from daily Microsoft CEO leadership (2000) to full-time global philanthropy and climate innovation.', uz: '2000-yillardan keyin asosiy kuchini global sog‘liqni saqlash va iqlim innovatsiyalariga yo‘naltirdi.' },
    ],
    strategies: [
      { en: 'Dedicated reading retreats ("Think Weeks") to step back and spot macro shifts.', uz: 'Katta o‘zgarishlarni ko‘rish uchun muntazam yolg‘iz mutolaa va tahlil haftalari o‘tkazing.' },
    ],
    habits: {
      en: 'Famously schedules two "Think Weeks" per year reading technical papers and books away from daily interruptions, keeping his focus on compound learning over decades.',
      uz: 'Yiliga ikki marta kundalik shovqindan uzoqlashib, kitob va maqolalar tahlil qiladigan "Think Week" o‘tkazishi bilan mashhur.',
    },
    leadershipPrinciples: [
      { en: 'Measure outcomes with honest data and revisit assumptions continually.', uz: 'Natijani halol ma’lumotlar bilan o‘lchang va taxminlarni qayta tekshiring.' },
    ],
    quotes: [
      {
        text: {
          en: 'Most people overestimate what they can do in one year and underestimate what they can do in ten years.',
          uz: 'Ko‘pchilik bir yilda qila oladigan ishini oshirib, o‘n yilda qila oladigan ishini esa past baholaydi.',
        },
        source: 'The Road Ahead (1995), paraphrase of commonly quoted remark',
      },
    ],
    mistakesAndLessons: {
      en: 'Missing smartphones (calling Android one of his biggest mistakes) taught how dangerous complacency around core cash cows can be for market leaders.',
      uz: 'Smartfon bozorini boy berish asosiy daromad manbaiga haddan tashqari ishonib qolish xavfini ko‘rsatdi.',
    },
    philosophy: {
      en: 'Deep learning and compounding expertise unlock leverage for solving global problems.',
      uz: 'Chuqur bilim va uzoq muddatli tizim global muammolarni hal qilish kuchini beradi.',
    },
    practicalAdvice: {
      en: 'Block 3 uninterrupted hours every week strictly for reading, thinking, and reviewing your long-term direction.',
      uz: 'Har hafta atigi 3 soatni faqat o‘qish va uzoq muddatli yo‘nalishingizni tahlil qilishga ajrating.',
    },
    timeline: [
      { year: '1955', event: { en: 'Born in Seattle, Washington', uz: 'Sietlda tug‘ildi' } },
      { year: '1968', event: { en: 'First computer access at Lakeside School; met Paul Allen', uz: 'Lakeside maktabida kompyuter bilan tanishdi' } },
      { year: '1975', event: { en: 'Left Harvard; co-founded Microsoft', uz: 'Garvardni to‘xtatib, Microsoft’ga asos soldi' } },
      { year: '1980', event: { en: 'Non-exclusive DOS deal with IBM', uz: 'IBM bilan MS-DOS litsenziya shartnomasini tuzdi' } },
      { year: '1986–1987', event: { en: 'Microsoft IPO; billionaire at age 31', uz: 'Microsoft IPO; 31 yoshda milliarder bo‘ldi' } },
      { year: '2000', event: { en: 'Launched Gates Foundation', uz: 'Gates Foundation’ni ishga tushirdi' } },
    ],
    recommendedResources: ['Bill Gates — Source Code (2025)', 'Gates Notes reading list'],
  },
  {
    id: 'warren-buffett',
    name: 'Warren Buffett',
    category: 'Investors',
    categoryUz: 'Investorlar',
    era: 'Modern Era',
    dates: '1930 – Present',
    origin: { en: 'Omaha, Nebraska, USA', uz: 'Omaxa, AQSh' },
    initials: 'WB',
    accentHex: '#10B981',
    tagline: {
      en: 'Patient value investor who compounded Berkshire Hathaway across six decades.',
      uz: 'Oltmish yil davomida sabrli qiymat investitsiyasi bilan Berkshire Hathaway’ni yuksaltirgan investor.',
    },
    childhood: {
      en: 'Born August 30, 1930, in Omaha, Nebraska, during the Great Depression. His father Howard Buffett was a stockbroker (and later four-term U.S. Congressman), giving Warren early exposure to balance sheets and thrift, while his mother Leila struggled with severe emotional outbursts at home — pushing Warren toward numbers and books for stability. At age 6 he bought six-packs of Coca-Cola for $0.25 and sold individual bottles for a nickel each, plus door-to-door chewing gum and magazines. At age 11 he purchased his first three shares of Cities Service Preferred stock (watching it drop, rebound, then soar after he sold early — learning patience). In Washington, D.C., he delivered hundreds of Washington Post newspapers daily by bike, placed refurbished pinball machines in local barbershops with a friend, filed his first tax return at age 13 deducting his bicycle ($35), and by age 15 bought 40 acres of Nebraska farmland with $1,200 of savings.',
      uz: '1930-yil 30-avgustda Buyuk Depressiya davrida Omaxada tug‘ilgan. Otasi Xovard Baffett broker (keyinchalik kongressmen) bo‘lgani bois Uorren yoshligidan moliya va kitobga mehr qo‘ygan. 6 yoshida 6 donali Coca-Cola qutisini 25 sentga olib, har birini 5 sentdan sotgan, saqich va jurnal tarqatgan. 11 yoshida ilk bor 3 ta aksiya sotib olib, sabr qilish darsini olgan. O‘spirinligida Vashingtonda kuniga yuzlab gazeta tarqatgan, do‘sti bilan sartaroshxonalarga o‘yin avtomatlari qo‘ygan, 13 yoshida birinchi soliq deklaratsiyasini topshirgan (velosipedini ish xarajati sifatida chegirib!) va 15 yoshida 1200 dollar jamg‘armasiga Nebraska shtatida 40 akr yer sotib olgan.',
    },
    education: {
      en: 'Studied at Wharton School for two years before finishing his undergraduate business degree at the University of Nebraska at age 19. After reading Benjamin Graham’s The Intelligent Investor ("it was like seeing the light"), he applied to Columbia Business School specifically to study under Graham and David Dodd, earning an M.S. in Economics in 1951 (and the only A+ Graham ever awarded in class).',
      uz: 'Ikki yil Wharton maktabida o‘qib, 19 yoshida Nebraska universitetini tamomlagan. Benyamin Gremning "Oqilona investor" kitobini o‘qigach, uning hayoti o‘zgardi va aynan Grem qo‘lida o‘qish uchun Kolumbiya biznes maktabiga kirib, 1951-yilda iqtisodiyot magistri darajasini oldi (Gremning kursida A+ olgan yagona talaba bo‘lgan).',
    },
    difficulties: {
      en: 'Rejected by Harvard Business School in 1950 (a devastating blow at the time that pushed him to Columbia instead). Suffered crippling anxiety about public speaking — even vomiting before speeches — until enrolling in a $100 Dale Carnegie course in Omaha (he still displays that certificate prominently instead of his Columbia diploma). Later bought a controlling stake in Berkshire Hathaway, a dying New England textile mill, out of stubborn pique in 1965 after a $0.125 share-price disagreement — a lesson he calls his "$200 billion mistake."',
      uz: '1950-yilda Garvard biznes maktabi uni rad etgan (bu rad javobi uni Kolumbiyaga — Gremning oldiga olib bordi). Ommaviy nutq oldidan qattiq qo‘rquvga tushib, hatto qayt qiladigan darajada hayajonlangan; oxiri 100 dollarlik Deyl Karnegi kursiga qatnab bu qo‘rquvni yenggan (ofisida universitet diplomi emas, aynan shu sertifikat osig‘liq turadi). 1965-yilda arazlashib, o‘lib borayotgan Berkshire Hathaway to‘qimachilik fabrikasini sotib olgan — keyinchalik buni "200 milliard dollarlik xato" deb atagan.',
    },
    careerBeginnings: {
      en: 'After offering to work for Benjamin Graham for *free* and initially being turned down, Buffett worked briefly at his father’s brokerage before joining Graham’s partnership in New York (1954–1956). Returning home to Omaha at age 25, he launched investment partnerships starting with $105,000 from family and friends, compounding capital quietly away from Wall Street hype before taking control of Berkshire Hathaway in 1965 and transforming it via insurance float (National Indemnity, GEICO) alongside partner Charlie Munger.',
      uz: 'Benyamin Gremga *bepul* ishlashni taklif qilib dastlab rad etilgan; keyinchalik uning Nyu-Yorkdagi sherikligida 2 yil ishlagan. 25 yoshida Omaxaga qaytib, oila va do‘stlaridan yig‘ilgan 105 ming dollar bilan investitsiya sherikligini boshlagan. Uoll-Strit shovqinidan uzoqda sokin tahlil qilib, 1965-yilda Berkshire Hathaway’ni qo‘lga oldi va hamkori Charli Manger bilan sug‘urta kapitali (National Indemnity, GEICO) hamda sifatli bizneslar hisobiga uni gigant xoldingga aylantirdi.',
    },
    achievements: [
      { en: 'Transformed Berkshire Hathaway from a struggling textile mill into one of the most valuable holding companies in history, owning GEICO, BNSF Railway, See’s Candies, and major stakes in Apple and Coca-Cola.', uz: 'Berkshire Hathaway’ni tarixdagi eng qimmatli kompaniyalardan biriga aylantirdi (GEICO, BNSF, See’s Candies, Coca-Cola, Apple).' },
      { en: 'Co-founded the Giving Pledge, committing over 99% of his wealth to philanthropy.', uz: 'Giving Pledge tashabbusiga asos solib, boyligining 99 foizidan ortig‘ini xayriyaga va’da berdi.' },
    ],
    keyDecisions: [
      { en: 'Shifted with Charlie Munger from buying "cigar-butt" cheap declining firms to buying wonderful businesses with durable economic moats at fair prices and holding for decades.', uz: 'Charli Manger ta’sirida arzon ammo kuchsiz kompaniyalardan voz kechib, uzoq muddatli ustunlikka ega sifatli bizneslarni o‘nlab yillar saqlashga o‘tdi.' },
      { en: 'Stayed deliberately in Omaha, Nebraska, avoiding Wall Street herd mentality and short-term noise.', uz: 'Uoll-Strit shovqiniga berilmaslik uchun butun umri Omaxada yashab ishlashni tanladi.' },
    ],
    strategies: [
      { en: 'Protect downside first; stay strictly inside your circle of competence.', uz: 'Avvalo yo‘qotish xavfini kamaytiring va faqat o‘zingiz tushunadigan sohada ishlang.' },
      { en: 'Let compounding work without emotional trading.', uz: 'Hissiyotlarga berilmasdan, murakkab foiz kuchiga vaqt bering.' },
    ],
    habits: {
      en: 'Reads annual reports, filings, newspapers, and books roughly 5–6 hours per day while living simply in the same Omaha house bought in 1958 for $31,500.',
      uz: 'Kuniga 5–6 soat hisobot va kitob o‘qiydi hamda 1958-yilda 31 500 dollarga olgan oddiy uyida yashaydi.',
    },
    leadershipPrinciples: [
      { en: 'Hire for integrity, intelligence, and energy — without integrity the other two hurt you.', uz: 'Halollik, aql va g‘ayratga qarab tanlang; halollik bo‘lmasa qolgan ikkitasi zarar keltiradi.' },
    ],
    quotes: [
      {
        text: {
          en: 'Rule No. 1: Never lose money. Rule No. 2: Never forget Rule No. 1.',
          uz: '1-qoida: Hech qachon pul yo‘qotmang. 2-qoida: 1-qoidani hech qachon unutmang.',
        },
        source: 'Widely documented Berkshire Hathaway interview remark',
      },
    ],
    mistakesAndLessons: {
      en: 'Calling the original textile mill purchase a "$200 billion mistake" taught him to invest in strong economics rather than cheap declining assets.',
      uz: 'Zaif to‘qimachilik biznesini sotib olganini eng katta xato deb atagan — arzon ammo pasayayotgan aktivdan ko‘ra kuchli biznes afzal.',
    },
    philosophy: {
      en: 'Patience, reading, honesty, and rational temperament beat frantic speculation every time.',
      uz: 'Sabr, mutolaa, halollik va sovuqqon aql shoshqaloq spekulyatsiyadan har doim ustun keladi.',
    },
    practicalAdvice: {
      en: 'Invest first in your own earning skills, avoid debt traps, conquer one fear (like public speaking), and read deeply every single day.',
      uz: 'Avvalo o‘z ko‘nikmalaringizga sarmoya kiriting, qarz tuzog‘idan saqlaning va har kuni chuqur o‘qing.',
    },
    timeline: [
      { year: '1930', event: { en: 'Born in Omaha, Nebraska', uz: 'Omaxada tug‘ildi' } },
      { year: '1941', event: { en: 'Bought first 3 stock shares at age 11', uz: '11 yoshida ilk 3 ta aksiyasini sotib oldi' } },
      { year: '1951', event: { en: 'Graduated under Ben Graham at Columbia', uz: 'Kolumbiya biznes maktabini tamomladi' } },
      { year: '1956', event: { en: 'Started Omaha investment partnerships', uz: 'Omaxada investitsiya sherikligini boshladi' } },
      { year: '1965', event: { en: 'Took control of Berkshire Hathaway', uz: 'Berkshire Hathaway nazoratini oldi' } },
      { year: '2010', event: { en: 'Co-launched the Giving Pledge', uz: 'Giving Pledge tashabbusini boshladi' } },
    ],
    recommendedResources: ['Berkshire Hathaway Shareholder Letters', 'Alice Schroeder — The Snowball', 'Benjamin Graham — The Intelligent Investor'],
  },
  {
    id: 'jeff-bezos',
    name: 'Jeff Bezos',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Modern Era',
    dates: '1964 – Present',
    origin: { en: 'Albuquerque, New Mexico, USA', uz: 'Albukerke, AQSh' },
    initials: 'JB',
    accentHex: '#F59E0B',
    tagline: {
      en: 'Founder of Amazon who institutionalized customer obsession and long-term experimentation.',
      uz: 'Mijozga sadoqat va uzoq muddatli tajriba madaniyatini yaratgan Amazon asoschisi.',
    },
    childhood: {
      en: 'Born Jeffrey Preston Jorgensen on January 12, 1964, in Albuquerque, New Mexico, to a teenage mother Jacklyn Gise. When Jeff was four, she married Miguel "Mike" Bezos, a Cuban immigrant who arrived in the U.S. alone at age 16 without speaking English and worked as an Exxon engineer; Mike legally adopted Jeff and deeply modeled hard work and resilience. As a toddler Jeff used a screwdriver to dismantle his crib into a real bed. Every summer from age 4 to 16 he spent months on his maternal grandfather Lawrence Gise’s remote Cotulla, Texas cattle ranch — repairing broken windmills, castrating bulls, laying pipe, and fixing a bulldozer from scratch, learning fierce self-reliance. In high school he worked at McDonald’s and built the "Dream Institute," a summer science camp for younger kids.',
      uz: '1964-yil 12-yanvarda Albukerkeda tug‘ilgan. To‘rt yoshidaligida onasi 16 yoshida Kubadan yolg‘iz ko‘chib kelgan va muhandis bo‘lib yetishgan Migel Bezosga turmushga chiqqan; Migel Jeffni o‘z farzandidek asrab olib, mehnatsevarlik va matonat namunasi bo‘lgan. Chaqaloqligidayoq karavotini buragich (otvyortka) bilan bo‘laklarga ajratib tashlagan. 4 yoshidan 16 yoshigacha har yozni bobosining Texasdagi olis fermasida o‘tkazib, shamol tegirmonlari, quvurlar va buldozerni o‘zi tuzatishni o‘rgangan. Maktab davrida McDonald’s’da ishlagan va yosh bolalar uchun "Dream Institute" ilmiy yozgi lagerini tashkil etgan.',
    },
    education: {
      en: 'High school valedictorian in Miami who initially dreamed of theoretical physics. Graduated summa cum laude (4.2 GPA) in Electrical Engineering and Computer Science from Princeton University in 1986 after realizing top classmates solved abstract physics problems effortlessly while software engineering unlocked practical creation.',
      uz: 'Mayamidagi maktabni eng yuqori natija bilan bitirgan. 1986-yilda Prinston universitetining elektrotexnika va informatika yo‘nalishini a’lo baholar (summa cum laude) bilan tamomlagan — avval nazariy fizik bo‘lishni orzu qilgan, biroq dasturlash orqali amaliy tizimlar yaratish uning haqiqiy kuchi ekanini anglagan.',
    },
    difficulties: {
      en: 'Early Amazon operated on shoestring budgets: Bezos literally built packing desks from $18 wooden doors at Home Depot and knelt on concrete floors boxing books until someone suggested buying kneepads (he replied, "Let’s buy packing tables instead"). During the 2000–2001 dot-com crash, Amazon’s stock plummeted over 90% (from ~$106 to ~$6) while magazines nicknamed it "Amazon.bomb" and warned of imminent bankruptcy. Bezos calmly wrote in his 2000 shareholder letter that the stock price was down while customers, revenue, and fulfillment efficiency were all surging.',
      uz: 'Ilk Amazon davrida tejamkorlik uchun Home Depot’dan arzon eshiklar sotib olib stol yasagan, kitoblarni beton polga tiz cho‘kib qadoqlagan. 2000–2001-yilgi dot-com inqirozida Amazon aksiyalari 90 foizdan ortiq qulab tushgan, matbuot uni "Amazon.bomb" deb mazax qilgan va tez orada bankrot bo‘lishini bashorat qilgan. Shunda ham Bezos vahimaga tushmasdan mijozlar soni va infratuzilma o‘sayotganiga diqqat qaratib, kompaniyani omon saqlab qoldi.',
    },
    careerBeginnings: {
      en: 'Worked on Wall Street at Fitel, Bankers Trust, and then quantitative hedge fund D.E. Shaw, becoming its youngest Senior Vice President by age 30. In 1994, spotting a startling statistic that web usage was growing ~2,300% per year, he used his "Regret Minimization Framework" (imagining himself at age 80 asking whether he would regret trying and failing or never trying at all) to resign, borrow ~$245,000 from his parents (warning them there was a 70% chance of losing it all), and drive across America to Seattle while his wife MacKenzie drove and Jeff drafted Amazon’s business plan.',
      uz: 'Uoll-Stritda Fitel, Bankers Trust va D.E. Shaw hedj-fondida ishlab, 30 yoshida eng yosh vitse-prezidentga aylangan. 1994-yilda internet foydalanishi yiliga 2300% o‘sayotganini ko‘rgach, "80 yoshimda urinib ko‘rmaganimdan afsuslanaman" degan tamoyil bilan yuqori maoshli ishini tashlagan. Ota-onasidan qariyb 245 ming dollar qarz olib (70% yo‘qotish xavfi borligini ochiq ogohlantirgan holda), rafiqasi bilan mashinada Sietlga yo‘l olgan va yo‘lda Amazon biznes rejasini yozgan.',
    },
    achievements: [
      { en: 'Built Amazon from a garage online bookstore into a global e-commerce, Prime logistics, and cloud computing backbone (AWS powers much of the modern internet).', uz: 'Amazon’ni garajdagi kitob do‘konidan global savdo, Prime logistikasi va bulut texnologiyalari (AWS) yetakchisiga aylantirdi.' },
      { en: 'Founded aerospace company Blue Origin and acquired The Washington Post.', uz: 'Blue Origin kosmik kompaniyasiga asos soldi va The Washington Post nashrini sotib oldi.' },
    ],
    keyDecisions: [
      { en: 'Reinvested nearly all cash flow into fulfillment centers, Prime fast shipping, and AWS instead of short-term Wall Street profit expectations.', uz: 'Qisqa muddatli foyda o‘rniga omborlar, Prime yetkazish tizimi va AWS bulut infratuzilmasiga sarmoya qildi.' },
      { en: 'Decided to open AWS externally in 2006 — turning internal server infrastructure into Amazon’s largest profit engine.', uz: '2006-yilda ichki server infratuzilmasini AWS sifatida tashqi bozorga ochib, eng katta foyda manbaiga aylantirdi.' },
    ],
    strategies: [
      { en: 'Distinguish irreversible ("one-way door") decisions from reversible ("two-way door") experiments so teams move fast.', uz: 'Qaytib bo‘lmaydigan qarorlarni tez sinab ko‘rish mumkin bo‘lgan qarorlardan ajrating.' },
      { en: 'Work backwards from the customer: write the imaginary press release before writing a single line of code.', uz: 'Mijozdan boshlab orqaga qarab rejalashtiring: mahsulot yasashdan oldin uning mijozga qanday foyda berishini yozib chiqing.' },
    ],
    habits: {
      en: 'Prefers slow mornings without alarms, eats breakfast with family, schedules his toughest high-judgment decisions around 10 a.m. while his mind is sharpest, and insists on silent reading of 6-page narrative memos before meetings.',
      uz: 'Ertalab xotirjam boshlashni, eng muhim strategik qarorlarni soat 10:00 atrofida qabul qilishni va majlislarda slayd o‘rniga 6 sahifalik yozma tahlilni jim o‘qishni odat qilgan.',
    },
    leadershipPrinciples: [
      { en: 'Customer obsession over competitor obsession; disagree and commit once a decision is made.', uz: 'Raqobatchidan emas, mijozdan boshlang; qaror qabul qilingach unga to‘liq sodiq qoling.' },
    ],
    quotes: [
      {
        text: {
          en: 'Be stubborn on vision, but flexible on details.',
          uz: 'Maqsadda qat’iy bo‘ling, ammo tafsilotlarda moslashuvchan bo‘ling.',
        },
        source: 'Amazon Shareholder Letters / public interviews',
      },
    ],
    mistakesAndLessons: {
      en: 'The Fire Phone flop cost hundreds of millions — yet Bezos framed disciplined failures as the tuition for innovations like Kindle and AWS.',
      uz: 'Fire Phone muvaffaqiyatsizligi katta zarar keltirdi, ammo to‘g‘ri boshqarilgan xatolar Kindle va AWS kabi yutuqlarga sabab bo‘ldi.',
    },
    philosophy: {
      en: 'Focus on what will NOT change over the next 10 years: lower prices, faster delivery, wider selection.',
      uz: 'Keyingi 10 yilda o‘zgarmaydigan narsalarga e’tibor qarating: arzonroq narx, tezroq yetkazish va sifatli tanlov.',
    },
    practicalAdvice: {
      en: 'Write down your next big idea as a clear 1-page narrative memo before building slides or spending money.',
      uz: 'Yangi g‘oyangiz uchun pul sarflashdan oldin uni 1 sahifalik aniq mantiqiy matn shaklida yozib chiqing.',
    },
    timeline: [
      { year: '1964', event: { en: 'Born in Albuquerque, New Mexico', uz: 'Albukerkeda tug‘ildi' } },
      { year: '1986', event: { en: 'Graduated from Princeton University', uz: 'Prinston universitetini bitirdi' } },
      { year: '1994', event: { en: 'Left D.E. Shaw; founded Amazon in Seattle garage', uz: 'Ishini tashlab, Sietl garajida Amazon’ga asos soldi' } },
      { year: '1997', event: { en: 'Amazon IPO ("Day 1" shareholder letter)', uz: 'Amazon IPO ("1-kun" maktubi)' } },
      { year: '2000–2001', event: { en: 'Survived 90%+ dot-com stock crash', uz: '90% dan ortiq aksiya qulashidan omon chiqdi' } },
      { year: '2006', event: { en: 'Launched Amazon Web Services (AWS)', uz: 'AWS bulut xizmatini ishga tushirdi' } },
      { year: '2021', event: { en: 'Stepped down as CEO to focus on Blue Origin & strategy', uz: 'Blue Origin va strategiyaga o‘tish uchun bosh direktorlikni topshirdi' } },
    ],
    recommendedResources: ['Jeff Bezos — Invent and Wander', 'Brad Stone — The Everything Store'],
  },
  {
    id: 'nikola-tesla',
    name: 'Nikola Tesla',
    category: 'Scientists & Inventors',
    categoryUz: 'Olimlar va ixtirochilar',
    era: 'Industrial / Electric Age',
    dates: '1856 – 1943',
    origin: { en: 'Smiljan (modern Croatia) / USA', uz: 'Smilyan (Xorvatiya) / AQSh' },
    initials: 'NT',
    accentHex: '#818CF8',
    tagline: {
      en: 'Visionary electrical engineer who unlocked modern alternating current (AC) power.',
      uz: 'Zamonaviy o‘zgaruvchan tok (AC) elektr tizimiga asos solgan daho ixtirochi.',
    },
    childhood: {
      en: 'Raised in a bright household; his mother built clever household tools from memory, sparking his vivid visual imagination.',
      uz: 'Aqlli oilada o‘sgan; onasining ixtirochiligi uning kuchli tasavvurini uyg‘otgan.',
    },
    education: {
      en: 'Studied engineering at Graz Polytechnic and Prague, mastering physics, languages, and mental simulation of machines.',
      uz: 'Grats va Pragada muhandislikni o‘rganib, mexanizmlarni ongida to‘liq tasavvur qilish mahoratini egallagan.',
    },
    difficulties: {
      en: 'Clashed with Thomas Edison over DC vs. AC; saw his New York laboratory burn down in 1895 and lost financial backing for Wardenclyffe Tower, dying largely broke.',
      uz: '1895-yilda laboratoriyasi yonib ketdi, ko‘plab loyihalari moliyasiz qoldi va umrining oxirini moddiy qiyinchilikda o‘tkazdi.',
    },
    careerBeginnings: {
      en: 'Immigrated to New York in 1884 with little cash, briefly worked for Edison, then partnered with George Westinghouse to champion AC power.',
      uz: '1884-yilda Nyu-Yorkka kelib, qisqa muddat Edisonda ishlagach, Vestingxaus bilan AC tizimini yoyishga kirishdi.',
    },
    achievements: [
      { en: 'Developed the polyphase alternating-current induction motor and power distribution system.', uz: 'O‘zgaruvchan tok motori va elektr uzatish tizimini yaratdi.' },
      { en: 'Pioneered radio engineering, wireless control, and the Tesla coil.', uz: 'Radio texnologiyasi va Tesla g‘altagini kashf etdi.' },
    ],
    keyDecisions: [
      { en: 'Sold/released key patent royalties to keep Westinghouse alive during the AC battle.', uz: 'AC tizimini saqlab qolish uchun ayrim muhim royalti huquqlaridan voz kechdi.' },
    ],
    strategies: [
      { en: 'Test and refine designs mentally before building expensive prototypes.', uz: 'Qimmat prototip yasashdan oldin yechimni ong va qog‘ozda puxta sinang.' },
    ],
    habits: {
      en: 'Maintained intense solitary focus, long daily walks to trigger breakthroughs, and strict routines.',
      uz: 'Yolg‘iz chuqur diqqat va yangi g‘oyalar uchun uzoq piyoda sayr qilish odatiga ega bo‘lgan.',
    },
    leadershipPrinciples: [
      { en: 'Long-term usefulness matters more than short-term applause.', uz: 'Qisqa muddatli olqishdan ko‘ra uzoq muddatli foyda muhimroq.' },
    ],
    quotes: [
      {
        text: {
          en: 'The present is theirs; the future, for which I really worked, is mine.',
          uz: 'Bugungi kun ularniki; men esa haqiqatan mehnat qilgan kelajak meniki.',
        },
        source: 'Widely cited remark attributed to Tesla reflecting on patent disputes',
      },
    ],
    mistakesAndLessons: {
      en: 'Brilliance without business/contract discipline left him exploited. Inventors must understand cash flow, contracts, and commercialization.',
      uz: 'Biznes va shartnoma intizomisiz daho ham moliyaviy yutqazishi mumkin. Ixtirochi pul oqimi va huquqiy savodxonlikni ham bilishi shart.',
    },
    philosophy: {
      en: 'Scientific invention should liberate human labor and elevate civilization.',
      uz: 'Ilmiy ixtirolar inson mehnatini yengillashtirishi va sivilizatsiyani yuksaltirishi kerak.',
    },
    practicalAdvice: {
      en: 'Pair big creative ambition with solid legal agreements, realistic budgets, and phased execution.',
      uz: 'Katta ijodiy g‘oyalarni aniq shartnomalar, real byudjet va bosqichma-bosqich ijro bilan himoya qiling.',
    },
    timeline: [
      { year: '1856', event: { en: 'Born in Smiljan', uz: 'Smilyanda tug‘ildi' } },
      { year: '1884', event: { en: 'Moved to New York', uz: 'Nyu-Yorkka ko‘chdi' } },
      { year: '1893', event: { en: 'Powered Chicago World’s Fair with AC', uz: 'Chikago ko‘rgazmasini AC tok bilan yoritdi' } },
      { year: '1943', event: { en: 'Died in New York City', uz: 'Nyu-Yorkda vafot etdi' } },
    ],
    recommendedResources: ['Nikola Tesla — My Inventions', 'W. Bernard Carlson — Tesla: Inventor of the Electrical Age'],
  },
  {
    id: 'albert-einstein',
    name: 'Albert Einstein',
    category: 'Scientists & Inventors',
    categoryUz: 'Olimlar va ixtirochilar',
    era: 'Modern Physics Era',
    dates: '1879 – 1955',
    origin: { en: 'Ulm, Germany (lived in Switzerland & USA)', uz: 'Ulm, Germaniya (Shveytsariya va AQSh)' },
    initials: 'AE',
    accentHex: '#FBBF24',
    tagline: {
      en: 'Theoretical physicist who transformed our understanding of space, time, and energy.',
      uz: 'Fazo, vaqt va energiya haqidagi tasavvurimizni o‘zgartirgan nazariy fizik.',
    },
    childhood: {
      en: 'Fascinated as a boy by a pocket compass showing invisible forces; resented rigid rote schooling in Germany.',
      uz: 'Bolaligida kompasning ko‘rinmas kuchi uni hayratga solgan; yodlashga asoslangan qattiqqo‘l maktab tizimini yoqtirmagan.',
    },
    education: {
      en: 'Graduated from Zurich Polytechnic (ETH) in 1900; struggled to obtain any university teaching job for two years.',
      uz: 'Syurix politexnika institutini 1900-yilda bitirgan, ammo ikki yil universitetdan ish topa olmagan.',
    },
    difficulties: {
      en: 'Worked as a third-class patent clerk in Bern while developing revolutionary physics in his spare hours; later forced into exile from Nazi Germany in 1933.',
      uz: 'Berndagi patent idorasida oddiy xizmatchi bo‘lib ishlab yurib, bo‘sh vaqtida buyuk nazariyalarini yaratgan; 1933-yilda Germaniyadan hijrat qilishga majbur bo‘lgan.',
    },
    careerBeginnings: {
      en: 'Published four groundbreaking papers in his 1905 "Annus Mirabilis" — including special relativity and the photoelectric effect.',
      uz: '1905-yilda maxsus nisbiylik va fotoelektrik effektga oid to‘rtta inqilobiy ilmiy maqolasini chop etgan.',
    },
    achievements: [
      { en: 'Formulated Special & General Relativity (E = mc²).', uz: 'Maxsus va Umumiy nisbiylik nazariyasini yaratdi.' },
      { en: 'Awarded the 1921 Nobel Prize in Physics.', uz: '1921-yilda Fizika bo‘yicha Nobel mukofotini oldi.' },
    ],
    keyDecisions: [
      { en: 'Used vivid thought experiments (riding alongside a light beam) to uncover hidden contradictions.', uz: 'Yashirin ziddiyatlarni topish uchun dadil fikriy tajribalardan foydalandi.' },
    ],
    strategies: [
      { en: 'Spend more time defining the right question than rushing to formulas.', uz: 'Shoshilib yechim izlashdan ko‘ra to‘g‘ri savolni topishga ko‘proq vaqt ajrating.' },
    ],
    habits: {
      en: 'Took long contemplative walks, played violin to relax his analytical mind, and protected quiet mornings.',
      uz: 'Uzoq piyoda sayr qilgan, skripka chalib aqlini dam oldirgan va sokin tonglarni qadrlagan.',
    },
    leadershipPrinciples: [
      { en: 'Respect evidence over authority, including your own past theories.', uz: 'Har qanday obro‘dan, hatto o‘z eski nazariyangizdan ham dalilni ustun qo‘ying.' },
    ],
    quotes: [
      {
        text: {
          en: 'Imagination is more important than knowledge.',
          uz: 'Tasavvur bilimdan muhimroqdir.',
        },
        source: 'Saturday Evening Post interview, October 26, 1929',
      },
    ],
    mistakesAndLessons: {
      en: 'Initially resisted probabilistic quantum mechanics for decades — showing how even giants can cling to comfortable intuition.',
      uz: 'Kvant mexanikasining ehtimollik tabiatini uzoq vaqt qabul qilishga qiynalgan — hatto daholar ham eski qoliplarga bog‘lanib qolishi mumkin.',
    },
    philosophy: {
      en: 'Deep curiosity, simplicity of thought, and moral responsibility toward humanity.',
      uz: 'Chuqur qiziquvchanlik, fikr soddaligi va insoniyat oldidagi axloqiy mas’uliyat.',
    },
    practicalAdvice: {
      en: 'Even if your current job feels ordinary (like Bern’s patent office), protect 90 focused daily minutes for your deepest craft.',
      uz: 'Hozirgi ishingiz oddiy tuyulsa ham, har kuni 90 daqiqani eng katta maqsadingizga ajrating.',
    },
    timeline: [
      { year: '1879', event: { en: 'Born in Ulm', uz: 'Ulmda tug‘ildi' } },
      { year: '1905', event: { en: 'Published four Annus Mirabilis papers', uz: 'To‘rtta buyuk maqolasini e’lon qildi' } },
      { year: '1915', event: { en: 'Completed General Relativity', uz: 'Umumiy nisbiylik nazariyasini yakunladi' } },
      { year: '1921', event: { en: 'Won Nobel Prize in Physics', uz: 'Nobel mukofotiga sazovor bo‘ldi' } },
    ],
    recommendedResources: ['Walter Isaacson — Einstein: His Life and Universe', 'Albert Einstein — Relativity: The Special and General Theory'],
  },
];
