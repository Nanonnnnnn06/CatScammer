/* Cat Scammer — game logic */

/* Pieces cut from the designs (backgrounds rebuilt behind them). */
const ASSETS = {
  cover_base: "images/cover_base.webp",
  cover_cat_dizzy: "images/cover_cat_dizzy.webp",
  cover_cat_happy: "images/cover_cat_happy.webp",
  cover_cat_police: "images/cover_cat_police.webp",
  cover_logo: "images/cover_logo.webp",
  cover_paw1: "images/cover_paw1.webp",
  cover_paw2: "images/cover_paw2.webp",
  cover_paw3: "images/cover_paw3.webp",
  cover_paw4: "images/cover_paw4.webp",
  cover_paw_yellow: "images/cover_paw_yellow.webp",
  cover_star: "images/cover_star.webp",
  cover_start: "images/cover_start.webp",
  cover_subtitle: "images/cover_subtitle.webp",
  intro_base: "images/intro_base.webp",
  intro_next: "images/intro_next.webp",
  intro_text: "images/intro_text.webp",
  r10_base: "images/r10_base.webp",
  r10_cat: "images/r10_cat.webp",
  r30_base: "images/r30_base.webp",
  r30_cat: "images/r30_cat.webp",
  r50_base: "images/r50_base.webp",
  r50_cat: "images/r50_cat.webp",
  r75_base: "images/r75_base.webp",
  r75_cat: "images/r75_cat.webp",
};

/* Where each piece sits on the 960×1706 design grid: [x, y, width, height] */
const LAYOUT = {
  "cover": {
    "logo": [
      56,
      88,
      778,
      342
    ],
    "subtitle": [
      243,
      460,
      509,
      143
    ],
    "cat_police": [
      107,
      655,
      328,
      341
    ],
    "cat_happy": [
      601,
      768,
      291,
      305
    ],
    "star": [
      41,
      993,
      107,
      104
    ],
    "start": [
      319,
      1025,
      321,
      142
    ],
    "paw_yellow": [
      788,
      1105,
      118,
      102
    ],
    "cat_dizzy": [
      124,
      1162,
      339,
      350
    ],
    "paw1": [
      579,
      102,
      91,
      81
    ],
    "paw2": [
      677,
      67,
      90,
      84
    ],
    "paw3": [
      697,
      0,
      91,
      59
    ],
    "paw4": [
      815,
      0,
      85,
      50
    ]
  },
  "intro": {
    "text": [
      88,
      668,
      816,
      432
    ],
    "bands": [
      [
        676,
        726,
        126,
        864
      ],
      [
        726,
        772,
        109,
        883
      ],
      [
        772,
        832,
        143,
        851
      ],
      [
        852,
        902,
        122,
        860
      ],
      [
        902,
        948,
        125,
        858
      ],
      [
        948,
        993,
        275,
        686
      ],
      [
        993,
        1040,
        201,
        782
      ],
      [
        1040,
        1098,
        256,
        726
      ]
    ],
    "next": [
      318,
      1156,
      322,
      142
    ]
  },
  "result": {
    "r10": [
      123,
      570,
      288,
      347
    ],
    "r30": [
      123,
      570,
      288,
      347
    ],
    "r50": [
      123,
      570,
      288,
      347
    ],
    "r75": [
      123,
      570,
      288,
      347
    ]
  }
};

/* =========================================================
   QUIZ DATA — add more questions here.
   Each option's `score`: 2 = high awareness, 1 = moderate, 0 = low.
   ========================================================= */
