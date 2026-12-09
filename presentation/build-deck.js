// Builds the presentation decks (uk + en) from the site content.
// Run from the repo root:  npm i --no-save pptxgenjs qrcode sharp && node presentation/build-deck.js
const path = require("path");
const pptxgen = require("pptxgenjs");
const QRCode = require("qrcode");
const sharp = require("sharp");

const SITE = path.join(__dirname, "..");
const OUT = path.join(SITE, "presentation");
const img = (f) => path.join(SITE, f);

const W = 13.333, H = 7.5;
const NAVY = "0F172A", NAVY2 = "1E293B", GOLD = "B8860B", GOLDL = "DAA520",
  PALE = "FDF5E6", WHITE = "FFFFFF", MUTED = "475569", MUTEDD = "CBD5E1", LINE = "E2E8F0";
const FONT = "Arial";

const T = {
  uk: {
    file: "kyliushyk-military-ministry-uk.pptx",
    footer: "Military Ministry · Олександр Килюшик",
    site: "https://aleksandrkilusik-blip.github.io/kyliushyk-news/",
    podcast: "https://aleksandrkilusik-blip.github.io/bez-broni/",
    s1: {
      tag: "MILITARY MINISTRY · УКРАЇНА ДЛЯ ХРИСТА",
      title: "Бути поруч із тими, хто повертається з війни",
      sub: "Олександр Килюшик · духовний тил ветеранів України",
      stats: [["100", "учасників ретритів"], ["7", "епізодів подкасту «Без броні»"], ["8", "років у служінні"]],
      notes: "Привітання. Мене звати Олександр Килюшик. Я служу ветеранам у військовому напрямку місії «Україна для Христа» (CRU). Сьогодні коротко розповім, як я прийшов до цього служіння, що ми робимо і як ви можете долучитися.",
    },
    s2: {
      tag: "МІЙ ШЛЯХ", title: "Від розвідника до місіонера",
      steps: [
        ["Одеса, студент", "Прийшов до Христа через проєкт «Я хто?». Цей момент змінив усе моє життя."],
        ["7 років зі студентами", "Проводив «Я хто?», вів учнівство, грав із хлопцями в бейсбол."],
        ["2022 рік", "Мобілізація. Служив розвідником у штурмовій бригаді."],
        ["Поранення", "Під час бойового завдання я втратив ногу. Тепер служу ветеранам."],
      ],
      notes: "Я прийшов до Христа в Одесі, студентом, через проєкт «Я хто?»: один зі співробітників CRU поділився зі мною Євангелієм. Наступні сім років я сам служив студентам в Одесі. Близько двадцяти студентів пройшли через «Я хто?» разом зі мною. Один із перших, кому я розповів Євангеліє, Костянтин Шевченко, сьогодні сам очолює студентське служіння в Одесі. Потім я працював у продажах. Повномасштабне вторгнення 2022 року змінило все: мене мобілізували, і я служив розвідником у штурмовій бригаді. Під час одного з бойових завдань я отримав важке поранення і втратив ногу.",
    },
    s3: {
      quote: "Ветеран почує ветерана швидше, ніж будь-кого іншого.",
      body: "На реабілітації поруч зі мною не було нікого, хто просто вислухав би. Я бачив те саме в десятках побратимів. Тоді я зрозумів, ким хочу бути для них: тією людиною, якої бракувало мені.",
      notes: "Люди шукали сенсу й спільноти, а знаходили порожнечу. Саме тому я приєднався до військового напрямку місії «Україна для Христа», щоб ділитися Євангелієм із ветеранами: тими, хто поранений тілом і душею, але відкритий до істини. Лише Христос може зцілити найглибші рани.",
    },
    s4: {
      tag: "БАЧЕННЯ", title: "Війна ранить і тіло, і душу. Справжнє зцілення дає тільки Христос",
      cards: [
        ["WIN", "Донести Євангеліє до ветеранів через стосунки, свідчення та служіння."],
        ["BUILD", "Допомогти їм зростати у вірі, знайти сенс, спокій та стабільність."],
        ["SEND", "Надихати ставати світлом і прикладом відновлення у своїх громадах."],
      ],
      notes: "Три кроки нашого бачення: WIN, BUILD, SEND. Спершу стосунки і Євангеліє. Потім зростання у вірі. І врешті ветерани самі стають світлом у своїх громадах.",
    },
    s5: {
      tag: "ЧОМУ ВЕТЕРАНИ?", title: "Досягти ветеранів України надією Христа",
      paras: [
        "Багато ветеранів повертаються з болем, ізоляцією та внутрішньою пусткою.",
        "Церква може стати місцем, де вони знайдуть Творця, прийняття і спільноту, яка допоможе повернутися до мирного життя.",
      ],
      stats: [["1,3 млн", "ветеранів в Україні сьогодні"], ["до 6 млн", "після війни, разом із родинами"]],
      notes: "Сьогодні в Україні понад 1,3 мільйона ветеранів. Багато з них мають глибокі зовнішні та внутрішні рани. Після війни ця цифра може зрости до 5–6 мільйонів. Саме тому я долучився до місії «Україна для Христа»: щоб бути поруч, слухати їхні історії й вказувати на Того, хто здатен відновити.",
    },
    s6: {
      tag: "НАША КОМАНДА", title: "Разом будуємо служіння",
      body: "Military Ministry: ветеранське служіння місії «Україна для Христа». Більшість із нас пройшли війну самі.",
      points: ["Проводимо ретрити", "Відвідуємо госпіталі", "Підтримуємо одне одного"],
      end: "Я служу не сам.",
      notes: "Military Ministry, ветеранське служіння місії «Україна для Христа». Більшість із нас пройшли війну самі. Разом проводимо ретрити, відвідуємо госпіталі й підтримуємо одне одного.",
    },
    s7: {
      tag: "ДІЯЛЬНІСТЬ", title: "Як я дію",
      intro: "Ретрити й подкаст це двері. Зараз я поруч із п'ятьма ветеранами постійно: дружба, молитва й час.",
      cards: [
        ["Госпіталі", "Жива присутність: вислухати, розділити біль, помолитися разом."],
        ["Подкаст «Без броні»", "Чесні розмови про людину, війну і віру. Без цинізму і без фальші."],
        ["Ретрити", "«Коло своїх» у горах, де можна видихнути серед побратимів."],
      ],
      notes: "Моя головна ціль у госпіталях: жива присутність. Справжня цінність у часі, який ми проводимо разом: уважно слухати, розділяти біль і молитися там, де це потрібно найбільше. Я хочу, щоб кожен поранений воїн відчував: його внутрішня боротьба важлива, і він у ній не один.",
    },
    s8: {
      tag: "ПОДКАСТ", title: "«Без броні»",
      body: "Простір, де ми говоримо чесно, але без цинізму. Я співведучий разом із Надією Калачовою. Подкаст створено разом з УБТС і місією «Україна для Христа».",
      eps: ["Роман Пікулик: віра на фронті", "Подружжя Москаликів: стосунки на відстані", "Пастор Віктор Гайдучок: коли біль особистий"],
      qr: "Усі 7 випусків: відео і текст",
      notes: "Ми зібрали всі 7 епізодів на окремій сторінці: відео, опис і повна текстова версія кожної розмови. Усі тексти також перекладені англійською, тож можна поділитися з друзями за кордоном. Відскануйте QR-код, щоб відкрити сторінку.",
    },
    s9: {
      tag: "РЕТРИТИ", title: "Безпечний простір",
      body: "Це «коло своїх», де ветерани можуть по-справжньому розслабитися. Відпочити від сірої буденності серед побратимів, які розуміють тебе без зайвих слів.",
      points: ["Психологічне розвантаження у горах", "Духовне відновлення та спільна молитва"],
      notes: "За цей час через наші ретрити пройшло близько ста учасників. Для багатьох це перший раз, коли вони можуть просто бути собою серед своїх.",
    },
    s10: {
      tag: "ІСТОРІЯ ДРУЖБИ", title: "Данік: шлях до відновлення",
      body: "Данік колишній військовополонений. Тяжкі травми він отримав у 19 років.",
      body2: "Сьогодні йому 23. Він веде активне життя і, завдяки Богу, має християнську спільноту навколо себе.",
      end: "Я вдячний за дружбу з ним.",
      notes: "Історія Даніка показує, що служіння ветеранам це не разові зустрічі, а дружба на роки.",
    },
    s11: {
      tag: "ЩЕ ДВІ ІСТОРІЇ", title: "Бути поруч",
      cards: [
        ["Пан Євген: дві години в темряві", "Танкіст, який втратив зір. Ми повели його в кіно з додатком, що озвучує екран, а самі одягли пов'язки на очі й дивилися разом.", "«Щоб побути поруч, треба на дві години увійти в темряву людини»"],
        ["Діана: пауза між ротаціями", "Ми записали з нею подкаст між ротаціями. Їй допомагають рідні поруч і чітка структура дня.", "Розділяти війну і мирне життя: це велика внутрішня робота"],
      ],
      notes: "Пан Євген три роки воював танкістом. Поруч розірвався снаряд: уламки в голові, довгі операції, і він втратив зір. На реабілітації він не міг усидіти в палаті, тож ми повели його в кіно. Діана розповіла, що допомагає їй не приносити війну додому: рідні поруч і чітка структура дня. Вміння розділяти війну і мирне життя це не байдужість, а велика внутрішня робота.",
    },
    s12: {
      tag: "КОМАНДА ПАРТНЕРІВ", title: "Як долучитися",
      verse: "«Жниво справді велике, та робітників мало; тож благайте Господаря жнива, щоб на жниво Своє Він робітників вислав»",
      ref: "Від Матвія 9:37-38",
      cards: [
        { h: "Молитва", lines: ["Моліться за ветеранів, за мене і нашу команду."] },
        { h: "Приват24 / Monobank", lines: ["IBAN:", "UA063052990000026004045007863", "Отримувач: Місія «Україна для Христа»", "Коментар до платежу: 5544"] },
      ],
      amounts: "Наприклад 500, 1000 або 2500 ₴ на місяць. Важлива регулярність, а не розмір.",
      notes: "Моє служіння повністю фінансується завдяки людям, які мене підтримують. Як і близько 19 000 співробітників CRU по світу, я збираю команду партнерів, які жертвують регулярно. Якщо ви бачите цінність у цьому служінні, я шукаю партнерів, які могли б підтримувати мене щомісячно або одноразовим щорічним внеском. Але найперше прошу молитися.",
    },
    s13: {
      title: "Дякую!",
      sub: "Якщо ця історія когось вам нагадала, просто напишіть мені, кого. Я зв'яжуся сам і скажу, що це ви порадили.",
      contacts: [["Телефон", "+380 97 605 89 65"], ["Email", "oleksandr.kyliushyk@cru.org"], ["Telegram", "t.me/+380976058965"]],
      qr: "Сайт і листи",
      notes: "Дякую за увагу. Відскануйте QR-код, щоб відкрити сайт: там молитовні листи щомісяця і всі способи зв'язатися зі мною.",
    },
  },
};

