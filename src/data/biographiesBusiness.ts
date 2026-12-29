import { BiographyPerson } from '../types';

export const BIOGRAPHIES_BUSINESS: BiographyPerson[] = [
  {
    id: 'john-d-rockefeller',
    name: 'John D. Rockefeller',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Industrial Era',
    dates: '1839 – 1937',
    origin: { en: 'Richford, New York, USA', uz: 'Richford, Nyu-York, AQSh' },
    initials: 'JR',
    accentHex: '#D4AF37',
    tagline: {
      en: 'Oil industrialist who built Standard Oil through obsessive cost control, efficiency, and long-term scale.',
      uz: 'Tejamkorlik, samaradorlik va uzoq muddatli tizim orqali Standard Oil imperiyasini qurgan neft qiroli.',
    },
    childhood: {
      en: 'Born in rural New York as the second of six children. His father William was an itinerant, unreliable peddler who left the family for long stretches, forcing young John to learn responsibility early. His devout mother Eliza taught him strict thrift, bookkeeping, and charity. By age 12 he kept a famous little ledger ("Ledger A") recording every single penny earned, spent, and donated — once raising turkeys and lending small sums at interest to neighbors.',
      uz: 'Nyu-Yorkning qishloq hududida olti farzandning ikkinchisi bo‘lib tug‘ilgan. Otasi beqaror savdogar bo‘lib, oilani tez-tez tashlab ketar, shu sababli kichik Jon erta yoshdan mas’uliyatni zimmasiga olgan. Onasi Eliza unga qat’iy tejamkorlik, halollik va hisob-kitobni o‘rgatgan. 12 yoshidayoq u mashhur "Ledger A" daftarini tutib, topgan, sarflagan va xayriyaga bergan har bir sentini yozib borgan — kurka boqib sotgan va mahalladagi qo‘shnilarga foizga kichik qarz berish orqali ilk kapitalini yiqqan.',
    },
    education: {
      en: 'Completed high school in Cleveland and a short 10-week bookkeeping course at Folsom Mercantile College, which gave him the accounting discipline he used to out-analyze rivals for the next 70 years.',
      uz: 'Klivlendda maktabni tugatib, Folsom tijorat kollejida 10 haftalik buxgalteriya kursida o‘qigan. Aynan shu hisob-kitob intizomi unga keyingi 70 yil davomida raqobatchilardan ustun kelish imkonini bergan.',
    },
    difficulties: {
      en: 'Started work at age 16 during a brutal search for his first job — walking Cleveland streets for six straight weeks in the summer heat getting rejected daily until Hewitt & Tuttle hired him as an assistant bookkeeper at $0.50/day. Later faced explosive oil price crashes, public hatred during the muckraking era, and the 1911 U.S. Supreme Court order breaking up Standard Oil into 34 separate companies.',
      uz: '16 yoshida ilk ishini topish uchun Klivlend ko‘chalarida 6 hafta davomida jazirama issiqda yurib, har kuni rad javobini olgan, nihoyat kuniga 50 sent maoshga yordamchi buxgalter bo‘lib ishga kirgan. Keyinchalik neft narxining keskin qulashi, jamoatchilik tanqidi va 1911-yilda AQSh Oliy sudining Standard Oil’ni 34 ta alohida kompaniyaga bo‘lib yuborish qaroriga duch kelgan.',
    },
    careerBeginnings: {
      en: 'Saved carefully and partnered with Maurice Clark in 1859 to launch a produce commission firm during the Civil War. In 1863, spotting opportunity in Cleveland’s emerging oil refineries, he invested in refining rather than risky drilling — eventually buying out his partner in 1865 and founding Standard Oil in 1870.',
      uz: 'Jamg‘armasini yig‘ib, 1859-yilda qishloq xo‘jaligi savdo sherikligini ochgan. 1863-yilda neft qazishning xavfli o‘yinidan ko‘ra neftni qayta ishlash (refining) aniqroq foyda berishini sezib, Klivlendda zavodga sarmoya kiritgan va 1870-yilda Standard Oil’ga asos solgan.',
    },
    achievements: [
      { en: 'Built Standard Oil, at its peak refining roughly 90% of U.S. oil and cutting kerosene prices dramatically for ordinary households.', uz: 'Standard Oil’ni AQSh neftining qariyb 90 foizini qayta ishlovchi gigantga aylantirdi va oddiy aholi uchun kerosin narxini keskin arzonlashtirdi.' },
      { en: 'Pioneered modern corporate trust structure, vertical integration (owning barrels, pipelines, tankers), and massive scientific philanthropy (University of Chicago, Rockefeller Foundation).', uz: 'Vertikal integratsiya va zamonaviy korporativ tizimni yaratdi; Chikago universiteti va Rokfeller jamg‘armasini moliyalashtirdi.' },
    ],
    keyDecisions: [
      { en: 'Controlled refining and distribution instead of gambling on wildcat drilling.', uz: 'Tavakkalchi neft qazish o‘rniga qayta ishlash va yetkazib berish tizimini nazorat qildi.' },
      { en: 'Reused every drop of waste (paraffin, petroleum jelly, lubricants) and manufactured his own barrels to save pennies per gallon.', uz: 'Chiqindilarni ham daromadga aylantirdi va xarajatni tejash uchun bochkalarni o‘zi ishlab chiqardi.' },
    ],
    strategies: [
      { en: 'Track unit costs down to the fraction of a cent — efficiency compounds during crises.', uz: 'Har bir mahsulot tannarxini eng kichik detaligacha hisoblang — inqirozda aynan samaradorlik qutqaradi.' },
      { en: 'Stay calm when rivals panic: Rockefeller bought struggling refineries during the Panic of 1873.', uz: 'Raqobatchilar vahimaga tushganda xotirjam qoling: 1873-yil inqirozida u qiyinchilikka uchragan zavodlarni sotib olgan.' },
    ],
    habits: {
      en: 'Kept lifelong accounting ledgers, took daily midday naps during busy years, never raised his voice in heated meetings, and practiced strict daily exercise (golf in later decades) living to age 97.',
      uz: 'Umr bo‘yi hisob-kitob daftarlarini yuritgan, eng tig‘iz yillarda ham tushlik payti qisqa dam olgan, majlislarda hech qachon ovozini ko‘tarmagan va 97 yoshgacha yashagan.',
    },
    leadershipPrinciples: [
      { en: 'Calm judgment beats loud aggression in every negotiation.', uz: 'Har qanday muzokarada sovuqqon aql baqiroq tajovuzdan ustun keladi.' },
    ],
    quotes: [
      {
        text: {
          en: 'I always tried to turn every disaster into an opportunity.',
          uz: 'Men har bir fojiani imkoniyatga aylantirishga harakat qilganman.',
        },
        source: 'Random Reminiscences of Men and Events (1909)',
      },
    ],
    mistakesAndLessons: {
      en: 'Aggressive monopolistic tactics and secrecy fueled intense public backlash and forced the antitrust breakup. Market dominance without transparency invites regulatory destruction.',
      uz: 'Haddan tashqari keskin monopol usullar va maxfiylik jamiyat g‘azabini keltirib chiqardi va kompaniyaning bo‘linishiga sabab bo‘ldi.',
    },
    philosophy: {
      en: 'Discipline, stewardship of capital, calm nerves, and turning waste into value.',
      uz: 'Intizom, kapitalni oqilona boshqarish, sovuqqonlik va chiqindini qiymatga aylantirish.',
    },
    practicalAdvice: {
      en: 'Start your own "Ledger A" today: track every single som/dollar coming in and going out for 30 days before chasing bigger revenue.',
      uz: 'Bugundan o‘z "Ledger A" daftaringizni boshlang: katta daromad quvishdan oldin 30 kun davomida har bir kirim va chiqimingizni yozib boring.',
    },
    timeline: [
      { year: '1839', event: { en: 'Born in Richford, New York', uz: 'Richford shahrida tug‘ildi' } },
      { year: '1855', event: { en: 'First bookkeeping job at Hewitt & Tuttle', uz: 'Ilk buxgalterlik ishini boshladi' } },
      { year: '1870', event: { en: 'Founded Standard Oil Company', uz: 'Standard Oil kompaniyasiga asos soldi' } },
      { year: '1911', event: { en: 'Supreme Court dissolved Standard Oil into 34 firms', uz: 'Standard Oil 34 kompaniyaga bo‘lindi' } },
      { year: '1937', event: { en: 'Passed away at age 97', uz: '97 yoshida vafot etdi' } },
    ],
    recommendedResources: ['Ron Chernow — Titan: The Life of John D. Rockefeller', 'John D. Rockefeller — Random Reminiscences of Men and Events'],
  },
  {
    id: 'henry-ford',
    name: 'Henry Ford',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Industrial Era',
    dates: '1863 – 1947',
    origin: { en: 'Dearborn, Michigan, USA', uz: 'Dirborn, Michigan, AQSh' },
    initials: 'HF',
    accentHex: '#60A5FA',
    tagline: {
      en: 'Industrial pioneer who put the world on wheels via the moving assembly line and affordable Model T.',
      uz: 'Konveyer tizimi va arzon Model T orqali avtomobilni hamma uchun ochgan sanoat kashshofi.',
    },
    childhood: {
      en: 'Born on a Michigan family farm and hated monotonous hand farm labor. At age 12 his father gifted him a pocket watch — Henry quickly disassembled and reassembled it repeatedly, soon repairing neighbors’ watches for free and building a homemade workshop in the barn where he studied steam engines.',
      uz: 'Michigan fermasida tug‘ilgan va og‘ir qo‘l mehnatidan zerikkan. 12 yoshida otasi cho‘ntak soati sovg‘a qilgach, uni qayta-qayta qismlarga ajratib yig‘ishni o‘rgangan. Tez orada qo‘shnilarning soatlarini bepul tuzatadigan bo‘ldi va omborxonada o‘z ustaxonasini qurib, bug‘ dvigatellarini o‘rgandi.',
    },
    education: {
      en: 'Attended a one-room country schoolhouse and Goldsmith Business College briefly in Detroit; learned engineering hands-on as an apprentice machinist and chief engineer at Edison Illuminating Company.',
      uz: 'Qishloq maktabida o‘qib, Detroytdagi kollejda qisqa ta’lim olgan; haqiqiy muhandislikni mashinasozlik ustaxonasida va Edison Illuminating kompaniyasida bosh muhandis sifatida o‘rgangan.',
    },
    difficulties: {
      en: 'Failed twice completely before succeeding! His first startup (Detroit Automobile Company, 1899) collapsed into bankruptcy in 1901. His second venture (Henry Ford Company) ended with investors pushing him out in 1902 before he finally launched Ford Motor Company in 1903 at age 40.',
      uz: 'Muvaffaqiyatga erishishdan oldin ikki marta to‘liq yutqazgan! 1899-yildagi birinchi kompaniyasi bankrot bo‘ldi, 1902-yilda esa ikkinchi kompaniyasidan investorlar uni chetlatishdi. Nihoyat 40 yoshida, 1903-yilda Ford Motor Company’ga asos soldi.',
    },
    careerBeginnings: {
      en: 'Built his first horseless Quadricycle in a backyard brick shed in 1896 (even having to smash the shed wall to get it out!). Used racing car publicity to attract investor Alexander Malcomson and launch Ford Motor Company.',
      uz: '1896-yilda hovlidagi g‘ishtin omborxonada ilk avtomobilini (Quadricycle) yig‘gan — mashina eshikdan sig‘magani uchun devorni buzishga to‘g‘ri kelgan! Keyin poyga mashinasi mashhurligi orqali investorlarni jalb qilgan.',
    },
    achievements: [
      { en: 'Launched the Model T (1908) and perfected the moving assembly line (1913), slashing assembly time from 12+ hours to ~93 minutes.', uz: 'Model T (1908) va harakatlanuvchi konveyer tizimini (1913) joriy etib, mashina yig‘ish vaqtini 12 soatdan 93 daqiqaga tushirdi.' },
      { en: 'Doubled worker pay to $5/day in 1914 while cutting the workday to 8 hours, creating customers out of his own employees.', uz: '1914-yilda ishchilar maoshini kuniga $5 gacha ikki baravar oshirdi va ish kunini 8 soatga tushirdi.' },
    ],
    keyDecisions: [
      { en: 'Refused to sell cars only to the wealthy — lowered prices relentlessly every year as scale efficiency improved.', uz: 'Mashinani faqat boylar uchun emas, oddiy oilalar uchun ishlab chiqarishni tanlab, narxni yildan-yilga tushirib bordi.' },
    ],
    strategies: [
      { en: 'Standardize workflows to cut waste, time, and cost simultaneously.', uz: 'Vaqt, chiqindi va tannarxni bir vaqtning o‘zida qisqartirish uchun jarayonlarni standartlashtiring.' },
      { en: 'Pay capable people well so turnover drops and quality rises.', uz: 'Kuchli xodimlarga yaxshi haq to‘lang — bu kadrlar qo‘nimsizligini kamaytiradi va sifatni oshiradi.' },
    ],
    habits: {
      en: 'Obsessive tinkerer who walked factory floors constantly looking for unnecessary steps and wasted motion.',
      uz: 'Zavod bo‘ylab tinimsiz yurib, har bir ortiqcha harakat va vaqt yo‘qotishini qidirib bartaraf etgan.',
    },
    leadershipPrinciples: [
      { en: 'Serve the broadest possible public with dependable, affordable quality.', uz: 'Ishonchli va hamyonbop sifat bilan imkon qadar keng ommaning ehtiyojini qondiring.' },
    ],
    quotes: [
      {
        text: {
          en: 'Failure is simply the opportunity to begin again, this time more intelligently.',
          uz: 'Muvaffaqiyatsizlik — shunchaki yana, bu safar aqlliroq boshlash imkoniyatidir.',
        },
        source: 'My Life and Work (1922, paraphrase of Chapter 1 themes)',
      },
    ],
    mistakesAndLessons: {
      en: 'Stubbornly refusing to update the Model T for 19 years allowed General Motors to overtake Ford with modern colors and comfort; his later antisemitic publications severely stained his legacy.',
      uz: 'Model T’ni 19 yil davomida yangilashdan bosh tortishi GM’ga oldinga o‘tib ketish imkonini berdi; shaxsiy noto‘g‘ri qarashlari esa obro‘siga jiddiy dog‘ tushirdi.',
    },
    philosophy: {
      en: 'Progress comes from simplifying work and making useful technology accessible to everyone.',
      uz: 'Taraqqiyot — mehnatni soddalashtirish va foydali texnologiyani hamma uchun ochiq qilishdan keladi.',
    },
    practicalAdvice: {
      en: 'If your first two ideas fail, do not quit — Ford did not launch Ford Motor Company until age 40.',
      uz: 'Birinchi ikkita g‘oyangiz o‘xshamasa taslim bo‘lmang — Ford o‘z muvaffaqiyatli kompaniyasini 40 yoshida boshlagan.',
    },
    timeline: [
      { year: '1863', event: { en: 'Born in Dearborn, Michigan', uz: 'Michiganda tug‘ildi' } },
      { year: '1896', event: { en: 'Built his first Quadricycle', uz: 'Ilk avtomobilini yig‘di' } },
      { year: '1903', event: { en: 'Founded Ford Motor Company at age 40', uz: '40 yoshida Ford Motor Company’ni tuzdi' } },
      { year: '1913', event: { en: 'Introduced moving assembly line', uz: 'Konveyer tizimini joriy etdi' } },
    ],
    recommendedResources: ['Henry Ford — My Life and Work', 'Douglas Brinkley — Wheels for the World'],
  },
  {
    id: 'andrew-carnegie',
    name: 'Andrew Carnegie',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Industrial Era',
    dates: '1835 – 1919',
    origin: { en: 'Dunfermline, Scotland / Pittsburgh, USA', uz: 'Shotlandiya / Pitsburg, AQSh' },
    initials: 'AC',
    accentHex: '#94A3B8',
    tagline: {
      en: 'Impoverished Scottish immigrant who built Carnegie Steel and funded over 2,500 public libraries.',
      uz: 'Kambag‘al muhojirlikdan po‘lat imperiyasigacha ko‘tarilib, 2500 dan ortiq kutubxona qurdirgan tadbirkor.',
    },
    childhood: {
      en: 'Born in a tiny single-room attic cottage in Dunfermline, Scotland. When mechanized power looms destroyed his weaver father’s livelihood, the family borrowed money to sail to America in 1848. At age 13, Andrew worked 12 hours a day, 6 days a week as a bobbin boy in a dark cotton factory earning $1.20/week.',
      uz: 'Shotlandiyaning kichik bir xonali uyida tug‘ilgan. Mexanik dastgohlar otasining to‘quvchilik kasbini sindirgach, 1848-yilda qarz olib Amerikaga ko‘chishgan. 13 yoshida Endryu paxta fabrikasida kuniga 12 soat, haftasiga 6 kun ishlab, haftasiga $1.20 maosh olgan.',
    },
    education: {
      en: 'Had minimal formal schooling, but a kind local retired colonel (James Anderson) opened his private 400-book library to working boys every Saturday — sparking Carnegie’s lifelong gratitude and obsession with public libraries.',
      uz: 'Rasmiy maktabda kam o‘qigan, ammo mahalliy polkovnik Jeyms Anderson ishchi bolalar uchun har shanba o‘zining 400 kitobli kutubxonasini ochgan — shu sababli Karnegi butun umri kutubxonalar qurishga bag‘ishlagan.',
    },
    difficulties: {
      en: 'Experienced bitter poverty as a child immigrant, harsh physical factory labor, and enduring reputational damage from the violent 1892 Homestead Steel strike.',
      uz: 'Bolaligida og‘ir qashshoqlik va fabrika mehnatini ko‘rgan; 1892-yildagi Xomsted ish tashlashi uning obro‘siga jiddiy zarar yetkazgan.',
    },
    careerBeginnings: {
      en: 'Became a sharp telegraph messenger boy who memorized Pittsburgh’s streets and business leaders’ names. Promoted at Pennsylvania Railroad, he reinvested early wages into railroad bridges, sleeping cars, and finally Bessemer steel mills.',
      uz: 'Telegraf chopari bo‘lib ishlab, Pitsburgdagi barcha ko‘chalar va biznes rahbarlarining ismlarini yodlab olgan. Temir yo‘l kompaniyasida ko‘tarilgach, ilk sarmoyasini ko‘priklar va po‘lat zavodlariga tikkan.',
    },
    achievements: [
      { en: 'Built Carnegie Steel, sold to J.P. Morgan in 1901 to form U.S. Steel for $480 million.', uz: 'Carnegie Steel’ni qurib, 1901-yilda $480 millionga U.S. Steel tarkibiga sotdi.' },
      { en: 'Gave away ~90% of his wealth funding over 2,500 public libraries worldwide, Carnegie Hall, and universities.', uz: 'Boyligining qariyb 90 foizini 2500 dan ortiq kutubxona, universitetlar va Carnegie Hall qurishga sarfladi.' },
    ],
    keyDecisions: [
      { en: 'Adopted the revolutionary Bessemer steel process early and cut prices relentlessly to dominate infrastructure.', uz: 'Bessemer po‘lat eritish texnologiyasini birinchilardan bo‘lib joriy qildi.' },
    ],
    strategies: [
      { en: 'Surround yourself with people smarter than you and tie their rewards to real results.', uz: 'O‘zingizdan aqlliroq insonlarni atrofingizga yig‘ing va ularni natijadan manfaatdor qiling.' },
    ],
    habits: {
      en: 'Avid reader of history and economics; famously believed in learning one industry deeply instead of scattering capital.',
      uz: 'Tarix va iqtisodiyot bo‘yicha ko‘p o‘qigan; sarmoyani sochib yubormay, bitta sohani chuqur o‘rganishni tavsiya etgan.',
    },
    leadershipPrinciples: [
      { en: 'Put all your eggs in one basket — and then watch that basket carefully.', uz: 'Barcha tuxumni bitta savatga qo‘ying — va o‘sha savatni ko‘z qorachig‘idek qo‘riqlang.' },
    ],
    quotes: [
      {
        text: {
          en: 'The man who dies thus rich dies disgraced.',
          uz: 'Boyligini jamiyatga qaytarmay olamdan o‘tgan odam sharafsiz ketadi.',
        },
        source: 'The Gospel of Wealth (1889)',
      },
    ],
    mistakesAndLessons: {
      en: 'Delegated labor conflict handling poorly during Homestead while vacationing in Scotland — leaders remain accountable for culture even from afar.',
      uz: 'Xomsted mojarosi paytida Shotlandiyada turib boshqarishga urinishi og‘ir oqibat keltirdi.',
    },
    philosophy: {
      en: 'Accumulate wealth through focused mastery, then distribute it responsibly to widen human opportunity.',
      uz: 'Diqqat va mehnat bilan boylik yarating, so‘ng uni insonlarning ilm olish imkoniyatini kengaytirishga sarflang.',
    },
    practicalAdvice: {
      en: 'Read relentlessly for free from every resource you have, master one high-leverage skill, and share credit generously.',
      uz: 'Qo‘lingizdagi har bir bepul manbadan foydalanib o‘qing, bitta kuchli ko‘nikmani mukammal egallang.',
    },
    timeline: [
      { year: '1835', event: { en: 'Born in Dunfermline, Scotland', uz: 'Shotlandiyada tug‘ildi' } },
      { year: '1848', event: { en: 'Immigrated to Pennsylvania at age 13', uz: '13 yoshida AQShga ko‘chdi' } },
      { year: '1875', event: { en: 'Opened Edgar Thomson Steel Works', uz: 'Po‘lat zavodini ishga tushirdi' } },
      { year: '1901', event: { en: 'Sold Carnegie Steel to form U.S. Steel', uz: 'Carnegie Steel’ni sotdi' } },
    ],
    recommendedResources: ['David Nasaw — Andrew Carnegie', 'Andrew Carnegie — The Gospel of Wealth'],
  },
  {
    id: 'jensen-huang',
    name: 'Jensen Huang',
    category: 'Technology Pioneers',
    categoryUz: 'Texnologiya kashshoflari',
    era: 'AI Era',
    dates: '1963 – Present',
    origin: { en: 'Tainan, Taiwan (based in USA)', uz: 'Tayvan (AQSh)' },
    initials: 'JH',
    accentHex: '#22C55E',
    tagline: {
      en: 'NVIDIA co-founder who endured near-bankruptcy to build the computing engine behind modern AI.',
      uz: 'Bankrotlik yoqasidan chiqib, zamonaviy sun’iy intellekt dvigateli bo‘lgan NVIDIA’ni yaratgan rahbar.',
    },
    childhood: {
      en: 'Born in Taiwan and spent early years in Thailand before his parents sent 9-year-old Jensen and his brother to America seeking opportunity. Through a misunderstanding, they were placed at Oneida Baptist Institute in Kentucky — a tough rural boarding school for troubled teens where Jensen cleaned every boys’ bathroom on campus daily, faced bullying, and learned unbreakable grit. At age 15 he washed dishes and scrubbed tables at Denny’s restaurant.',
      uz: 'Tayvanda tug‘ilib, Tailandda o‘sgan. 9 yoshida ota-onasi yaxshiroq kelajak uchun uni akasi bilan AQShga yuborgan. Tushunmovchilik sababli ular Kentukkidagi qattiqqo‘l maktab-internatga tushib qolishgan: u yerda kichik Jensen har kuni hojatxonalarni tozalagan va tazyiqlarga chidashni o‘rgangan. 15 yoshida esa Denny’s restoranida idish yuvib, stol tozalab ishlagan.',
    },
    education: {
      en: 'Earned a B.S. in Electrical Engineering from Oregon State University (meeting his future wife Lori in lab) and an M.S. from Stanford University while working at LSI Logic and AMD.',
      uz: 'Oregon shtat universitetida elektrotexnika bakalavrini va Stenford universitetida magistraturasini ishlagan holda tamomlagan.',
    },
    difficulties: {
      en: 'NVIDIA’s very first chip (NV1) failed completely in 1995, forcing layoffs of half the staff and leaving roughly 30 days of cash left. Jensen flew directly to Sega’s CEO, honestly admitted his product architecture was wrong, and somehow convinced Sega to invest $5 million anyway — keeping NVIDIA alive long enough to ship the game-changing RIVA 128.',
      uz: '1995-yilda NVIDIA’ning birinchi chipi (NV1) to‘liq muvaffaqiyatsiz chiqdi — xodimlarning yarmi qisqartirildi va kompaniyada atigi 30 kunlik pul qoldi. Jensen Sega rahbari oldiga borib, xatosini ochiq tan oldi va baribir $5 million sarmoya olishga erishdi — bu NVIDIA’ni saqlab qoldi.',
    },
    careerBeginnings: {
      en: 'Co-founded NVIDIA in 1993 over pancakes at the same Denny’s booth where he once washed dishes, with Chris Malachowsky and Curtis Priem.',
      uz: '1993-yilda bir vaqtlar idish yuvib ishlagan Denny’s restoranida ikki hamkori bilan NVIDIA’ga asos solgan.',
    },
    achievements: [
      { en: 'Invented the modern GPU and invested billions early in CUDA software ecosystem (2006), powering the global AI revolution.', uz: 'Zamonaviy GPU va CUDA ekotizimini yaratib, global sun’iy intellekt inqilobiga asos soldi.' },
      { en: 'Led NVIDIA from a $30M near-bankrupt startup into one of the most valuable companies in history.', uz: 'NVIDIA’ni tarixdagi eng qimmatli texnologiya kompaniyalaridan biriga aylantirdi.' },
    ],
    keyDecisions: [
      { en: 'Refused to abandon CUDA for years even when Wall Street criticized its cost.', uz: 'Uoll-Strit tanqidiga qaramay CUDA dasturiy platformasiga yillar davomida sarmoya tikishni to‘xtatmadi.' },
    ],
    strategies: [
      { en: 'Stay relentlessly close to technical reality: maintain flat management and read weekly "Top 5 Things" emails directly from engineers.', uz: 'Texnik haqiqatdan uzoqlashmang: xodimlarning haftalik qisqa hisobotlarini shaxsan o‘qing.' },
    ],
    habits: {
      en: 'Starts work early, emails hundreds of short direct feedback notes, and insists on extreme humility and learning speed.',
      uz: 'Tong sahardan ishlaydi, qisqa va aniq xabarlar yozadi hamda kamtarlik bilan tez o‘rganishni qadrlaydi.',
    },
    leadershipPrinciples: [
      { en: 'Admit mistakes instantly and pivot before pride kills the company.', uz: 'Xatoni darhol tan oling — kibr kompaniyani o‘ldirishidan oldin yo‘nalishni o‘zgartiring.' },
    ],
    quotes: [
      {
        text: {
          en: 'I wish upon you ample doses of pain and suffering.',
          uz: 'Sizga yetarlicha qiyinchilik va sinovlarni tilayman — chunki xarakter shunda toblanadi.',
        },
        source: 'Stanford University SIEPR interview, March 2024',
      },
    ],
    mistakesAndLessons: {
      en: 'Building NV1 around proprietary geometry instead of industry standards almost killed NVIDIA — humility saved it.',
      uz: 'Bozor standartiga zid arxitektura tanlash kompaniyani deyarli yo‘q qildi — ochiq tan olish esa uni qutqardi.',
    },
    philosophy: {
      en: 'Greatness is not intelligence alone — it is character forged through resilience and low ego.',
      uz: 'Buyuklik faqat aqlda emas — u qiyinchiliklardan o‘tib shakllangan xarakter va kamtarlikdadir.',
    },
    practicalAdvice: {
      en: 'Never look down on humble starter jobs — Jensen says washing dishes at Denny’s built the work ethic that still powers him.',
      uz: 'Oddiy boshlang‘ich ishlardan uyalmang — Jensenning aytishicha, idish yuvishda orttirilgan mehnat intizomi unga hozirgacha kuch beradi.',
    },
    timeline: [
      { year: '1963', event: { en: 'Born in Tainan, Taiwan', uz: 'Tayvanda tug‘ildi' } },
      { year: '1993', event: { en: 'Co-founded NVIDIA at Denny’s', uz: 'NVIDIA’ga asos soldi' } },
      { year: '2006', event: { en: 'Launched CUDA computing platform', uz: 'CUDA platformasini ishga tushirdi' } },
      { year: '2023–2026', event: { en: 'NVIDIA became centerpiece of global AI compute', uz: 'Global AI infratuzilma markaziga aylandi' } },
    ],
    recommendedResources: ['Stephen Witt — The Thinking Machine', 'Jensen Huang Stanford & NTU Speeches'],
  },
  {
    id: 'charlie-munger',
    name: 'Charlie Munger',
    category: 'Investors',
    categoryUz: 'Investorlar',
    era: 'Modern Era',
    dates: '1924 – 2023',
    origin: { en: 'Omaha, Nebraska, USA', uz: 'Omaxa, AQSh' },
    initials: 'CM',
    accentHex: '#10B981',
    tagline: {
      en: 'Vice Chairman of Berkshire Hathaway who championed multidisciplinary mental models and rational living.',
      uz: 'Ko‘p tarmoqli tafakkur modellari va oqilona hayot falsafasini targ‘ib qilgan investor.',
    },
    childhood: {
      en: 'Raised in Omaha during the Great Depression; remarkably worked at the exact same grocery store owned by Warren Buffett’s grandfather (years before meeting Warren!). His father was a respected lawyer and his grandfather a federal judge, instilling respect for reading and honest work.',
      uz: 'Buyuk Depressiya yillarida Omaxada ulg‘aygan. Qizig‘i shundaki, u Uorren Baffett bilan tanishishidan yillar oldin Baffettning bobosiga qarashli do‘konda ishlagan. Oila muhiti unda kitobxonlik va halollikka chuqur hurmat uyg‘otgan.',
    },
    education: {
      en: 'Studied mathematics at University of Michigan, served in the U.S. Army Air Corps studying meteorology, then graduated magna cum laude from Harvard Law School without an undergraduate degree.',
      uz: 'Michigan universitetida matematika o‘qib, armiyada meteorologiya bilan shug‘ullangan, so‘ng Garvard huquq maktabini a’lo baholar bilan tugatgan.',
    },
    difficulties: {
      en: 'Endured devastating personal tragedy in his late 20s: a painful divorce, financial exhaustion, and the heartbreaking loss of his 9-year-old son Teddy to leukemia. Later lost sight in his left eye after cataract surgery complications — yet never surrendered to self-pity.',
      uz: '30 yoshga yaqinlashganda og‘ir ajralish, moliyaviy qiynalish va 9 yoshli o‘g‘li Teddining leykozdan vafot etishi kabi dahshatli sinovlarni boshidan kechirgan; keyinchalik chap ko‘zini yo‘qotgan, ammo tushkunlikka tushmagan.',
    },
    careerBeginnings: {
      en: 'Co-founded law firm Munger, Tolles & Olson, pivoted to real estate development and investment partnerships, then partnered permanently with Warren Buffett in the 1970s.',
      uz: 'Huquq firmasi ochib, ko‘chmas mulk va investitsiya bilan shug‘ullangach, 1970-yillarda Uorren Baffett bilan umrbod hamkorlikni boshlagan.',
    },
    achievements: [
      { en: 'Persuaded Buffett to evolve from buying "cheap fair businesses" to buying "wonderful businesses at fair prices."', uz: 'Baffettni "arzon o‘rtacha biznes" o‘rniga "munosib narxdagi ajoyib biznes" sotib olish strategiyasiga yo‘naltirdi.' },
    ],
    keyDecisions: [
      { en: 'Built a "latticework of mental models" drawn from psychology, physics, biology, and economics.', uz: 'Psixologiya, fizika, biologiya va iqtisodiyotdan iborat "aqliy modellar panjarasi"ni yaratdi.' },
    ],
    strategies: [
      { en: 'Invert, always invert: instead of asking how to succeed, list what guarantees ruin and strictly avoid it.', uz: 'Teskari fikrlang: "Qanday yutaman?" emas, "Nimadan yutqazaman?" deb so‘rang va o‘shalardan qoching.' },
    ],
    habits: {
      en: 'Read constantly across history, biographies, and science; his children called him "a book with a couple of legs sticking out."',
      uz: 'Tarix, biografiya va fan bo‘yicha tinimsiz o‘qigan; farzandlari uni "oyoqlari chiqib turgan kitob" deb atashgan.',
    },
    leadershipPrinciples: [
      { en: 'To get what you want, deserve what you want.', uz: 'Istagan narsangizga erishish uchun avvalo unga munosib bo‘ling.' },
    ],
    quotes: [
      {
        text: {
          en: 'All I want to know is where I am going to die, so I will never go there.',
          uz: 'Men faqat qayerda halok bo‘lishimni bilmoqchiman — toki u yerga hech qachon bormayin.',
        },
        source: 'Poor Charlie’s Almanack (frequently quoted maxim)',
      },
    ],
    mistakesAndLessons: {
      en: 'Warned fiercely against envy, resentment, and impatience — reminding investors that knowing your blind spots beats high IQ.',
      uz: 'Hasad, alam va shoshqaloqlikdan qat’iy ogohlantirgan — o‘z zaif nuqtangizni bilish yuqori IQ dan ham muhimroq.',
    },
    philosophy: {
      en: 'Avoid stupidity consistently and let patience, integrity, and learning compound over decades.',
      uz: 'Ahmoqlikdan muntazam qoching va sabr, halollik hamda bilim o‘nlab yillar davomida meva berishiga qo‘yib bering.',
    },
    practicalAdvice: {
      en: 'Before any big decision, write down 3 ways it could completely fail — then design safeguards against them.',
      uz: 'Har qanday katta qarordan oldin u barbod bo‘lishining 3 ta sababini yozing va ulardan himoya qiling.',
    },
    timeline: [
      { year: '1924', event: { en: 'Born in Omaha', uz: 'Omaxada tug‘ildi' } },
      { year: '1959', event: { en: 'Met Warren Buffett in Omaha', uz: 'Uorren Baffett bilan tanishdi' } },
      { year: '1978', event: { en: 'Became Vice Chairman of Berkshire Hathaway', uz: 'Berkshire Hathaway vitse-raisi bo‘ldi' } },
      { year: '2023', event: { en: 'Passed away at age 99', uz: '99 yoshida vafot etdi' } },
    ],
    recommendedResources: ['Poor Charlie’s Almanack', 'The Psychology of Human Misjudgment (lecture)'],
  },
  {
    id: 'phil-knight',
    name: 'Phil Knight',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Modern Era',
    dates: '1938 – Present',
    origin: { en: 'Portland, Oregon, USA', uz: 'Portlend, Oregon, AQSh' },
    initials: 'PK',
    accentHex: '#F97316',
    tagline: {
      en: 'Co-founder of Nike who sold Japanese running shoes out of his car trunk to build an iconic global brand.',
      uz: 'Mashina yukxonasidan krossovka sotishni boshlab, Nike global brendini yaratgan tadbirkor.',
    },
    childhood: {
      en: 'Grew up shy and competitive in Portland with a strict newspaper-publisher father who rarely praised him. Found confidence running middle-distance track under legendary Oregon coach Bill Bowerman.',
      uz: 'Portlendda kamtarin va uyatchan, ammo raqobatni sevadigan bola bo‘lib o‘sgan. Mashhur murabbiy Bill Bauerman qo‘l ostida yugurish orqali o‘ziga ishonch topgan.',
    },
    education: {
      en: 'Studied journalism at University of Oregon, served in the U.S. Army, then wrote his "Crazy Idea" paper on importing Japanese running shoes during his MBA at Stanford.',
      uz: 'Oregon universitetida jurnalistika o‘qigan, so‘ng Stenford MBA paytida Yaponiya krossovkalarini import qilish haqidagi "Aqldan ozgan g‘oya" inshosini yozgan.',
    },
    difficulties: {
      en: 'Faced constant cash crunches for nearly a decade, bank rejections, betrayal by supplier Onitsuka Tiger, and legal battles that almost bankrupted the tiny company before launching the Swoosh.',
      uz: 'Qariyb 10 yil tinimsiz pul tanqisligi, bank rad javoblari va yetkazib beruvchi Onitsuka Tiger bilan og‘ir sud jarayonlarini boshdan kechirgan.',
    },
    careerBeginnings: {
      en: 'Borrowed $50 from his father, flew to Japan in 1962, walked boldly into Onitsuka’s boardroom, and started selling Tiger running shoes out of the trunk of his green Plymouth Valiant at track meets.',
      uz: 'Otasidan $50 qarz olib, 1962-yilda Yaponiyaga uchib borgan va krossovkalarni o‘z mashinasi yukxonasidan musobaqalarda sota boshlagan.',
    },
    achievements: [
      { en: 'Built Nike alongside Bill Bowerman and Jeff Johnson into the world’s premier athletic brand.', uz: 'Nike’ni dunyodagi eng nufuzli sport brendiga aylantirdi.' },
    ],
    keyDecisions: [
      { en: 'Invested early in athlete storytelling and product innovation (Waffle sole, Nike Air, Michael Jordan partnership).', uz: 'Sportchilar hikoyalari va mahsulot innovatsiyalariga (Air, Maykl Jordan hamkorligi) erta sarmoya kiritdi.' },
    ],
    strategies: [
      { en: 'Keep moving forward even when terrified — "Just do it" started with tiny trunk sales.', uz: 'Qo‘rqsangiz ham oldinga yurishda davom eting — hamma narsa kichik savdolardan boshlangan.' },
    ],
    habits: {
      en: 'Ran six miles almost every night to process stress and reflect on major company decisions.',
      uz: 'Stressni chiqarish va qarorlarni o‘ylash uchun deyarli har kech 6 mil yugurgan.',
    },
    leadershipPrinciples: [
      { en: 'Do not tell people how to do things; tell them what to do and let them surprise you with results.', uz: 'Odamlarga har qadamini aytmang — maqsadni ayting va ular sizni natija bilan hayron qoldirishsin.' },
    ],
    quotes: [
      {
        text: {
          en: 'The cowards never started and the weak died along the way. That leaves us.',
          uz: 'Qo‘rqoqlar hech qachon boshlamadilar, zaiflar esa yo‘lda to‘xtadilar. Qolgani — biz.',
        },
        source: 'Shoe Dog (2016)',
      },
    ],
    mistakesAndLessons: {
      en: 'Growing purely on debt without strong cash reserves nearly collapsed Nike multiple times; ethical factory oversight later had to be rebuilt urgently.',
      uz: 'Katta zaxirasiz faqat qarzga o‘sish kompaniyani bir necha bor jar yoqasiga olib kelgan.',
    },
    philosophy: {
      en: 'Business is a race against inertia; build something you genuinely believe in.',
      uz: 'Biznes — harakatsizlikka qarshi poyga; o‘zingiz chin dildan ishongan narsani yarating.',
    },
    practicalAdvice: {
      en: 'Sell your first 10 units personally — out of your trunk, Telegram, or face to face — before renting a fancy office.',
      uz: 'Hashamatli ofis ochishdan oldin dastlabki 10 ta mahsulotingizni shaxsan o‘zingiz soting.',
    },
    timeline: [
      { year: '1938', event: { en: 'Born in Portland, Oregon', uz: 'Portlendda tug‘ildi' } },
      { year: '1964', event: { en: 'Co-founded Blue Ribbon Sports (Nike)', uz: 'Blue Ribbon Sports (Nike)ga asos soldi' } },
      { year: '1971', event: { en: 'Launched Nike brand & Swoosh logo', uz: 'Nike brendi va Swoosh logotipini yaratdi' } },
      { year: '1984', event: { en: 'Signed rookie Michael Jordan', uz: 'Maykl Jordan bilan shartnoma tuzdi' } },
    ],
    recommendedResources: ['Phil Knight — Shoe Dog (one of the greatest startup memoirs ever written)'],
  },
  {
    id: 'ray-dalio',
    name: 'Ray Dalio',
    category: 'Investors',
    categoryUz: 'Investorlar',
    era: 'Modern Era',
    dates: '1949 – Present',
    origin: { en: 'Queens / Long Island, New York, USA', uz: 'Nyu-York, AQSh' },
    initials: 'RD',
    accentHex: '#38BDF8',
    tagline: {
      en: 'Founder of Bridgewater Associates who turned a humiliating 1982 wipeout into systematic Principles.',
      uz: '1982-yilgi og‘ir inqirozdan saboq chiqarib, tizimli tamoyillar orqali Bridgewater’ni qurgan investor.',
    },
    childhood: {
      en: 'Son of a jazz musician father and homemaker mother in Queens. Disliked school memorization, loved working odd jobs: caddying at a golf course at age 12 where he overheard Wall Street traders talking stocks — and promptly invested his $300 savings into Northeast Airlines, tripling his money on his very first bet.',
      uz: 'Jazz musiqachisining o‘g‘li. Maktabdagi yodlash tizimini yoqtirmagan; 12 yoshida golf maydonida yordamchi bo‘lib ishlab, Uoll-Strit treyderlarining suhbatlarini eshitgan va $300 jamg‘armasini aksiyaga tikib, ilk urinishdayoq pulini uch baravar ko‘paytirgan.',
    },
    education: {
      en: 'B.S. in Finance from Long Island University and MBA from Harvard Business School.',
      uz: 'Long-Aylend universitetida moliya bakalavri va Garvard biznes maktabida MBA darajasini olgan.',
    },
    difficulties: {
      en: 'In 1982, publicly predicted a global debt depression — got the call completely wrong as the bull market roared. Lost all client money, had to let every employee go, and borrowed $4,000 from his father just to pay family bills.',
      uz: '1982-yilda global depressiya bo‘ladi deb qattiq adashdi: barcha mijoz pulini yo‘qotdi, hamma xodimlarni bo‘shatishga majbur bo‘ldi va oila xarajatlarini to‘lash uchun otasidan $4,000 qarz oldi.',
    },
    careerBeginnings: {
      en: 'Founded Bridgewater Associates in 1975 out of his two-bedroom New York apartment, slowly rebuilding after 1982 by replacing ego with radical transparency and written decision rules.',
      uz: '1975-yilda Nyu-Yorkdagi ikki xonali kvartirasida Bridgewater’ni ochib, 1982-yilgi yiqilishdan keyin kibr o‘rniga ochiqlik va yozma tamoyillar asosida qayta tikladi.',
    },
    achievements: [
      { en: 'Built Bridgewater Associates into one of the world’s largest and most influential hedge funds.', uz: 'Bridgewater’ni dunyodagi eng yirik va ta’sirli investitsiya fondlaridan biriga aylantirdi.' },
    ],
    keyDecisions: [
      { en: 'Practiced "Pain + Reflection = Progress" by recording every mistake openly in an Error Log.', uz: '"Og‘riq + Tahlil = Rivojlanish" qoidasi asosida har bir xatoni ochiq qayd etish tizimini yaratdi.' },
    ],
    strategies: [
      { en: 'Seek out smart people who disagree with you to stress-test every assumption.', uz: 'G‘oyangizni sinash uchun sizga qarshi fikr bildiradigan aqlli insonlarni izlang.' },
    ],
    habits: {
      en: 'Practices Transcendental Meditation twice daily to calm emotional reactivity and see reality clearly.',
      uz: 'Hissiyotlarni tinchlantirish va voqelikni tiniq ko‘rish uchun har kuni meditatsiya qiladi.',
    },
    leadershipPrinciples: [
      { en: 'Idea meritocracy: let the best logic win regardless of title or seniority.', uz: 'G‘oyalar meritokratiyasi: lavozim emas, eng kuchli mantiq g‘alaba qozonsin.' },
    ],
    quotes: [
      {
        text: {
          en: 'Pain + Reflection = Progress.',
          uz: 'Og‘riq + Tahlil = Rivojlanish.',
        },
        source: 'Principles: Life and Work (2017)',
      },
    ],
    mistakesAndLessons: {
      en: 'Overconfidence in 1982 taught him that saying "How do I know I am right?" is far safer than predicting certainty.',
      uz: '1982-yildagi haddan tashqari ishonch unga "Men to‘g‘ri ekanligimni qayerdan bilaman?" degan savolni o‘rgatdi.',
    },
    philosophy: {
      en: 'Reality is a machine with cause-and-effect laws; understand it objectively rather than wishing it were different.',
      uz: 'Voqelik — sabab va oqibat qonunlariga bo‘ysunuvchi tizimdir; undan ranjish emas, uni tushunish kerak.',
    },
    practicalAdvice: {
      en: 'Keep a weekly Mistake Log: write down every poor decision, what principle you missed, and one rule preventing a repeat.',
      uz: 'Haftalik xatolar daftari tuting: har bir noto‘g‘ri qaror sababini va uni qaytarmaslik qoidasini yozing.',
    },
    timeline: [
      { year: '1949', event: { en: 'Born in Queens, New York', uz: 'Nyu-Yorkda tug‘ildi' } },
      { year: '1975', event: { en: 'Founded Bridgewater Associates', uz: 'Bridgewater Associates’ga asos soldi' } },
      { year: '1982', event: { en: 'Lost everything and began writing Principles', uz: 'Hammasini yo‘qotib, tamoyillarini yozishni boshladi' } },
    ],
    recommendedResources: ['Ray Dalio — Principles: Life and Work', 'Principles for Dealing with the Changing World Order'],
  },
  {
    id: 'sam-walton',
    name: 'Sam Walton',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: '20th Century',
    dates: '1918 – 1992',
    origin: { en: 'Kingfisher, Oklahoma / Bentonville, Arkansas, USA', uz: 'Oklaxoma / Arkanzas, AQSh' },
    initials: 'SW',
    accentHex: '#3B82F6',
    tagline: {
      en: 'Founder of Walmart who out-listened competitors to lower everyday costs for millions of families.',
      uz: 'Kundalik narxlarni tushirish va mijozlarga yaqinlik orqali Walmart’ni yaratgan savdogar.',
    },
    childhood: {
      en: 'Raised in Missouri during the Great Depression. Learned extreme work ethic helping his family survive: milking cows at dawn, bottling milk, delivering newspapers, and raising rabbits and pigeons for cash. Became an Eagle Scout and high school quarterback who never accepted losing easily.',
      uz: 'Buyuk Depressiya davrida o‘sgan. Tong saharda sigir sog‘ish, sut sotish va gazeta tarqatish orqali oilasiga yordam bergan. Bolaligidan mehnatkashlik, tejamkorlik va g‘alaba ishtiyoqini shakllantirgan.',
    },
    education: {
      en: 'Earned an economics degree at the University of Missouri while working as a waiter and managing a massive student newspaper route.',
      uz: 'Missuri universitetida ofitsiantlik qilib va gazeta tarqatish tizimini boshqarib iqtisodiyot bo‘yicha o‘qigan.',
    },
    difficulties: {
      en: 'Built his first thriving Ben Franklin store in Newport, Arkansas — only for his landlord to refuse renewing the lease in 1950 so the landlord’s son could take over his booming store! Sam started completely over in tiny Bentonville.',
      uz: 'Birinchi muvaffaqiyatli do‘konini zo‘r yo‘lga qo‘yganida, bino egasi 1950-yilda ijarani uzaytirmay, do‘konni o‘z o‘g‘liga olib berdi! Sem hamma narsani noldan Bentonvill shaharchasida qayta boshladi.',
    },
    careerBeginnings: {
      en: 'Borrowed $20,000 from his father-in-law plus $5,000 savings to buy a failing variety store in 1945. Opened the first Walmart Discount City in Rogers, Arkansas in 1962 at age 44.',
      uz: '1945-yilda $25,000 bilan kichik do‘kon sotib olgan. 1962-yilda, 44 yoshida birinchi Walmart do‘konini ochgan.',
    },
    achievements: [
      { en: 'Scaled Walmart from small rural towns into the world’s largest retail corporation.', uz: 'Walmart’ni kichik shaharchalardan dunyodagi eng yirik chakana savdo tarmog‘iga aylantirdi.' },
    ],
    keyDecisions: [
      { en: 'Chose small underserved towns rivals ignored and reinvested profits into distribution logistics.', uz: 'Raqobatchilar e’tibor bermagan kichik shaharlarni tanlab, logistika tizimiga sarmoya qildi.' },
    ],
    strategies: [
      { en: 'Always learn directly from competitors — Sam famously visited rival stores with a tape recorder noting what they did better.', uz: 'Raqobatchilardan o‘rganishdan uyalmang: Sem ularning do‘konlariga borib, kuchli jihatlarini yozib olgan.' },
    ],
    habits: {
      en: 'Drove an old red pickup truck, visited hundreds of stores annually, and talked directly to front-line clerks and shoppers.',
      uz: 'Oddiy eski mashinada yurgan, yiliga yuzlab do‘konlarga kirib, sotuvchi va xaridorlar bilan shaxsan suhbatlashgan.',
    },
    leadershipPrinciples: [
      { en: 'Listen to everyone on the front lines — your best ideas come from the people closest to customers.', uz: 'Mijozga eng yaqin turgan xodimlarning fikrini tinglang.' },
    ],
    quotes: [
      {
        text: {
          en: 'There is only one boss. The customer.',
          uz: 'Faqat bitta boshliq bor — u ham bo‘lsa mijoz.',
        },
        source: 'Made in America (1992)',
      },
    ],
    mistakesAndLessons: {
      en: 'Ignoring lease security cost him his first thriving store — always protect key contracts before scaling.',
      uz: 'Ijara shartnomasiga e’tiborsizlik unga birinchi do‘konini yo‘qotishga sabab bo‘ldi.',
    },
    philosophy: {
      en: 'Low margins, high volume, obsessive cost thrift, and deep respect for ordinary customers.',
      uz: 'Kichik marja, katta aylanma, tejamkorlik va oddiy mijozlarga chuqur hurmat.',
    },
    practicalAdvice: {
      en: 'Visit 3 competitors this week and note one thing each does better than you — then improve your customer experience immediately.',
      uz: 'Shu hafta 3 ta raqobatchingizni kuzatib, har birining sizdan yaxshiroq qilayotgan bitta jihatini o‘rganing.',
    },
    timeline: [
      { year: '1918', event: { en: 'Born in Kingfisher, Oklahoma', uz: 'Oklaxomada tug‘ildi' } },
      { year: '1945', event: { en: 'Bought first Ben Franklin store', uz: 'Birinchi do‘konini sotib oldi' } },
      { year: '1962', event: { en: 'Opened first Walmart at age 44', uz: '44 yoshida birinchi Walmart’ni ochdi' } },
    ],
    recommendedResources: ['Sam Walton — Made in America'],
  },
  {
    id: 'richard-branson',
    name: 'Richard Branson',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Modern Era',
    dates: '1950 – Present',
    origin: { en: 'London / Surrey, United Kingdom', uz: 'London, Buyuk Britaniya' },
    initials: 'RB',
    accentHex: '#EF4444',
    tagline: {
      en: 'Virgin Group founder who turned childhood dyslexia into fearless delegation and bold brand building.',
      uz: 'Bolalikdagi disleksiyani kuchli delegatsiya va dadil brend qurish mahoratiga aylantirgan tadbirkor.',
    },
    childhood: {
      en: 'Struggled severely in school with undiagnosed dyslexia and nearsightedness, often viewed as lazy by teachers. His mother Eve pushed relentless independence — famously dropping him miles from home as a child to find his own way back, forging adventurous self-reliance.',
      uz: 'Maktabda disleksiya sababli qiynalgan va o‘qituvchilar uni dangasa deb o‘ylashgan. Onasi unda qat’iy mustaqillikni tarbiyalagan — bu esa unda jasorat va erkin fikrlashni shakllantirgan.',
    },
    education: {
      en: 'Dropped out of Stowe School at age 16 to launch Student magazine; his headmaster famously predicted he would either go to prison or become a millionaire.',
      uz: '16 yoshida maktabni tashlab Student jurnalini ochgan; maktab direktori unga "yoki qamoqqa tushasan, yoki millioner bo‘lasan" degan.',
    },
    difficulties: {
      en: 'Early mail-order record warehouse crisis, brutal antitrust battles against British Airways trying to crush Virgin Atlantic, and dozens of failed side ventures (Virgin Cola, Virgin Brides).',
      uz: 'Dastlabki biznes inqirozlari, British Airways bilan shiddatli raqobat va ko‘plab muvaffaqiyatsiz loyihalar (Virgin Cola va boshqalar).',
    },
    careerBeginnings: {
      en: 'Launched Student magazine from a phone booth, then mail-order records (Virgin Mail Order) and a tiny London record shop above a shoe store in 1971.',
      uz: 'Student jurnalidan boshlab, 1971-yilda Londonda poyabzal do‘koni tepasida kichik musiqa do‘konini ochgan.',
    },
    achievements: [
      { en: 'Built Virgin Records, Virgin Atlantic, Virgin Mobile, and Virgin Galactic across dozens of sectors.', uz: 'Virgin Records, Virgin Atlantic va o‘nlab boshqa kompaniyalarni yaratdi.' },
    ],
    keyDecisions: [
      { en: 'Protected the downside on risky bets (e.g., negotiating option to return Virgin Atlantic’s first Boeing 747 if it failed).', uz: 'Katta tavakkallarda yo‘qotishni cheklashni (samolyotni qaytarish shartini) oldindan kelishgan.' },
    ],
    strategies: [
      { en: 'Say yes to bold opportunities, then learn fast and hire outstanding operators.', uz: 'Jasoratli imkoniyatlarga "ha" deng, tez o‘rganing va kuchli jamoani ishga oling.' },
    ],
    habits: {
      en: 'Carries small black notebooks everywhere, wakes early for tennis/swimming, and communicates personally with staff.',
      uz: 'Doim yonida qora daftar olib yuradi, erta uyg‘onib sport bilan shug‘ullanadi.',
    },
    leadershipPrinciples: [
      { en: 'Train people well enough so they can leave; treat them well enough so they do not want to.', uz: 'Xodimlarni keta oladigan darajada o‘qiting, ketishni istamaydigan darajada hurmat qiling.' },
    ],
    quotes: [
      {
        text: {
          en: 'Clients do not come first. Employees come first. If you take care of your employees, they will take care of the clients.',
          uz: 'Birinchi o‘rinda xodimlar turadi. Agar xodimlaringizga g‘amxo‘rlik qilsangiz, ular mijozlarga g‘amxo‘rlik qilishadi.',
        },
        source: 'Widely cited Virgin leadership principle (The Virgin Way, 2014)',
      },
    ],
    mistakesAndLessons: {
      en: 'Over-extending into industries without distinct customer advantage (like Virgin Cola) diluted capital and focus.',
      uz: 'Aniq ustunlik bo‘lmagan sohalarga haddan tashqari tarqalib ketish resurslarni zaiflashtirgan.',
    },
    philosophy: {
      en: 'Fun, curiosity, smart risk management, and extraordinary customer care.',
      uz: 'Qiziquvchanlik, oqilona tavakkal va mijozga alohida e’tibor.',
    },
    practicalAdvice: {
      en: 'Before launching a big bet, ask: "What is the exact worst-case downside, and how can I cap it?"',
      uz: 'Katta tavakkaldan oldin: "Eng yomon oqibat nima va uni qanday cheklashim mumkin?" deb so‘rang.',
    },
    timeline: [
      { year: '1950', event: { en: 'Born in London', uz: 'Londonda tug‘ildi' } },
      { year: '1970', event: { en: 'Founded Virgin Mail Order Records', uz: 'Virgin’ga asos soldi' } },
      { year: '1984', event: { en: 'Launched Virgin Atlantic Airways', uz: 'Virgin Atlantic aviakompaniyasini ochdi' } },
    ],
    recommendedResources: ['Richard Branson — Losing My Virginity'],
  },
  {
    id: 'larry-page',
    name: 'Larry Page',
    category: 'Technology Pioneers',
    categoryUz: 'Texnologiya kashshoflari',
    era: 'Digital Era',
    dates: '1973 – Present',
    origin: { en: 'East Lansing, Michigan, USA', uz: 'Michigan, AQSh' },
    initials: 'LP',
    accentHex: '#60A5FA',
    tagline: {
      en: 'Co-founder of Google who organized the world’s information with PageRank and moonshot thinking.',
      uz: 'PageRank algoritmi bilan dunyo ma’lumotlarini tartibga solgan Google hammuassisi.',
    },
    childhood: {
      en: 'Raised in a home filled with computers and science magazines by two computer-science professor parents at Michigan State University. Learned curiosity from tinkering with disassembled machines at home and vowed at age 12 to start a company someday after reading a biography of Nikola Tesla.',
      uz: 'Michigan universitetining ikki informatika professori oilasida, kompyuter va ilmiy jurnallar ichida o‘sgan. 12 yoshida Nikola Tesla biografiyasini o‘qib, kelajakda albatta kompaniya ochishga qaror qilgan.',
    },
    education: {
      en: 'Studied computer engineering at University of Michigan (even building a working inkjet printer out of LEGO bricks!), then pursued a PhD at Stanford where he met Sergey Brin.',
      uz: 'Michigan universitetida informatika o‘qigan (hatto LEGO bo‘laklaridan printer yasagan!), so‘ng Stenford doktoranturasida Sergey Brin bilan tanishgan.',
    },
    difficulties: {
      en: 'Early search portals rejected licensing PageRank for $1 million; struggled with ad-free scaling before Search Ads transformed profitability.',
      uz: 'Dastlabki portallar PageRank’ni $1 millionga ham sotib olishdan bosh tortgan; monetizatsiya modelini topish oson bo‘lmagan.',
    },
    careerBeginnings: {
      en: 'Started BackRub (later Google) inside a Stanford dorm and Susan Wojcicki’s Menlo Park garage in 1998.',
      uz: '1998-yilda Stenford yotoqxonasida va garajda Google’ga asos solgan.',
    },
    achievements: [
      { en: 'Co-created Google Search, Android acquisition, YouTube growth, and Alphabet.', uz: 'Google qidiruvi, Android, YouTube va Alphabet ekotizimiga asos soldi.' },
    ],
    keyDecisions: [
      { en: 'Pushed for acquiring Android (2005) quietly before mobile exploded.', uz: 'Mobil davr boshlanishidan oldin Android’ni sotib olish qarorini qo‘llab-quvvatladi.' },
    ],
    strategies: [
      { en: 'Aim for 10x improvements rather than 10% tweaks — ambitious goals attract sharper minds.', uz: '10% emas, 10 baravar yaxshiroq yechim izlang — katta maqsad kuchli aqllarni jalb qiladi.' },
    ],
    habits: {
      en: 'Favors quiet technical depth over loud publicity and insists on ruthless simplicity in user interfaces.',
      uz: 'Shovqindan ko‘ra chuqur texnik tahlilni va interfeys soddaligini ustun qo‘yadi.',
    },
    leadershipPrinciples: [
      { en: 'Do not accept artificial limits; test impossible ideas quickly with small teams.', uz: 'Sun’iy cheklovlarni qabul qilmang; kichik jamoa bilan dadil g‘oyalarni sinang.' },
    ],
    quotes: [
      {
        text: {
          en: 'Always deliver more than expected.',
          uz: 'Har doim kutilganidan ko‘proq qiymat bering.',
        },
        source: 'Widely documented Google founding principle remarks',
      },
    ],
    mistakesAndLessons: {
      en: 'Early social network bets (Google+) suffered when trying to imitate rivals rather than solving a unique user pain.',
      uz: 'Raqobatchiga taqlid qilib yaratilgan loyihalar (Google+) o‘ziga xos muammoni hal qilmagani uchun muvaffaqiyat qozonmadi.',
    },
    philosophy: {
      en: 'Organize information cleanly so humanity learns faster and solves harder problems.',
      uz: 'Axborotni tartibga solib, insoniyatning tezroq o‘rganishiga xizmat qilish.',
    },
    practicalAdvice: {
      en: 'Study biographies early like 12-year-old Larry — one book can ignite a lifetime mission.',
      uz: 'Yoshlikdan biografiyalarni o‘qing — bitta kitob butun umrlik maqsadingizni yoqib yuborishi mumkin.',
    },
    timeline: [
      { year: '1973', event: { en: 'Born in East Lansing, Michigan', uz: 'Michiganda tug‘ildi' } },
      { year: '1998', event: { en: 'Co-founded Google with Sergey Brin', uz: 'Sergey Brin bilan Google’ga asos soldi' } },
      { year: '2015', event: { en: 'Restructured Google under Alphabet', uz: 'Alphabet xoldingini tuzdi' } },
    ],
    recommendedResources: ['Steven Levy — In The Plex'],
  },
  {
    id: 'pavel-durov',
    name: 'Pavel Durov',
    category: 'Modern Innovators',
    categoryUz: 'Zamonaviy innovatorlar',
    era: 'Digital Era',
    dates: '1984 – Present',
    origin: { en: 'Saint Petersburg, Russia (based globally)', uz: 'Sankt-Peterburg (xalqaro)' },
    initials: 'PD',
    accentHex: '#38BDF8',
    tagline: {
      en: 'Founder of VKontakte and Telegram focused on fast, minimalist engineering and independent privacy.',
      uz: 'Tezkor minimalistik muhandislik va mustaqil maxfiylik asoschisi — VKontakte va Telegram yaratuvchisi.',
    },
    childhood: {
      en: 'Born in Leningrad to a philologist father; spent part of his childhood in Turin, Italy when his father worked there, learning Latin and Italian early alongside older brother Nikolai (a math prodigy who won multiple Olympiad gold medals). Together they studied computing deeply from school age.',
      uz: 'Leningradda olim oilasida tug‘ilgan; bolaligining bir qismini Italiyaning Turin shahrida o‘tkazgan. Akasi Nikolay (xalqaro matematika olimpiadalari chempioni) bilan birga maktab davridanoq dasturlash va mantiqni chuqur o‘rgangan.',
    },
    education: {
      en: 'Graduated with honors in English Philology and Translation from Saint Petersburg State University.',
      uz: 'Sankt-Peterburg davlat universitetining ingliz filologiyasi yo‘nalishini a’lo baholar bilan tugatgan.',
    },
    difficulties: {
      en: 'Pressured to hand over user data and forced out of VKontakte in 2014; left his homeland permanently to protect independence while facing bans, scrutiny, and legal challenges across multiple countries.',
      uz: '2014-yilda bosimlar sababli VKontakte’ni tark etishga va vatanidan chiqib ketishga majbur bo‘lgan; turli davlatlarda blokirovkalar va huquqiy bosimlarga duch kelgan.',
    },
    careerBeginnings: {
      en: 'Built university forum sites (SPbGU.ru), launched VKontakte in 2006, and then created Telegram in 2013 with brother Nikolai designing its custom MTProto architecture.',
      uz: 'Talabalar forumidan boshlab, 2006-yilda VKontakte’ni va 2013-yilda akasi bilan Telegram’ni yaratgan.',
    },
    achievements: [
      { en: 'Scaled Telegram close to a billion users worldwide with an extraordinarily small core engineering team.', uz: 'Juda kichik muhandislik jamoasi bilan Telegram’ni qariyb milliardlab foydalanuvchiga yetkazdi.' },
    ],
    keyDecisions: [
      { en: 'Kept team tiny, fast, and focused on engineering speed rather than bloated corporate layers.', uz: 'Byurokratiya o‘rniga kichik, o‘ta kuchli va tezkor muhandislik jamoasini saqlab qoldi.' },
    ],
    strategies: [
      { en: 'Win on speed, clean UX, and cross-platform reliability (especially vital in Central Asia & emerging markets).', uz: 'Tezlik, toza dizayn va barqarorlik orqali yuting — bu rivojlanayotgan bozorlarda hal qiluvchi kuch.' },
    ],
    habits: {
      en: 'Known for minimalist living, abstaining from alcohol/junk food, daily strength workouts, and intense deep focus.',
      uz: 'Minimalistik hayot tarzi, zararli odatlardan voz kechish, kunlik jismoniy mashq va chuqur diqqat bilan mashhur.',
    },
    leadershipPrinciples: [
      { en: 'A handful of elite engineers outperforms hundreds of distracted managers.', uz: 'Bir nechta kuchli mutaxassis yuzlab chalg‘igan menejerlardan ustun.' },
    ],
    quotes: [
      {
        text: {
          en: 'Communication should be fast, simple, and free from unnecessary noise.',
          uz: 'Muloqot tez, sodda va ortiqcha shovqindan xoli bo‘lishi kerak.',
        },
        source: 'Summary of documented Telegram engineering & founder blog statements',
      },
    ],
    mistakesAndLessons: {
      en: 'Extreme lightness in content moderation eventually triggered major regulatory and legal crises — global platforms must balance freedom with safety.',
      uz: 'Moderatsiyadagi haddan tashqari yengillik keyinchalik jiddiy huquqiy inqirozlarga olib keldi — erkinlik va xavfsizlik muvozanati shart.',
    },
    philosophy: {
      en: 'Independence, simplicity, speed, and self-discipline.',
      uz: 'Mustaqillik, soddalik, tezlik va o‘z-o‘zini intizomga solish.',
    },
    practicalAdvice: {
      en: 'Eliminate unnecessary bloat from your daily habits and products — focus on speed and core utility.',
      uz: 'Kundalik odatlaringizdan ham, mahsulotingizdan ham ortiqcha shovqinni olib tashlang.',
    },
    timeline: [
      { year: '1984', event: { en: 'Born in Leningrad (St. Petersburg)', uz: 'Leningradda tug‘ildi' } },
      { year: '2006', event: { en: 'Launched VKontakte', uz: 'VKontakte’ni ishga tushirdi' } },
      { year: '2013', event: { en: 'Launched Telegram', uz: 'Telegram’ni ishga tushirdi' } },
    ],
    recommendedResources: ['Documented Telegram engineering blogs & founder interviews'],
  },
  {
    id: 'bernard-arnault',
    name: 'Bernard Arnault',
    category: 'Entrepreneurs & Billionaires',
    categoryUz: 'Tadbirkorlar va milliarderlar',
    era: 'Modern Era',
    dates: '1949 – Present',
    origin: { en: 'Roubaix, France', uz: 'Rube, Fransiya' },
    initials: 'BA',
    accentHex: '#D4AF37',
    tagline: {
      en: 'Architect of LVMH who unified timeless heritage luxury brands under disciplined execution.',
      uz: 'Jahon hashamat brendlarini qat’iy boshqaruv ostida birlashtirgan LVMH rahbari.',
    },
    childhood: {
      en: 'Grew up in northern France in a disciplined industrial family; trained intensively as a classical concert pianist before deciding he lacked world-top concert genius — pivoting his precision and taste directly toward engineering and business.',
      uz: 'Shimoliy Fransiyada tartibli oilada o‘sgan. Yoshligida klassik pianinochi bo‘lishga jiddiy tayyorlangan, lekin jahon darajasidagi virtuoz bo‘la olmasligini xolis anglab, bu aniqlik va didini muhandislik va biznesga yo‘naltirgan.',
    },
    education: {
      en: 'Graduated in engineering from France’s elite École Polytechnique.',
      uz: 'Fransiyaning nufuzli École Polytechnique institutini muhandislik yo‘nalishida tamomlagan.',
    },
    difficulties: {
      en: 'Took a huge personal gamble in 1984 using his family capital plus debt to acquire the bankrupt Boussac textile group solely to secure Christian Dior — enduring fierce criticism and intense corporate takeover battles.',
      uz: '1984-yilda katta qarz va oilaviy sarmoyani xavfga qo‘yib, faqat Christian Dior brendini qo‘lga kiritish uchun bankrot Boussac guruhini sotib olgan.',
    },
    careerBeginnings: {
      en: 'Worked inside his father’s construction firm Ferret-Savinel, pivoted it into real estate, then acquired Christian Dior and systematically consolidated Louis Vuitton, Moët & Chandon, Hennessy, Dior, and Tiffany & Co.',
      uz: 'Otasining qurilish firmasidan boshlab, Christian Dior’ni olgach, Louis Vuitton, Hennessy va Tiffany kabi afsonaviy brendlarni birlashtirgan.',
    },
    achievements: [
      { en: 'Built LVMH into the largest luxury conglomerate on Earth.', uz: 'LVMH’ni dunyodagi eng yirik hashamat imperiyasiga aylantirdi.' },
    ],
    keyDecisions: [
      { en: 'Preserved each brand’s creative autonomy while centralizing strict finance, real estate, and distribution leverage.', uz: 'Har bir brendning ijodiy mustaqilligini saqlab, moliya va tarqatishni markazlashtirdi.' },
    ],
    strategies: [
      { en: 'Protect timeless quality and scarcity — never chase short-term discounts that cheapen a brand.', uz: 'Vaqtga bo‘ysunmaydigan sifatni asrang — brend qiymatini tushiradigan arzon chegirmalarga uchmang.' },
    ],
    habits: {
      en: 'Visits dozens of flagship boutiques personally every Saturday to inspect lighting, merchandising, and customer mood.',
      uz: 'Har shanba o‘nlab do‘konlarga shaxsan kirib, yorug‘lik, sifat va mijoz kayfiyatini tekshiradi.',
    },
    leadershipPrinciples: [
      { en: 'Respect creative artists deeply while enforcing uncompromising commercial quality.', uz: 'Ijodkorlarga chuqur hurmat ko‘rsating, ammo sifat standartida murosaga bormang.' },
    ],
    quotes: [
      {
        text: {
          en: 'Luxury is the only sector that can provide luxury margins — if you protect desirability.',
          uz: 'Agar sifat va nufuzni saqlab qolsangiz, hashamat sohasi eng barqaror qiymat yaratadi.',
        },
        source: 'Summary of documented Harvard Business Review / shareholder remarks',
      },
    ],
    mistakesAndLessons: {
      en: 'Early aggressive restructuring cost goodwill; long-term heritage brands thrive only when patience matches ambition.',
      uz: 'Ilk yillardagi keskin qayta qurish ishonchga zarar yetkazgan — meros brendlari uchun sabr zarur.',
    },
    philosophy: {
      en: 'Combine heritage craftsmanship, aesthetic excellence, and ruthless operational discipline.',
      uz: 'Meros hunarmandchilik, nafis did va qat’iy operatsion intizom uyg‘unligi.',
    },
    practicalAdvice: {
      en: 'Never build a brand by racing to the lowest price — win by becoming unmistakably trustworthy and desirable.',
      uz: 'Faqat eng arzon narx bilan kurashmang — sifat va ishonch bilan ajralib turing.',
    },
    timeline: [
      { year: '1949', event: { en: 'Born in Roubaix, France', uz: 'Fransiyada tug‘ildi' } },
      { year: '1984', event: { en: 'Acquired Boussac to control Christian Dior', uz: 'Christian Dior’ni sotib oldi' } },
      { year: '1989', event: { en: 'Took majority control of LVMH', uz: 'LVMH boshqaruvini qo‘lga kiritdi' } },
    ],
    recommendedResources: ['LVMH Annual Reports & documented profiles'],
  },
];