const quizData = [
  {
    category: "หมวดที่ 1: AI Scam & Deepfake",
    scenario: "คุณได้รับสายโทรศัพท์ที่มีเสียงเหมือนคนในครอบครัวเป๊ะๆ โทรมาขอให้โอนเงินด่วน หรือเห็นคลิปคนดังพูดเรื่องเสียหายโดยไม่ทราบแหล่งที่มา คุณจะรับมืออย่างไร?",
    options: [
      { text: "ตกใจและรีบโอนเงินทันที เพราะเสียงเหมือนคนในครอบครัวมาก", score: 0 },
      { text: "หยุดตั้งสติ วางสายแล้วโทรกลับเบอร์เดิมของคนในครอบครัวเพื่อเช็กความจริง รวมถึงตรวจสอบแหล่งที่มาของคลิปก่อนเชื่อ", score: 2 },
      { text: "แชร์คลิปให้เพื่อนๆ ดูเพื่อถามความเห็น โดยยังไม่ตรวจสอบ", score: 1 }
    ]
  },
  {
    category: "หมวดที่ 2: Online Scam & Phishing",
    scenario: "มีคนทักมาในไอจีชวนเป็นตัวแทนจำหน่ายสินค้า บอกว่าต้องซื้อสินค้าเขาก่อนจำนวน 2,000 บาท และส่งลิงก์ให้กดเข้าไปสมัคร คุณจะกดเข้าไปหรือไม่?",
    options: [
      { text: "กดเข้าไปดูรายละเอียดทันที เผื่อเป็นโอกาสหารายได้เสริม", score: 0 },
      { text: "ไม่กดลิงก์เด็ดขาด เพราะเสี่ยงเป็นมิจฉาชีพดูดข้อมูลหรือหลอกโอนเงิน และบล็อก/รายงานบัญชีนั้น", score: 2 },
      { text: "ทักแชทไปขอดูรีวิวก่อน แต่ยังลังเลว่าจะกดลิงก์ดีไหม", score: 1 }
    ]
  },
  {
    category: "หมวดที่ 3: AI Ethics & Academic Integrity",
    scenario: "ถ้าเพื่อนได้รับโจทย์ทำรายงานกลุ่ม แล้วเพื่อนของคุณคัดลอกเนื้อหาทั้งหมดมาจาก ChatGPT โดยไม่ได้ตรวจสอบความถูกต้องเลย คุณจะทำยังไง?",
    options: [
      { text: "ตักเตือนเพื่อน อธิบายถึงข้อผิดพลาดของ AI (Hallucination) และชวนกันตรวจสอบข้อมูลและเรียบเรียงใหม่", score: 2 },
      { text: "ไม่ได้ว่าอะไรเพื่อน แต่แอบไปตรวจสอบและแก้เฉพาะส่วนที่ตัวเองรับผิดชอบ", score: 1 },
      { text: "ปล่อยผ่าน ถือว่างานเสร็จไวดี ไม่ต้องเหนื่อยทำเอง", score: 0 }
    ]
  },
  {
    category: "หมวดที่ 4: Deepfake Audio & Media Literacy",
    scenario: "คุณได้ยินคลิปเสียงที่นักร้องที่คุณชื่นชอบร้องเพลง แต่เป็นเนื้อหา 18+ ที่ดูไม่เหมาะสม คุณจะคิดยังไง?",
    options: [
      { text: "เชื่อทันทีและรู้สึกผิดหวังกับตัวนักร้องมาก", score: 0 },
      { text: "รู้สึกแปลกๆ ว่าอาจไม่จริง แต่ก็ไม่ได้ตรวจสอบต่อ ฟังผ่านๆ แล้วปล่อยไป", score: 1 },
      { text: "ไม่เชื่อทันที และไปหาข้อมูลตรวจสอบให้แน่ใจก่อน เพราะอาจเป็นเสียงที่ถูกสร้างด้วย AI (AI Voice Cloning)", score: 2 }
    ]
  },
  {
    category: "หมวดที่ 5: Deepfake Image & Critical Thinking",
    scenario: "คุณเห็นภาพถ่ายของเพื่อนกำลังโกงข้อสอบถูกส่งต่อมา คุณจะทำอย่างไร?",
    options: [
      { text: "ยังไม่โกรธเพื่อน แต่ส่งรูปต่อให้คนอื่นดูเพื่อถามว่าจริงไหม", score: 1 },
      { text: "เชื่อรูปภาพนั้นทันทีและโกรธเพื่อนมาก", score: 0 },
      { text: "ยังไม่ปักใจเชื่อ เพราะภาพอาจถูกตัดต่อหรือสร้างด้วย AI และเดินไปถามความจริงจากเพื่อนตรงๆ", score: 2 }
    ]
  },
  {
    category: "หมวดที่ 6: Deepfake Scam & Investment Fraud",
    scenario: "คุณเลื่อนฟีดโซเชียลมีเดียแล้วเจอคลิปนักแสดงและผู้ประกาศข่าวชื่อดังพูดแนะนำแพลตฟอร์มเทรดคริปโตที่อ้างว่าให้ผลตอบแทนสูง พร้อมแปะลิงก์ให้กดสมัครและกรอกข้อมูลส่วนตัว แต่เมื่อสังเกตดีๆ จะพบว่าปากขยับไม่ค่อยตรงและบัญชีไม่ได้รับการยืนยัน คุณจะทำยังไง?",
    options: [
      { text: "กดลิงก์เข้าไปสมัครทดลองใช้ก่อน โดยยังไม่โอนเงิน เพื่อดูว่าระบบน่าเชื่อถือแค่ไหน", score: 0 },
      { text: "ปิดโพสต์และค้นหาข้อมูลจากช่องทางอย่างเป็นทางการของคนดังคนนั้นหรือหน่วยงานที่เกี่ยวข้องโดยตรง เพราะคลิปอาจถูกตัดต่อหรือใช้ AI ปลอมแปลงขึ้นมา", score: 2 },
      { text: "แชร์คลิปลงกลุ่มเพื่อนทันทีเพื่อเตือนหรือชวนกันดูว่าคนดังคนนี้กำลังทำอะไรอยู่", score: 1 }
    ]
  },
  {
    category: "หมวดที่ 7: SMS Phishing (Smishing)",
    scenario: "คุณได้รับข้อความจากบุคคลที่ไม่รู้จักผ่านทางโทรศัพท์ โดยแจ้งว่าคุณเป็นผู้โชคดีได้รับรางวัลใหญ่จากโครงการหนึ่ง พร้อมขอให้กดลิงก์เพื่อกรอกข้อมูลส่วนตัวและยืนยันสิทธิ์ คุณควรทำอย่างไร?",
    options: [
      { text: "กดลิงก์และกรอกข้อมูลทันที เพราะกลัวว่าจะพลาดโอกาสได้รับรางวัล", score: 0 },
      { text: "ไม่กดลิงก์ ไม่ให้ข้อมูลส่วนตัว และตรวจสอบข้อมูลจากเว็บไซต์หรือช่องทางทางการของโครงการก่อน", score: 2 },
      { text: "ตอบกลับไปเพื่อสอบถามรายละเอียดเพิ่มเติม และส่งเบอร์โทรศัพท์ให้ผู้ส่งตรวจสอบสิทธิ์", score: 1 }
    ]
  },
  {
    category: "หมวดที่ 8: AI & Personal Data Privacy",
    scenario: "การอัปโหลดรูปตัวเองเข้า AI เพื่อตัดต่อให้อยู่ในชุดนิสิต/นักศึกษา เพื่อสร้างแรงบันดาลใจในการเข้ามหาวิทยาลัย คุณคิดว่าอย่างไร?",
    options: [
      { text: "เป็นเรื่องปกติมากเวอร์ เป็นการสร้างแรงบันดาลใจให้ตัวเอง และช่วยเพิ่มไฟในการสอบเข้ามหาวิทยาลัย #swudiwaa", score: 0 },
      { text: "เป็นเรื่องที่ทำได้ แต่น่ากลัวแอบน้า เพราะเป็นการนำรูปภาพส่วนตัวเข้าสู่ระบบ AI", score: 2 },
      { text: "แปลกๆ ไปหน่อย ตั้งใจอ่านหนังสือให้ได้มาเป็นนิสิต/นักศึกษาจริงๆ เลยดีกว่า", score: 1 }
    ]
  },
  {
    category: "หมวดที่ 9: Deepfake & Cyberbullying",
    scenario: "คุณกำลังใช้งานโซเชียลมีเดียและพบคลิปวิดีโอที่ใช้ AI สร้าง Deepfake โดยนำใบหน้าของเพื่อนมาใส่ในเหตุการณ์ที่ไม่เหมาะสม คลิปดังกล่าวกำลังได้รับความสนใจและมีผู้คนเข้ามาแสดงความคิดเห็นเป็นจำนวนมาก เพื่อนหลายคนเริ่มส่งคลิปต่อกันในกลุ่มแชต และบางคนมองว่าเป็นเรื่องตลก แต่คุณทราบดีว่าคลิปดังกล่าวไม่ใช่เหตุการณ์จริง และอาจส่งผลกระทบต่อชื่อเสียง ความรู้สึก และความสัมพันธ์ของเพื่อน คุณจะตัดสินใจอย่างไร?",
    options: [
      { text: "ส่งคลิปให้เพื่อนสนิทดูเพื่อสอบถามความคิดเห็นก่อน เพราะต้องการตรวจสอบว่าคลิปดังกล่าวเป็นเรื่องจริงหรือไม่", score: 0 },
      { text: "แสดงความคิดเห็นใต้คลิปเพื่อชี้แจงว่าเป็นภาพที่สร้างจาก AI แม้จะยังไม่ทราบว่าใครเป็นผู้สร้างคลิป", score: 1 },
      { text: "ไม่ส่งต่อหรือเผยแพร่คลิปเพิ่มเติม เก็บหลักฐานที่จำเป็น และแจ้งแพลตฟอร์มหรือผู้เกี่ยวข้องเพื่อรายงานเนื้อหาที่ละเมิดสิทธิของเพื่อน", score: 2 }
    ]
  },
  {
    category: "หมวดที่ 10: AI Hallucination & Health Info",
    scenario: "คุณมีอาการป่วยเล็กน้อยจึงลองถาม AI ว่าอาการดังกล่าวเกิดจากอะไร AI ตอบกลับมาพร้อมระบุชื่อโรค สาเหตุ และวิธีรักษาและชื่อยารักษาโรคอย่างละเอียด แต่ไม่ได้แสดงแหล่งอ้างอิงที่น่าเชื่อถือ คุณจะทำอย่างไร?",
    options: [
      { text: "เชื่อคำตอบของ AI เพราะอธิบายได้ละเอียดและมีความเป็นไปได้", score: 0 },
      { text: "นำข้อมูลจาก AI ไปตรวจสอบกับแหล่งข้อมูลทางการแพทย์ที่น่าเชื่อถือก่อนนำไปใช้", score: 2 },
      { text: "ถาม AI ซ้ำหลาย ๆ ครั้ง หากได้คำตอบเหมือนเดิมก็แสดงว่าข้อมูลจาก AI ถูกต้อง", score: 1 }
    ]
  }
];