T.en = {
  file: "kyliushyk-military-ministry-en.pptx",
  footer: "Military Ministry · Oleksandr Kyliushyk",
  site: "https://aleksandrkilusik-blip.github.io/kyliushyk-news/en/",
  podcast: "https://aleksandrkilusik-blip.github.io/bez-broni/en/",
  s1: {
    tag: "MILITARY MINISTRY · UKRAINE FOR CHRIST",
    title: "Standing with those coming home from war",
    sub: "Oleksandr Kyliushyk · the spiritual home front for Ukraine's veterans",
    stats: [["100", "retreat participants"], ["7", "episodes of the “Without Armor” podcast"], ["8", "years in ministry"]],
    notes: "Hello. My name is Oleksandr Kyliushyk. I serve veterans with the military ministry of Ukraine for Christ (Cru). Today I'll share how I came to this work, what we do, and how you can be part of it.",
  },
  s2: {
    tag: "MY PATH", title: "From scout to missionary",
    steps: [
      ["Odesa, a student", "I came to Christ through a campus outreach called “Who Am I?”. It changed my whole life."],
      ["7 years with students", "I led “Who Am I?”, discipled students, and played baseball with the guys."],
      ["2022", "Mobilized. I served as a scout in an assault brigade."],
      ["Wounded", "On a combat mission I lost my leg. Now I serve veterans."],
    ],
    notes: "I came to Christ in Odesa as a student, through “Who Am I?”. A Cru staff member shared the Gospel with me. For the next seven years I served students in Odesa myself. Around twenty students went through “Who Am I?” with me. One of the first people I shared the Gospel with, Kostiantyn Shevchenko, now leads the student ministry in Odesa. Later I worked in sales. The full-scale invasion in 2022 changed everything: I was mobilized and served as a scout in an assault brigade. During one combat mission I was severely wounded and lost my leg.",
  },
  s3: {
    quote: "A veteran will hear another veteran faster than anyone else.",
    body: "In rehab, there was no one beside me who would simply listen. I saw the same in dozens of my brothers-in-arms. That's when I knew who I wanted to be for them: the person I was missing.",
    notes: "People were searching for meaning and community, and finding emptiness instead. That's why I joined the military ministry of Ukraine for Christ: to share the Gospel with veterans, people wounded in body and soul, but open to the truth. Only Christ can heal the deepest wounds.",
  },
  s4: {
    tag: "VISION", title: "War wounds the body and the soul. Only Christ brings true healing",
    cards: [
      ["WIN", "Bring the Gospel to veterans through relationships, testimony, and service."],
      ["BUILD", "Help them grow in faith and find meaning, peace, and stability."],
      ["SEND", "Inspire them to become light and examples of restoration in their communities."],
    ],
    notes: "Our vision has three steps: WIN, BUILD, SEND. First relationships and the Gospel. Then growth in faith. And finally veterans become a light in their own communities.",
  },
  s5: {
    tag: "WHY VETERANS?", title: "Reaching veterans with the hope of Christ",
    paras: [
      "Many veterans come home with pain, isolation, and an inner emptiness.",
      "The church can be the place where they find their Creator, feel accepted, and find a community that helps them come home.",
    ],
    stats: [["1.3 M", "veterans in Ukraine today"], ["up to 6 M", "after the war, with their families"]],
    notes: "Today Ukraine has more than 1.3 million veterans, many carrying deep wounds, seen and unseen. After the war that number could grow to 5 to 6 million. I know what it's like to come home wounded. That's what pulled me into this work: not a statistic, but faces I recognize, because I was one of them.",
  },
  s6: {
    tag: "OUR TEAM", title: "Building this ministry together",
    body: "Military Ministry is the veterans' outreach of Ukraine for Christ. Most of us have been through the war ourselves.",
    points: ["We run retreats", "We visit hospitals", "We support one another"],
    end: "I don't serve alone.",
    notes: "Military Ministry is the veterans' outreach of Ukraine for Christ. Most of us have been through the war ourselves. Together we run retreats, visit hospitals, and support one another.",
  },
  s7: {
    tag: "WHAT I DO", title: "How I serve",
    intro: "Retreats and the podcast are the doors in. Right now I walk closely with five veterans: friendship, prayer, and time.",
    cards: [
      ["Hospitals", "Simply being present: listening, sharing the pain, praying together."],
      ["“Without Armor”", "Honest talks about people, war, and faith. No cynicism, no pretending."],
      ["Retreats", "A “circle of our own” in the mountains, among brothers-in-arms."],
    ],
    notes: "My main goal in the hospitals is simply to be present. The real value of these visits is the time we spend together: time to truly listen, to share the pain, and to pray where it's needed most. I want every wounded soldier to know that what's happening inside him matters, and he's not alone in it.",
  },
  s8: {
    tag: "PODCAST", title: "“Without Armor”",
    body: "A space for honest talk, without cynicism. I co-host it with Nadiia Kalachova. It's made with the Ukrainian Baptist Theological Seminary and Ukraine for Christ.",
    eps: ["Roman Pikulyk: faith on the front line", "The Moskalyks: love across the distance", "Pastor Viktor Haiduchok: when the pain is personal"],
    qr: "All 7 episodes in English",
    notes: "The podcast is recorded in Ukrainian, but we turned every episode into a full written version and translated it into English. All 7 conversations are on one page. Scan the QR code to open it, and feel free to share it with your church or small group.",
  },
  s9: {
    tag: "RETREATS", title: "A safe space",
    body: "A “circle of our own” where veterans can truly let their guard down. A break from gray daily life, among brothers-in-arms who understand without many words.",
    points: ["Rest and recovery in the mountains", "Spiritual renewal and shared prayer"],
    notes: "About a hundred people have come through our retreats so far. For many, it's the first time they can simply be themselves among their own.",
  },
  s10: {
    tag: "A STORY OF FRIENDSHIP", title: "Danik: a path to recovery",
    body: "Danik is a former prisoner of war. He was badly injured at 19.",
    body2: "Today he's 23, living an active life, and by God's grace he has a Christian community around him.",
    end: "I'm grateful for his friendship.",
    notes: "Danik's story shows that serving veterans isn't about one-off meetings. It's friendship over years.",
  },
  s11: {
    tag: "TWO MORE STORIES", title: "Being there",
    cards: [
      ["Yevhen: two hours in the dark", "A tank crewman who lost his sight. We took him to the movies with an app that narrates the screen, and put on blindfolds to watch with him.", "“Sometimes you have to step into someone's darkness for two hours”"],
      ["Diana: a pause between rotations", "We recorded a podcast with her between rotations. Family close by and a clear daily routine help her.", "Keeping war and home apart is serious inner work"],
    ],
    notes: "Yevhen spent three years at war as a tank crewman. A shell exploded nearby: shrapnel in his head, long surgeries, and he lost his sight. During rehab he couldn't sit still in his room, so we took him to the movies. Diana told me what helps her keep from bringing the war home: family close by and a clear structure to her days. Learning to separate war from peacetime life isn't indifference. It's serious inner work.",
  },
  s12: {
    tag: "A TEAM OF PARTNERS", title: "How to get involved",
    verse: "“The harvest truly is plenteous, but the labourers are few; pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.”",
    ref: "Matthew 9:37-38",
    cards: [
      { h: "Pray", lines: ["Pray for veterans, for me, and for our team."] },
      { h: "Give via Cru.org", lines: ["US gifts are tax-deductible:", "give.cru.org/1315771"], url: "https://give.cru.org/1315771?modal=give-gift&d=1315771" },
      { h: "Give from Canada", lines: ["Power to Change:", "p2c.com/donate", "Account number: 200211"], url: "https://p2c.com/donate" },
    ],
    amounts: "For example $50, $100, or $250 a month. Consistency matters more than size.",
    notes: "My ministry is fully funded by people who support me. Like about 19,000 Cru staff around the world, I build a team of partners who give regularly. If you see value in this ministry, I'm looking for partners who can support me monthly, or with a one-time annual gift. But first of all, please pray.",
  },
  s13: {
    title: "Thank you!",
    sub: "If this story reminded you of someone, just tell me who. I'll reach out myself and let them know you pointed me their way.",
    contacts: [["Phone", "+380 97 605 89 65"], ["Email", "oleksandr.kyliushyk@cru.org"], ["Telegram", "t.me/+380976058965"]],
    qr: "Website and letters",
    notes: "Thank you. Scan the QR code to open my website: monthly prayer letters and every way to reach me.",
  },
};