/* =========================================================
   RESULT TIERS — matched by actual percentage (min..max inclusive).
   `screen` = which designed result page to show.
   `fill` / `bars` = how full the AI-literacy bar and the 3 skill bars end up (%).
   `mood` = how the cat on the result card moves.
   ========================================================= */
const resultTiers = [
  { min: 0,   max: 15,  display: 10,   screen: "r10", name: "แมวมึน",      fill: 19,  bars: [16, 17, 17],    mood: "dizzy",
    message: "อาจจะยังนะ ลองเล่นใหม่อีกสักรอบน้าา" },
  { min: 16,  max: 35,  display: 30,   screen: "r30", name: "แมวงง",       fill: 26,  bars: [23, 22, 20],    mood: "unsure",
    message: "เกือบดีแล้ว… แต่ขออีกนิ้ดดด" },
  { min: 36,  max: 60,  display: 50,   screen: "r50", name: "แมวปกติ",     fill: 49,  bars: [45, 45, 45],    mood: "calm",
    message: "ถือว่าได้อยู่นะ…" },
  { min: 61,  max: 99,  display: 75,   screen: "r75", name: "แมวเก่ง",     fill: 70,  bars: [57, 63, 58],    mood: "happy",
    message: "คุณมีความรู้ละนะ ลองฝึกเล่นเกมเราเยอะๆ จะเริ่ดเลยละ" },
  { min: 100, max: 100, display: 1000, screen: "r75", name: "แมวอัจฉริยะ", fill: 100, bars: [100, 100, 100], mood: "genius", genius: true,
    message: "คุณแน่มาก !!!! สุดยอดไปเลย !!!" }
];

/* =========================================================
   APP
   ========================================================= */
const LETTERS = ["ก", "ข", "ค", "ง", "จ", "ฉ"];
const maxScore = quizData.reduce((s, q) => s + Math.max(...q.options.map(o => o.score)), 0);
const state = { current: 0, answers: new Array(quizData.length).fill(null), busy: false, lastResult: null };
const $ = id => document.getElementById(id);
const screens = { cover: $("screen-cover"), intro: $("screen-intro"), quiz: $("screen-quiz"), result: $("screen-result") };
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-asset]").forEach(img => { img.src = ASSETS[img.dataset.asset]; });

const posStyle = ([x, y, w, h]) => `--x:${x};--y:${y};--w:${w};--h:${h}`;

/* ---------- Build the cover from its pieces ---------- */
(function buildCover() {
  const L = LAYOUT.cover, shot = $("cover-shot");
  const add = (key, cls, extra = "") => {
    const img = document.createElement("img");
    img.src = ASSETS["cover_" + key];
    img.alt = "";
    img.className = `pos piece ${cls === "paw-trail" ? "" : "in "}${cls}`;
    img.setAttribute("style", posStyle(L[key]) + extra);
    shot.appendChild(img);
    return img;
  };
  ["paw1", "paw2", "paw3", "paw4"].forEach((k, i) => add(k, "paw-trail").style.animationDelay = `${1.4 + i * 0.35}s`);
  add("logo", "cover-logo").alt = "Cat Scammer";
  add("subtitle", "cover-sub").alt = "เกมทดสอบว่าคุณมีภูมิคุ้มกัน scammer มากแค่ไหน";
  add("star", "cover-star");
  add("paw_yellow", "paw-yellow");
  [["cat_police", "cat-police"], ["cat_happy", "cat-happy"], ["cat_dizzy", "cat-dizzy"]].forEach(([k, c]) => {
    // outer box keeps the entrance + idle animation; the tap bounce runs on the picture inside,
    // so tapping never restarts the entrance (which used to make the cat vanish for a moment)
    const box = document.createElement("div");
    box.className = `pos in ${c} tap`;
    box.setAttribute("style", posStyle(L[k]));
    box.innerHTML = `<img class="piece fill" src="${ASSETS["cover_" + k]}" alt="">`;
    shot.appendChild(box);
    box.addEventListener("click", () => poke(box.firstElementChild, box));
  });
  const start = document.createElement("button");
  start.id = "btn-start";
  start.className = "pos hot-img in start-btn";
  start.setAttribute("style", posStyle(L.start));
  start.setAttribute("aria-label", "Start เริ่มเกม");
  start.innerHTML = `<img src="${ASSETS.cover_start}" alt="">`;
  shot.appendChild(start);
  const hint = document.createElement("div");
  hint.className = "pos tap-hint";
  hint.setAttribute("style", "--x:480;--y:1515;--w:440;--h:60");
  hint.textContent = "แตะน้องแมวได้นะ 🐾";
  shot.appendChild(hint);
})();

/* Tap bounce: starts from wherever the picture is right now, so repeated taps flow smoothly */
function poke(el, bubbleHost) {
  sfx.meow();
  if (reduceMotion()) return;
  const from = getComputedStyle(el).transform;
  el.getAnimations().forEach(a => { if (a.id === "boing") a.cancel(); });
  const anim = el.animate([
    { transform: from === "none" ? "translateY(0) scale(1, 1)" : from },
    { transform: "translateY(3%) scale(1.1, 0.9)", offset: 0.18 },
    { transform: "translateY(-14%) scale(0.95, 1.07)", offset: 0.45 },
    { transform: "translateY(0) scale(1.04, 0.96)", offset: 0.68 },
    { transform: "translateY(-2%) scale(0.99, 1.01)", offset: 0.84 },
    { transform: "translateY(0) scale(1, 1)" }
  ], { duration: 750, easing: "cubic-bezier(0.33, 1, 0.68, 1)" });
  anim.id = "boing";
  if (bubbleHost) meowBubble(bubbleHost);
}