const tb = (o) => Object.assign({ isTextBox: true, fontFace: FONT, margin: 0, valign: "top" }, o);
const shadow = () => ({ type: "outer", color: "000000", blur: 8, offset: 2, angle: 90, opacity: 0.12 });

// Crops a photo to the exact shape of its slot (no stretching), keeping the
// point (fx, fy) in view: 0..1 from left/top. Honors phone EXIF rotation.
async function photo(s, file, x, y, w, h, fx = 0.5, fy = 0.5) {
  const { data, info } = await sharp(img(file)).rotate().toBuffer({ resolveWithObject: true });
  const iw = info.width, ih = info.height, want = w / h;
  let cw = iw, ch = ih;
  if (iw / ih > want) cw = Math.round(ih * want); else ch = Math.round(iw / want);
  const left = Math.round(Math.min(Math.max(fx * iw - cw / 2, 0), iw - cw));
  const top = Math.round(Math.min(Math.max(fy * ih - ch / 2, 0), ih - ch));
  const out = await sharp(data).extract({ left, top, width: cw, height: ch })
    .resize({ width: Math.min(cw, Math.round(w * 200)), withoutEnlargement: true })
    .jpeg({ quality: 84 }).toBuffer();
  s.addImage({ data: "image/jpeg;base64," + out.toString("base64"), x, y, w, h, altText: file });
}