function meowBubble(host) {
  const b = document.createElement("span");
  b.className = "meow-bubble";
  b.textContent = ["เมี้ยว~", "เมี๊ยว!", "เมี้ยวว", "♡"][Math.floor(Math.random() * 4)];
  b.style.left = `${45 + Math.random() * 25}%`;
  host.appendChild(b);
  b.addEventListener("animationend", () => b.remove());
}

/* ---------- Intro: type the text in band by band ---------- */
let introTimer;
(function buildIntro() {
  const L = LAYOUT.intro, shot = $("intro-shot");
  const [X0, Y0, W, H] = L.text;
  let delay = 0.45;
  L.bands.forEach(([t, b, xmin, xmax], i) => {
    const d = document.createElement("div");
    d.className = "pos band";
    const width = xmax - xmin + 12;
    const dur = Math.max(0.45, width / 1100);
    d.setAttribute("style", posStyle(L.text) +
      `;--t:${t - Y0};--b:${Y0 + H - b};--r:${X0 + W - xmin};--dur:${dur}s;--delay:${delay}s;--steps:${Math.round(width / 26)}`);
    d.innerHTML = `<img src="${ASSETS.intro_text}" alt="" style="width:100%;height:100%;display:block">`;
    d.dataset.end = delay + dur;
    delay += dur + (i === 2 ? 0.45 : 0.12);
    shot.insertBefore(d, $("intro-skip"));
  });
  const next = document.createElement("button");
  next.id = "btn-next";
  next.className = "pos hot-img next-btn";
  next.setAttribute("style", posStyle(L.next));
  next.setAttribute("aria-label", "Next ไปต่อ");
  next.innerHTML = `<img src="${ASSETS.intro_next}" alt="">`;
  shot.appendChild(next);
  shot.querySelector("img.bg").alt = "โลกออนไลน์มีเรื่องให้ต้องระวังมากกว่าที่คิด! ทั้งภาพและเสียงปลอม ข้อความหลอกลวง ข่าวปลอม รวมถึงการเปิดเผยข้อมูลส่วนตัวและการใช้เทคโนโลยีโดยไม่คำนึงถึงผู้อื่น ภารกิจของคุณในเกมนี้ คือการเรียนรู้วิธีสังเกตสิ่งผิดปกติ คิดวิเคราะห์ และรู้จักป้องกันตัวเอง อย่าเพิ่งเชื่อ อย่าเพิ่งแชร์ และอย่ารีบตัดสินใจ";
})();

function playIntro() {
  const bands = [...document.querySelectorAll("#intro-shot .band")];
  const next = $("btn-next");
  clearTimeout(introTimer);
  next.classList.remove("show");
  $("intro-skip").hidden = false;
  bands.forEach(b => { b.classList.remove("go", "done"); void b.offsetWidth; b.classList.add("go"); });
  if (reduceMotion()) return finishIntro();
  bands.forEach(b => setTimeout(() => sfx.tick(), parseFloat(b.dataset.end) * 1000 - 150));
  const total = Math.max(...bands.map(b => parseFloat(b.dataset.end)));
  introTimer = setTimeout(finishIntro, total * 1000 + 150);
}
function finishIntro() {
  clearTimeout(introTimer);
  document.querySelectorAll("#intro-shot .band").forEach(b => b.classList.add("done"));
  $("intro-skip").hidden = true;
  $("btn-next").classList.add("show");
}

/* ---------- Screen changes with a paw-print wipe ---------- */
(function buildWipe() {
  const w = $("paw-wipe");
  const spots = [[8, 78, -20], [24, 58, 10], [40, 70, -15], [52, 44, 15], [68, 56, -10], [80, 28, 20], [62, 18, -5], [20, 22, 15]];
  spots.forEach(([x, y, r], i) => {
    const p = document.createElement("div");
    p.className = "pw";
    p.style.cssText = `left:${x}%;top:${y}%;--r:${r}deg;animation-delay:${i * 0.035}s`;
    p.innerHTML = `<svg viewBox="0 0 64 64"><g fill="${i % 2 ? "#B292FF" : "#9877E8"}"><ellipse cx="32" cy="42" rx="15" ry="13"/><ellipse cx="14" cy="24" rx="7" ry="9"/><ellipse cx="26" cy="14" rx="7" ry="9"/><ellipse cx="40" cy="14" rx="7" ry="9"/><ellipse cx="51" cy="24" rx="7" ry="9"/></g></svg>`;
    w.appendChild(p);
  });
})();

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0 });
}
function goTo(name, after) {
  const w = $("paw-wipe");
  if (reduceMotion()) { showScreen(name); after && after(); return; }
  w.classList.remove("run"); void w.offsetWidth; w.classList.add("run");
  sfx.whoosh();
  setTimeout(() => { showScreen(name); after && after(); }, 380);
  setTimeout(() => w.classList.remove("run"), 850);
}

/* ---------- Quiz ---------- */
document.querySelector(".dots").innerHTML = "<span></span>".repeat(quizData.length - 1);
function renderQuestion(direction = "right") {
  const q = quizData[state.current];
  const total = quizData.length;
  $("progress-label").textContent = `ข้อที่ ${state.current + 1} / ${total}`;
  setProgress(state.current);
  $("q-badge").textContent = q.category;
  $("q-scenario").textContent = q.scenario;

  const wrap = $("q-options");
  wrap.innerHTML = "";
  wrap.classList.remove("locked");
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const chosen = state.answers[state.current] === i;
    btn.className = "option" + (chosen ? " selected" : "");
    btn.setAttribute("aria-pressed", chosen ? "true" : "false");
    btn.innerHTML = `<span class="letter">${LETTERS[i]}</span><span></span>`;
    btn.lastElementChild.textContent = opt.text;
    btn.addEventListener("click", () => selectOption(i));
    wrap.appendChild(btn);
  });
  const body = $("question-body");
  body.classList.remove("out");
  body.classList.add(direction === "left" ? "in-from-left" : "in-from-right");
  requestAnimationFrame(() => requestAnimationFrame(() => body.classList.remove("in-from-left", "in-from-right")));
}

function setProgress(done) {
  const pct = (done / quizData.length) * 100;
  $("progress-fill").style.width = `${Math.max(pct, 3)}%`;
  $("progress-track").setAttribute("aria-valuenow", Math.round(pct));
}

function selectOption(index) {
  if (state.busy) return;
  state.busy = true;
  state.answers[state.current] = index;
  const wrap = $("q-options");
  wrap.classList.add("locked");
  [...wrap.children].forEach((o, i) => {
    o.classList.toggle("selected", i === index);
    o.setAttribute("aria-pressed", i === index ? "true" : "false");
  });
  sfx.pop();
  setProgress(state.current + 1);
  setTimeout(() => { state.busy = false; nextQuestion(); }, 520);
}

function nextQuestion() {
  if (state.busy) return;
  if (state.current < quizData.length - 1) {
    state.busy = true;
    $("question-body").classList.add("out");
    setTimeout(() => { state.current++; renderQuestion("right"); state.busy = false; window.scrollTo({ top: 0, behavior: "smooth" }); }, 250);
  } else {
    showResult();
  }
}

function goBack() {
  if (state.busy) return;
  if (state.current === 0) { goTo("intro", () => finishIntro()); return; }
  state.busy = true;
  $("question-body").classList.add("out");
  setTimeout(() => { state.current--; renderQuestion("left"); state.busy = false; }, 250);
}

function startQuiz() {
  state.current = 0;
  state.answers.fill(null);
  state.busy = false;
  goTo("quiz", () => renderQuestion("right"));
}

/* ---------- Result ---------- */
const getTier = p => resultTiers.find(t => p >= t.min && p <= t.max) || resultTiers[0];

function showResult() {
  const totalScore = state.answers.reduce((s, a, i) => s + (a === null ? 0 : quizData[i].options[a].score), 0);
  const percentage = Math.round((totalScore / maxScore) * 100);
  const tier = getTier(percentage);
  state.lastResult = { totalScore, percentage, tier };

  goTo("result", () => {
    const img = $("img-result");
    img.src = ASSETS[tier.screen + "_base"];
    img.alt = `ผลลัพธ์: ${tier.name} — AI Literacy Skill ${tier.display}% — ${tier.message}`;
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";

    // the cat on the card, moving to match its mood
    const box = $("r-catbox");
    box.setAttribute("style", posStyle(LAYOUT.result[tier.screen]));
    const old = $("r-cat"), cat = old.cloneNode(false);
    cat.className = `r-cat tap mood-${tier.mood}`;
    cat.innerHTML = `<img src="${ASSETS[tier.screen + "_cat"]}" alt="">` + moodExtras(tier);
    cat.addEventListener("click", () => { poke(cat.firstElementChild, cat); });
    old.replaceWith(cat);

    const layer = $("genius-layer");
    layer.hidden = !tier.genius;
    if (tier.genius) { const clone = layer.cloneNode(true); layer.replaceWith(clone); }

    animateBars(tier);
  });
}

function moodExtras(tier) {
  const fx = (txt, x, y, d) => `<span class="mood-fx" style="left:${x}%;top:${y}%;animation-delay:${d}s">${txt}</span>`;
  switch (tier.mood) {
    case "dizzy":  return fx("💫", 8, 8, 0) + fx("?", 78, 4, 0.8);
    case "unsure": return fx("?", 80, 6, 0) + fx("…", 10, 10, 1.2);
    case "calm":   return fx("♪", 82, 8, 0.4);
    case "happy":  return fx("♡", 80, 6, 0) + fx("✨", 6, 12, 0.9);
    case "genius": return `<svg class="g-crown" viewBox="0 0 130 80"><path d="M10 72 L18 18 L44 46 L65 6 L86 46 L112 18 L120 72 Z" fill="#FFD43B" stroke="#C98A00" stroke-width="4" stroke-linejoin="round"/><circle cx="65" cy="50" r="7" fill="#F7A8C4"/><circle cx="36" cy="58" r="5" fill="#87D0F0"/><circle cx="94" cy="58" r="5" fill="#B292FF"/></svg>` + fx("✨", 80, 30, 0.3);
  }
  return "";
}