async function qr(url) {
  return QRCode.toDataURL(url, { margin: 1, width: 600, color: { dark: "#0F172A", light: "#FFFFFF" } });
}

function tag(s, text, x, y, color) {
  s.addText(text, tb({ x, y, w: 7, h: 0.3, fontSize: 13, bold: true, color: color || GOLD, charSpacing: 3 }));
}
function title(s, text, x, y, w, color, size) {
  s.addText(text, tb({ x, y, w, h: 1.4, fontSize: size || 38, bold: true, color: color || NAVY, valign: "top" }));
}

async function build(lang) {
  const L = T[lang];
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = lang === "uk" ? "Олександр Килюшик" : "Oleksandr Kyliushyk";
  pres.title = "Military Ministry";
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

  const footer = (color) => ({
    text: { text: L.footer, options: { x: 0.6, y: H - 0.5, w: 6, h: 0.3, fontFace: FONT, fontSize: 10, color } },
  });
  pres.defineSlideMaster({ title: "LIGHT", background: { color: WHITE },
    objects: [footer("94A3B8")], slideNumber: { x: W - 1.1, y: H - 0.5, w: 0.5, h: 0.3, fontFace: FONT, fontSize: 10, color: "94A3B8", align: "right" } });
  pres.defineSlideMaster({ title: "DARK", background: { color: NAVY },
    objects: [footer("94A3B8")], slideNumber: { x: W - 1.1, y: H - 0.5, w: 0.5, h: 0.3, fontFace: FONT, fontSize: 10, color: "94A3B8", align: "right" } });
  pres.defineSlideMaster({ title: "GOLD", background: { color: GOLD },
    objects: [footer(NAVY)], slideNumber: { x: W - 1.1, y: H - 0.5, w: 0.5, h: 0.3, fontFace: FONT, fontSize: 10, color: NAVY, align: "right" } });
  pres.defineSlideMaster({ title: "PLAIN", background: { color: NAVY } });

  // 1. Title
  {
    const d = L.s1, s = pres.addSlide({ masterName: "PLAIN" });
    await photo(s, "4683B5B9-497F-4A8A-8B8E-1BE9BA48C0FD_1_105_c.jpeg", 0, 0, W, H, 0.5, 0.55);
    s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: W, h: H, fill: { color: NAVY, transparency: 22 }, line: { type: "none" } });
    // logo file is 1828x1445, so keep that shape
    s.addShape(pres.ShapeType.roundRect, { x: 0.8, y: 0.45, w: 1.5, h: 1.25, rectRadius: 0.12, fill: { color: WHITE }, line: { type: "none" } });
    s.addImage({ path: img("MM_CruBlue_2020_RGB.png"), x: 0.9, y: 0.53, w: 1.3, h: 1.3 * 1445 / 1828 });
    tag(s, d.tag, 0.8, 1.95, GOLDL);
    s.addText(d.title, tb({ x: 0.8, y: 2.35, w: 10.5, h: 2.2, fontSize: 54, bold: true, color: WHITE }));
    s.addText(d.sub, tb({ x: 0.8, y: 4.55, w: 10.5, h: 0.5, fontSize: 20, color: MUTEDD }));
    d.stats.forEach(([n, l], i) => {
      const x = 0.8 + i * 3.6;
      s.addText(n, tb({ x, y: 5.55, w: 3.3, h: 0.8, fontSize: 44, bold: true, color: GOLDL }));
      s.addText(l, tb({ x, y: 6.35, w: 3.3, h: 0.6, fontSize: 14, color: WHITE }));
    });
    s.addNotes(d.notes);
  }

  // 2. My path
  {
    const d = L.s2, s = pres.addSlide({ masterName: "LIGHT" });
    await photo(s, "IMG_0278_Original.jpeg", 0, 0, 4.6, H, 0.5, 0.35);
    tag(s, d.tag, 5.3, 0.6);
    s.addText(d.title, tb({ x: 5.3, y: 0.95, w: 7.4, h: 0.75, fontSize: 32, bold: true, color: NAVY, fit: "shrink" }));
    d.steps.forEach(([h, t], i) => {
      const y = 2.15 + i * 1.18;
      s.addShape(pres.ShapeType.ellipse, { x: 5.3, y, w: 0.55, h: 0.55, fill: { color: GOLD }, line: { type: "none" } });
      s.addText(String(i + 1), tb({ x: 5.3, y, w: 0.55, h: 0.55, fontSize: 18, bold: true, color: NAVY, align: "center", valign: "middle" }));
      s.addText(h, tb({ x: 6.1, y: y - 0.02, w: 6.6, h: 0.4, fontSize: 19, bold: true, color: NAVY }));
      s.addText(t, tb({ x: 6.1, y: y + 0.38, w: 6.6, h: 0.75, fontSize: 15, color: MUTED }));
    });
    s.addNotes(d.notes);
  }

  // 3. Statement
  {
    const d = L.s3, s = pres.addSlide({ masterName: "DARK" });
    await photo(s, "path-3.jpg", W - 4.8, 0, 4.8, H, 0.5, 0.5);
    s.addText("“", tb({ x: 0.8, y: 0.6, w: 1.5, h: 1.4, fontSize: 120, bold: true, color: GOLD }));
    s.addText(d.quote, tb({ x: 0.8, y: 1.9, w: 7.1, h: 2.4, fontSize: 40, bold: true, color: WHITE }));
    s.addText(d.body, tb({ x: 0.8, y: 4.5, w: 7.0, h: 1.8, fontSize: 18, color: MUTEDD, lineSpacingMultiple: 1.2 }));
    s.addNotes(d.notes);
  }

  // 4. Vision
  {
    const d = L.s4, s = pres.addSlide({ masterName: "GOLD" });
    tag(s, d.tag, 0.8, 0.65, NAVY);
    s.addText(d.title, tb({ x: 0.8, y: 1.05, w: 11.7, h: 1.6, fontSize: 34, bold: true, color: NAVY }));
    d.cards.forEach(([h, t], i) => {
      const x = 0.8 + i * 3.97, y = 3.05, w = 3.67;
      s.addShape(pres.ShapeType.roundRect, { x, y, w, h: 3.3, rectRadius: 0.15, fill: { color: WHITE }, line: { type: "none" }, shadow: shadow() });
      s.addText(h, tb({ x: x + 0.4, y: y + 0.4, w: w - 0.8, h: 0.8, fontSize: 36, bold: true, color: GOLD, charSpacing: 2 }));
      s.addText(t, tb({ x: x + 0.4, y: y + 1.35, w: w - 0.8, h: 1.7, fontSize: 17, color: NAVY, lineSpacingMultiple: 1.15 }));
    });
    s.addNotes(d.notes);
  }

  // 5. Why veterans
  {
    const d = L.s5, s = pres.addSlide({ masterName: "LIGHT" });
    tag(s, d.tag, 0.8, 0.65);
    title(s, d.title, 0.8, 1.0, 6.6);
    s.addText(d.paras.map((p, i) => ({ text: p, options: { breakLine: i < d.paras.length - 1, paraSpaceAfter: 14 } })),
      tb({ x: 0.8, y: 2.7, w: 6.4, h: 3.2, fontSize: 18, color: MUTED, lineSpacingMultiple: 1.2 }));
    d.stats.forEach(([n, l], i) => {
      const y = 0.9 + i * 2.95;
      s.addShape(pres.ShapeType.roundRect, { x: 8.0, y, w: 4.55, h: 2.65, rectRadius: 0.15, fill: { color: i ? GOLD : NAVY }, line: { type: "none" } });
      s.addText(n, tb({ x: 8.4, y: y + 0.45, w: 3.9, h: 1.1, fontSize: 54, bold: true, color: i ? NAVY : GOLDL }));
      s.addText(l, tb({ x: 8.4, y: y + 1.6, w: 3.9, h: 0.8, fontSize: 17, color: i ? NAVY : WHITE }));
    });
    s.addNotes(d.notes);
  }

  // 6. Team
  {
    const d = L.s6, s = pres.addSlide({ masterName: "DARK" });
    // wide group photo: show it whole (3:2) instead of cutting people off the sides
    await photo(s, "team-2026.jpg", 0.6, 0.9, 7.2, 4.8, 0.5, 0.5);
    s.addText(d.end, tb({ x: 0.6, y: 5.95, w: 7.2, h: 0.5, fontSize: 18, bold: true, italic: true, color: GOLDL }));
    tag(s, d.tag, 8.35, 0.9, GOLDL);
    title(s, d.title, 8.35, 1.25, 4.4, WHITE, 32);
    s.addText(d.body, tb({ x: 8.35, y: 2.65, w: 4.4, h: 1.6, fontSize: 16, color: MUTEDD, lineSpacingMultiple: 1.2 }));
    d.points.forEach((p, i) => {
      const y = 4.4 + i * 0.6;
      s.addShape(pres.ShapeType.ellipse, { x: 8.35, y: y + 0.1, w: 0.18, h: 0.18, fill: { color: GOLDL }, line: { type: "none" } });
      s.addText(p, tb({ x: 8.7, y, w: 4.1, h: 0.4, fontSize: 17, color: WHITE }));
    });
    s.addNotes(d.notes);
  }

  // 7. How I serve
  {
    const d = L.s7, s = pres.addSlide({ masterName: "LIGHT" });
    tag(s, d.tag, 0.8, 0.55);
    s.addText(d.title, tb({ x: 0.8, y: 0.9, w: 5, h: 0.8, fontSize: 38, bold: true, color: NAVY }));
    s.addText(d.intro, tb({ x: 0.8, y: 1.75, w: 11.7, h: 0.8, fontSize: 17, color: MUTED }));
    const photos = [["5ED39F71-2AED-47D8-98A6-AE03BF842819_1_105_c.jpeg", 0.5, 0.55], ["presentation/podcast-poster.jpg", 0.45, 0.5], ["164156B7-78EF-4C23-BE67-767E3FCDEF54_1_105_c.jpeg", 0.5, 0.72]];
    for (let i = 0; i < d.cards.length; i++) {
      const [h, t] = d.cards[i], [f, fx, fy] = photos[i];
      const x = 0.8 + i * 3.97, y = 2.7, w = 3.67;
      s.addShape(pres.ShapeType.rect, { x, y, w, h: 4.1, fill: { color: "F8FAFC" }, line: { color: LINE, width: 1 } });
      await photo(s, f, x, y, w, 2.35, fx, fy);
      s.addText(h, tb({ x: x + 0.3, y: y + 2.55, w: w - 0.6, h: 0.45, fontSize: 19, bold: true, color: NAVY }));
      s.addText(t, tb({ x: x + 0.3, y: y + 3.05, w: w - 0.6, h: 1.1, fontSize: 15, color: MUTED }));
    }
    s.addNotes(d.notes);
  }

  // 8. Podcast
  {
    const d = L.s8, s = pres.addSlide({ masterName: "DARK" });
    // 16:9 poster shown whole in the right column, QR under it
    await photo(s, "presentation/podcast-poster.jpg", 6.85, 0.75, 5.7, 5.7 * 9 / 16, 0.5, 0.5);
    tag(s, d.tag, 0.8, 0.65, GOLDL);
    title(s, d.title, 0.8, 1.0, 5.7, WHITE, 40);
    s.addText(d.body, tb({ x: 0.8, y: 1.95, w: 5.6, h: 1.7, fontSize: 16, color: MUTEDD, lineSpacingMultiple: 1.15 }));
    d.eps.forEach((e, i) => {
      const y = 3.85 + i * 0.68;
      s.addShape(pres.ShapeType.roundRect, { x: 0.8, y, w: 5.6, h: 0.52, rectRadius: 0.26, fill: { color: NAVY2 }, line: { color: "334155", width: 1 } });
      s.addText(e, tb({ x: 1.05, y, w: 5.2, h: 0.52, fontSize: 14, color: WHITE, valign: "middle" }));
    });
    s.addText(L.podcast.replace("https://", ""), tb({ x: 0.8, y: 6.0, w: 5.6, h: 0.35, fontSize: 12, color: "94A3B8", hyperlink: { url: L.podcast } }));
    s.addShape(pres.ShapeType.roundRect, { x: 6.85, y: 4.2, w: 2.2, h: 2.2, rectRadius: 0.1, fill: { color: WHITE }, line: { type: "none" } });
    s.addImage({ data: await qr(L.podcast), x: 6.95, y: 4.3, w: 2.0, h: 2.0 });
    s.addText(d.qr, tb({ x: 9.35, y: 4.3, w: 3.2, h: 1.2, fontSize: 18, color: GOLDL, bold: true, valign: "top" }));
    s.addNotes(d.notes);
  }

  // 9. Retreats
  {
    const d = L.s9, s = pres.addSlide({ masterName: "LIGHT" });
    tag(s, d.tag, 0.8, 0.65);
    title(s, d.title, 0.8, 1.0, 5.4);
    s.addText(d.body, tb({ x: 0.8, y: 1.95, w: 5.2, h: 2.2, fontSize: 17, color: MUTED, lineSpacingMultiple: 1.2 }));
    d.points.forEach((p, i) => {
      const y = 4.35 + i * 0.85;
      s.addShape(pres.ShapeType.roundRect, { x: 0.8, y, w: 5.2, h: 0.65, rectRadius: 0.12, fill: { color: PALE }, line: { type: "none" } });
      s.addText(p, tb({ x: 1.05, y, w: 4.8, h: 0.65, fontSize: 15, bold: true, color: NAVY, valign: "middle" }));
    });
    await photo(s, "retrit2.jpeg", 6.6, 0.6, 6.1, 3.4, 0.5, 0.42);
    await photo(s, "mounting.jpeg", 6.6, 4.2, 2.95, 2.55, 0.5, 0.55);
    await photo(s, "retreat-house.jpeg", 9.75, 4.2, 2.95, 2.55, 0.5, 0.62);
    s.addNotes(d.notes);
  }

  // 10. Danik
  {
    const d = L.s10, s = pres.addSlide({ masterName: "DARK" });
    await photo(s, "3452AB0C-ED9F-415C-AC0F-3770C44428FD_1_105_c.jpeg", 0, 0, 6.6, H, 0.5, 0.5);
    tag(s, d.tag, 7.2, 1.0, GOLDL);
    title(s, d.title, 7.2, 1.35, 5.5, WHITE, 36);
    s.addText(d.body, tb({ x: 7.2, y: 2.95, w: 5.4, h: 1.0, fontSize: 18, color: MUTEDD, lineSpacingMultiple: 1.2 }));
    s.addText(d.body2, tb({ x: 7.2, y: 4.0, w: 5.4, h: 1.4, fontSize: 18, color: MUTEDD, lineSpacingMultiple: 1.2 }));
    s.addText(d.end, tb({ x: 7.2, y: 5.6, w: 5.4, h: 0.6, fontSize: 20, bold: true, italic: true, color: GOLDL }));
    s.addNotes(d.notes);
  }

  // 11. Two stories
  {
    const d = L.s11, s = pres.addSlide({ masterName: "LIGHT" });
    tag(s, d.tag, 0.8, 0.55);
    s.addText(d.title, tb({ x: 0.8, y: 0.9, w: 8, h: 0.8, fontSize: 38, bold: true, color: NAVY }));
    // photo across the top of each card, story text underneath
    const photos = [["yevhen.jpeg", 0.5, 0.6], ["diana.jpeg", 0.5, 0.42]];
    for (let i = 0; i < d.cards.length; i++) {
      const [h, t, q] = d.cards[i], [f, fx, fy] = photos[i];
      const x = 0.8 + i * 6.0, y = 1.85, w = 5.7;
      s.addShape(pres.ShapeType.rect, { x, y, w, h: 5.0, fill: { color: "F8FAFC" }, line: { color: LINE, width: 1 } });
      await photo(s, f, x, y, w, 2.35, fx, fy);
      s.addText(h, tb({ x: x + 0.3, y: y + 2.5, w: w - 0.6, h: 0.4, fontSize: 18, bold: true, color: NAVY }));
      s.addText(t, tb({ x: x + 0.3, y: y + 2.95, w: w - 0.6, h: 1.15, fontSize: 14, color: MUTED }));
      s.addText(q, tb({ x: x + 0.3, y: y + 4.15, w: w - 0.6, h: 0.7, fontSize: 14, italic: true, bold: true, color: GOLD }));
    }
    s.addNotes(d.notes);
  }

  // 12. Get involved
  {
    const d = L.s12, s = pres.addSlide({ masterName: "DARK" });
    tag(s, d.tag, 0.8, 0.55, GOLDL);
    s.addText(d.title, tb({ x: 0.8, y: 0.9, w: 11, h: 0.8, fontSize: 38, bold: true, color: WHITE }));
    s.addText([{ text: d.verse, options: { italic: true, breakLine: true } }, { text: d.ref, options: { color: GOLDL, bold: true, fontSize: 13 } }],
      tb({ x: 0.8, y: 1.8, w: 11.7, h: 1.05, fontSize: 15, color: MUTEDD }));
    const n = d.cards.length, gap = 0.3, cw = (11.7 - gap * (n - 1)) / n;
    d.cards.forEach((c, i) => {
      const x = 0.8 + i * (cw + gap), y = 3.1, w = cw;
      s.addShape(pres.ShapeType.roundRect, { x, y, w, h: 2.6, rectRadius: 0.12, fill: { color: NAVY2 }, line: { color: "334155", width: 1 } });
      s.addText(c.h, tb({ x: x + 0.3, y: y + 0.3, w: w - 0.6, h: 0.45, fontSize: 20, bold: true, color: GOLDL }));
      s.addText(c.lines.map((l, j) => {
        const big = /^UA\d|^give\.|^p2c\.|200211$|5544$/.test(l);
        const o = { breakLine: j < c.lines.length - 1, paraSpaceAfter: 4 };
        if (big) { o.bold = true; o.color = WHITE; }
        if (c.url && /^give\.|^p2c\./.test(l)) o.hyperlink = { url: c.url };
        return { text: l, options: o };
      }), tb({ x: x + 0.3, y: y + 0.85, w: w - 0.6, h: 1.6, fontSize: 15, color: MUTEDD }));
    });
    s.addText(d.amounts, tb({ x: 0.8, y: 6.0, w: 11.7, h: 0.4, fontSize: 15, color: "94A3B8" }));
    s.addNotes(d.notes);
  }

  // 13. Thank you
  {
    const d = L.s13, s = pres.addSlide({ masterName: "PLAIN" });
    await photo(s, "2026-09-group.jpg", 0, 0, W, H, 0.5, 0.5);
    s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: W, h: H, fill: { color: NAVY, transparency: 18 }, line: { type: "none" } });
    s.addText(d.title, tb({ x: 0.8, y: 0.9, w: 8, h: 1.2, fontSize: 60, bold: true, color: WHITE }));
    s.addText(d.sub, tb({ x: 0.8, y: 2.25, w: 7.6, h: 1.4, fontSize: 20, color: MUTEDD, lineSpacingMultiple: 1.2 }));
    d.contacts.forEach(([k, v], i) => {
      const y = 4.0 + i * 0.78;
      s.addText(k, tb({ x: 0.8, y, w: 2, h: 0.35, fontSize: 12, bold: true, color: GOLDL, charSpacing: 2 }));
      s.addText(v, tb({ x: 0.8, y: y + 0.3, w: 7, h: 0.4, fontSize: 20, bold: true, color: WHITE }));
    });
    s.addShape(pres.ShapeType.roundRect, { x: 9.6, y: 3.3, w: 2.9, h: 2.9, rectRadius: 0.12, fill: { color: WHITE }, line: { type: "none" } });
    s.addImage({ data: await qr(L.site), x: 9.75, y: 3.45, w: 2.6, h: 2.6 });
    s.addText(d.qr, tb({ x: 9.6, y: 6.3, w: 2.9, h: 0.4, fontSize: 14, bold: true, color: GOLDL, align: "center" }));
    s.addNotes(d.notes);
  }

  const file = path.join(OUT, L.file);
  await pres.writeFile({ fileName: file, compression: true });
  console.log("wrote", file);
}

(async () => {
  require("fs").mkdirSync(OUT, { recursive: true });
  for (const l of process.argv.slice(2).length ? process.argv.slice(2) : ["uk", "en"]) await build(l);
})();