function animateBars(tier) {
  const fills = [$("fill-pct"), ...document.querySelectorAll("#skill-layer .bar-fill")];
  const targets = [tier.fill, ...tier.bars];
  fills.forEach(f => { f.style.transition = "none"; f.style.width = "0%"; });
  void document.body.offsetWidth;
  requestAnimationFrame(() => fills.forEach((f, i) => {
    f.style.transition = "";
    f.style.transitionDelay = `${0.5 + i * 0.2}s`;
    f.style.width = `${targets[i]}%`;
  }));
  const pct = $("pct-text");
  pct.classList.toggle("on-fill", !!tier.genius);
  countUp(pct, tier.display, 1600, 500);
}

function countUp(el, target, duration, delay = 0) {
  el.textContent = "0%";
  if (reduceMotion()) { el.textContent = `${target}%`; return; }
  const start = performance.now() + delay;
  const step = now => {
    const t = Math.min(Math.max((now - start) / duration, 0), 1);
    el.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 3)))}%`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Save result as an image ---------- */
const STAR_PATH = "M12 1.8l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6 5.7 21.2l1.5-7.1L1.8 9.2 9 8.4z";
const SPARK_PATH = "M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z";
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function drawIcon(ctx, d, x, y, size, fill, stroke) {
  ctx.save(); ctx.translate(x, y); ctx.scale(size / 24, size / 24); ctx.translate(-12, -12);
  const p = new Path2D(d); ctx.fillStyle = fill; ctx.fill(p);
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(p); }
  ctx.restore();
}
function drawPill(ctx, x, y, w, h, pct, color) {
  rr(ctx, x + 1.5, y + 1.5, w - 3, h - 3, (h - 3) / 2);
  ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#2B2B2B"; ctx.stroke();
  const ix = x + 8, iy = y + 8, iw = (w - 16) * pct / 100, ih = h - 16;
  if (iw > 0) { rr(ctx, ix, iy, Math.max(iw, ih), ih, ih / 2); ctx.fillStyle = color; ctx.fill(); }
  return ix + iw;
}
function centerLines(ctx, lines, cx, cy, lh) { lines.forEach((t, i) => ctx.fillText(t, cx, cy + (i - (lines.length - 1) / 2) * lh)); }
const loadImg = src => { const i = new Image(); i.src = src; return i.decode().then(() => i); };

async function renderResultCanvas(tier) {
  try { await document.fonts.load("700 58px Mali"); } catch (e) {}
  const [base, cat] = await Promise.all([loadImg(ASSETS[tier.screen + "_base"]), loadImg(ASSETS[tier.screen + "_cat"])]);
  const c = document.createElement("canvas"); c.width = 960; c.height = 1706;
  const ctx = c.getContext("2d");
  ctx.drawImage(base, 0, 0, 960, 1706);
  const [cx, cy, cw, ch] = LAYOUT.result[tier.screen];
  ctx.drawImage(cat, cx, cy, cw, ch);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";

  drawPill(ctx, 85, 499, 301, 57, tier.fill, "#87D0F0");
  ctx.font = "32px Mali, sans-serif"; ctx.textAlign = "right";
  ctx.fillStyle = tier.genius ? "#fff" : "#8CC9E2";
  ctx.fillText(`${tier.display}%`, 360, 528);
  ctx.textAlign = "center";
  [580, 721, 866].forEach((hy, i) => {
    ctx.fillStyle = "#B7DBFF"; ctx.fillRect(442, hy, 384, 58);
    const end = drawPill(ctx, 448, hy + 10, 372, 38, tier.bars[i], "#B292FF");
    drawIcon(ctx, STAR_PATH, end + 13, hy + 29, 46, "#FFD43B", "#E0A800");
  });

  if (tier.genius) {
    ctx.fillStyle = "#fff"; ctx.fillRect(66, 378, 822, 81);
    const g = ctx.createLinearGradient(260, 0, 700, 0);
    g.addColorStop(0, "#F59EC0"); g.addColorStop(0.5, "#9877E8"); g.addColorStop(1, "#87D0F0");
    ctx.font = "700 58px Mali, sans-serif"; ctx.fillStyle = g; ctx.fillText("แมวอัจฉริยะ 👑", 477, 420);
    ctx.save(); ctx.translate(cx + 77 + 65, cy - 30 + 80); ctx.rotate(-5 * Math.PI / 180); ctx.translate(-65, -80);
    const crown = new Path2D("M10 72 L18 18 L44 46 L65 6 L86 46 L112 18 L120 72 Z");
    ctx.fillStyle = "#FFD43B"; ctx.fill(crown); ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.strokeStyle = "#C98A00"; ctx.stroke(crown);
    [[65, 50, 7, "#F7A8C4"], [36, 58, 5, "#87D0F0"], [94, 58, 5, "#B292FF"]].forEach(([x, y, r, f]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = f; ctx.fill(); });
    ctx.restore();
    drawIcon(ctx, SPARK_PATH, 151, 623, 46, "#FFD43B");
    drawIcon(ctx, SPARK_PATH, 379, 659, 38, "#F7A8C4");
    drawIcon(ctx, SPARK_PATH, 157, 857, 34, "#B292FF");
    rr(ctx, 38, 1029, 882, 199, 42); ctx.fillStyle = "#fff"; ctx.fill();
    ctx.font = "700 56px Mali, sans-serif"; ctx.fillStyle = "#9877E8";
    centerLines(ctx, ["คุณแน่มาก !!!!", "สุดยอดไปเลย !!!"], 479, 1128, 76);
    const X = 200, Y = 1345, W = 567, H = 162;
    ctx.save(); ctx.beginPath();
    [[0, .18], [.32, 0], [1, 0], [1, .57], [.93, .57], [.93, 1], [0, 1]].forEach(([px, py], i) => ctx[i ? "lineTo" : "moveTo"](X + px * W, Y + py * H));
    ctx.closePath(); ctx.clip();
    rr(ctx, X, Y, W, H, 30); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore();
    ctx.font = "700 30px Mali, sans-serif"; ctx.fillStyle = "#7FC8E6";
    centerLines(ctx, ["เก่งระดับเทพ! รู้ทันทุกกลโกงจาก AI", "อย่าลืมบอกต่อให้คนรอบตัว", "รู้ทันมิจฉาชีพไปด้วยกันนะ"], X + W / 2, Y + 34 + 59, 40);
  }
  return c;
}

async function saveResult() {
  if (!state.lastResult) return;
  const btn = $("btn-save");
  btn.disabled = true;
  sfx.pop();
  try {
    const { tier } = state.lastResult;
    const canvas = await renderResultCanvas(tier);
    const blob = await new Promise(r => canvas.toBlob(r, "image/png"));
    const fileName = `cat-scammer-result-${tier.display}.png`;
    const file = new File([blob], fileName, { type: "image/png" });
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "ผลลัพธ์ Cat Scammer" }); showToast("📥 เลือก “บันทึกรูปภาพ” เพื่อเก็บไว้ได้เลย"); }
      catch (e) { if (e.name !== "AbortError") downloadBlob(blob, fileName); }
    } else downloadBlob(blob, fileName);
  } catch (e) {
    // browsers block saving canvas images when the page is opened straight from a file (file://)
    showToast(location.protocol === "file:" ? "⚠️ เปิดผ่านเว็บ (GitHub Pages) ก่อนถึงจะเซฟรูปได้" : "⚠️ เซฟรูปไม่สำเร็จ ลองใหม่อีกครั้ง");
  } finally { btn.disabled = false; }
}
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  showToast("📥 เซฟรูปผลลัพธ์แล้ว!");
}
let toastTimer;
function showToast(msg) {
  const t = $("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------- Sound effects (made in code, no files) ---------- */
const sfx = (() => {
  let ctx = null, muted = false;
  try { muted = localStorage.getItem("catscammer-muted") === "1"; } catch (e) {}
  const ac = () => {
    if (muted) return null;
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };
  const tone = (freq, start, dur, { type = "sine", vol = 0.18, to = null } = {}) => {
    const a = ac(); if (!a) return;
    const t0 = a.currentTime + start;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  };
  return {
    get muted() { return muted; },
    setMuted(m) { muted = m; try { localStorage.setItem("catscammer-muted", m ? "1" : "0"); } catch (e) {} },
    pop() { tone(520, 0, 0.09, { to: 880, vol: 0.16 }); },
    tick(v = 0.5) { tone(1200, 0, 0.04, { type: "triangle", vol: 0.06 * v }); },
    whoosh() { tone(300, 0, 0.25, { type: "triangle", to: 900, vol: 0.05 }); },
    meow() {
      const a = ac(); if (!a) return;
      const t0 = a.currentTime, o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(620, t0); o.frequency.linearRampToValueAtTime(980, t0 + 0.12); o.frequency.linearRampToValueAtTime(560, t0 + 0.38);
      f.type = "bandpass"; f.frequency.setValueAtTime(1300, t0); f.frequency.linearRampToValueAtTime(2200, t0 + 0.12); f.frequency.linearRampToValueAtTime(900, t0 + 0.38); f.Q.value = 4;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
      o.connect(f).connect(g).connect(a.destination); o.start(t0); o.stop(t0 + 0.45);
    }
  };
})();
function syncSoundBtn() {
  const b = $("btn-sound");
  b.textContent = sfx.muted ? "🔇" : "🔊";
  b.setAttribute("aria-label", sfx.muted ? "เปิดเสียง" : "ปิดเสียง");
}
syncSoundBtn();

/* ---------- Events ---------- */
$("btn-start").addEventListener("click", () => { sfx.pop(); goTo("intro", playIntro); });
$("intro-skip").addEventListener("click", finishIntro);
$("btn-next").addEventListener("click", () => { sfx.pop(); startQuiz(); });
$("btn-back").addEventListener("click", goBack);
$("btn-restart").addEventListener("click", () => { sfx.pop(); startQuiz(); });
$("btn-save").addEventListener("click", saveResult);
$("btn-sound").addEventListener("click", () => { sfx.setMuted(!sfx.muted); syncSoundBtn(); if (!sfx.muted) sfx.meow(); });
document.querySelector(".quiz-logo").addEventListener("click", e => poke(e.currentTarget));
document.addEventListener("keydown", e => {
  if (!screens.quiz.classList.contains("active")) return;
  const n = parseInt(e.key, 10);
  const opts = $("q-options").querySelectorAll(".option");
  if (n >= 1 && n <= opts.length) opts[n - 1].click();
  if (e.key === "Backspace") { e.preventDefault(); goBack(); }
});