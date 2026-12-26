/**
 * Настройка новогоднего сайта-подарка
 * Меняй имена и пожелания здесь — всё остальное подхватится само.
 */
const GIFT_CONFIG = {
  senderName: "Jdkdkdiriej8383",
  closingMessage:
    "Новый год, девочки. Пусть следующий год будет добрым к вам: меньше лишних переживаний, больше классных моментов и людей, с которыми легко. Спасибо, что вы есть.",
  // Личный раздел для каждой. Порядок здесь = порядок карточек на сайте.
  // gift.ready: true — подарок уже подарен, есть ссылка.
  // gift.ready: false — кнопка ведёт на страницу age.html («Запрещено, доступ с 16»).
  // perks — эксклюзив раздела, secret — загадка с кодом.
  girls: [
    {
      slug: "dasha",
      name: "Даша",
      icon: "tree",
      tag: "",
      wish: "",
      letter: [
        "Привет, Дашко!",
        "С наступающим — или уже наступившим — Новым 2027 годом!",
        "Этот год станет финальным в школе: попрощаемся с учёбой и некоторыми школьными НПС, но впереди ждут новые знакомства и движ в колледже (или куда ты там решишь поступать).",
        "По традиции, на часах сейчас 12.12.2026, 17:43 — до праздника ещё две с лишним недели, а я уже весь в работе. И я пока не знаю, как повернутся нити судьбы: может, к моменту прочтения мы уже не общаемся, а может, кое-что похуже. Но это и неважно.",
        "В общем, с Новым 2027 годом! Пусть он будет крутым, лёгким и прекрасным.",
      ],
      perks: [
        {
          icon: "key",
          title: "Код 67",
          text: "С прошлого сайта: 67 — не просто число, а твой личный код солидности. Он всё ещё работает.",
        },
        {
          icon: "cat",
          title: "Букет из Hello Kitty",
          text: "Плюшевые котята из того подарка не завянут, в отличие от обычных цветов.",
        },
        {
          icon: "headphones",
          title: "Плейлист на 254 трека",
          text: "На том сайте играла «Вселенная бесконечна?» Noize MC. Плейлист живёт отдельно и никуда не делся.",
        },
        {
          icon: "crane",
          title: "1000+ журавликов",
          text: "Тысяча сложенных журавликов — рекорд, который не побить за один вечер.",
        },
      ],
      secret: {
        hint: "Подсказка: два числа. Это твой код с прошлого сайта. Он же — уровень солидности.",
        code: "67",
        text: "Код 67 активирован. Уровень солидности +1000. В 2027-м можно всё.",
      },
      gift: {
        ready: true,
        title: "Твой прошлый подарок",
        url: "https://jdkdkdiriej8383.github.io/PodarokNaDR/",
      },
    },
    {
      slug: "kira",
      name: "Кира",
      birthday: "28 ноября",
      icon: "snowflake",
      tag: "",
      wish: "",
      letter: [
        "Привет, Кира!",
        "С наступающим или уже наступившим Новым 2027 годом!",
        "Впереди год ОГЭ и большого исхода народа из школы. Не парься, если кто-то отвалится: большинство из уходящих — обычные НПС, которые тебе и не нужны. Свои люди никуда не денутся.",
        "Я о тебе знаю примерно ничего, но это не мешает пожелать тебе крутого года. С Новым 2027 годом!",
      ],
      perks: [
        {
          icon: "lightning",
          title: "Проверка на смелость",
          text: "Один раз в год можно согласиться на то, на что обычно не соглашаешься. Считай, что этот раз — сейчас.",
        },
        {
          icon: "ticket",
          title: "Билет без даты",
          text: "Он лежит в этом разделе. Куда — решишь сама, когда захочешь.",
        },
        {
          icon: "moon",
          title: "Ночной список",
          text: "Запиши три вещи, которые давно хочешь попробовать. Через год сверь — половина уже случится.",
        },
        {
          icon: "lock",
          title: "Глава 4",
          text: "Закрыта до 1 января. Откроется здесь же, на этой странице.",
        },
      ],
      secret: {
        hint: "Подсказка: год, в который мы входим. Четыре цифры.",
        code: "2027",
        text: "Смелость подтверждена. Дальше без тормозов.",
      },
      gift: {
        ready: false,
        title: "Новогодний подарок",
        url: "",
      },
    },
    {
      slug: "vika",
      name: "Вика",
      icon: "sparkle",
      tag: "",
      wish: "",
      letter: [
        "Приветствую, Виктория!",
        "С наступающим или уже наступившим Новым 2027 годом!",
        "В этом году вам предстоит пройти через один из сложнейших экзаменов на Руси. Уверен, вы справитесь без проблем — но не будем о грустном в праздник.",
        "Пусть этот год принесёт побольше крутых знакомств и ярких открытий. С Новым 2027 годом!",
      ],
      perks: [
        {
          icon: "trophy",
          title: "Имя = победа",
          text: "Вика значит «победа». Это было на твоём сайте и остаётся правдой.",
        },
        {
          icon: "cake",
          title: "Свечи можно задуть ещё раз",
          text: "На том сайте было пять свечей. Ничего не мешает загадать ещё одно желание.",
        },
        {
          icon: "palette",
          title: "Профиль в твоём стиле",
          text: "Пудровый цвет, минимализм, инди в наушниках — так ты ответила в анкете. Здесь то же настроение.",
        },
        {
          icon: "snowflake",
          title: "16 — отличный старт",
          text: "Возраст, когда уже есть свой стиль и планы. Так и было написано на твоём сайте.",
        },
      ],
      secret: {
        hint: "Подсказка: сколько тебе было на прошлом сайте. Две цифры.",
        code: "16",
        text: "16 подтверждено. Год будет твой.",
      },
      gift: {
        ready: true,
        title: "Твой прошлый подарок",
        url: "https://jdkdkdiriej8383.github.io/PodarokVike/",
      },
    },
    {
      slug: "sofa",
      name: "Софа",
      birthday: "2 июня",
      icon: "gift",
      tag: "Тепло",
      wish:
        "Пусть рядом всегда будут те, с кем тепло и смешно. Чтобы даже обычный вторник превращался в маленький праздник.",
      letter: [
        "Привет, Софа!",
        "С наступающим — или уже наступившим — Новым 2027 годом!",
        "Этот год точно станет незабываемым: впереди куча новых знакомств и ярких событий — выпускной, последний звонок и, конечно же, наше «любимое» ОГЭ.",
        "Поздравляю тебя с Новым 2027 годом!",
      ],
      perks: [
        {
          icon: "phone",
          title: "Тёплый звонок",
          text: "Есть человек, которому ты давно не звонила. В 2027-м это займёт две минуты и поднимет настроение обоим.",
        },
        {
          icon: "scarf",
          title: "Плед и сериал",
          text: "Один вечер в неделю без дел и без телефона. Серьёзное обещание, но выполнимое.",
        },
        {
          icon: "chocolate",
          title: "Маленькие радости",
          text: "Праздник — это не только 31 декабря. Иногда это шоколадка в кармане куртки.",
        },
        {
          icon: "lock",
          title: "Что внутри",
          text: "Пока закрыто. Откроется здесь же, когда подарок будет готов.",
        },
      ],
      secret: {
        hint: "Подсказка: первое января. Две цифры.",
        code: "01",
        text: "Тепло включено. Плед уже тёплый.",
      },
      gift: {
        ready: false,
        title: "Новогодний подарок",
        url: "",
      },
    },
  ],
};

const PREDICTIONS = [
  {
    icon: "sparkle",
    label: "Карта №1",
    tag: "Зимняя удача",
    title: "Отложенная идея",
    text: "Первая же идея, которую ты отложила «на потом», в январе окажется очень даже рабочей.",
  },
  {
    icon: "snowflake",
    label: "Карта №2",
    tag: "Календарь",
    title: "Быстрый январь",
    text: "Месяц пролетит быстрее, чем ты успеешь дописать список желаний, но ничего важного не пропустишь.",
  },
  {
    icon: "moon",
    label: "Карта №3",
    tag: "Люди",
    title: "Тёплая встреча",
    text: "Случайное сообщение или звонок от старого знакомого станет началом хороших перемен.",
  },
  {
    icon: "key",
    label: "Карта №4",
    tag: "Решение",
    title: "Смелый шаг",
    text: "Одно решение, которое сейчас кажется большим, через месяц будет вспоминаться с улыбкой.",
  },
  {
    icon: "star",
    label: "Карта №5",
    tag: "Знакомства",
    title: "Новые люди",
    text: "В новом году появится человек, с которым легко молчать и при этом смешно говорить.",
  },
  {
    icon: "gift",
    label: "Карта №6",
    tag: "Сюрприз",
    title: "Приятная мелочь",
    text: "Что-то из давних сохранёнок наконец окажется у тебя в руках. И это будет очень в тему.",
  },
];

const ACH_STORAGE_KEY = "ny2027_achievements";
const ACHIEVEMENTS = [
  { id: "first_light", title: "Первый огонёк", desc: "Зажгите первую лампочку на ёлке.", icon: "sparkle" },
  { id: "full_tree", title: "Новогоднее чудо", desc: "Зажгите всю ёлку полностью.", icon: "tree" },
  { id: "meloman", title: "Меломан", desc: "Включите плейлист Даши.", icon: "headphones" },
  { id: "predictor", title: "Предсказатель", desc: "Откройте любое предсказание на 2027 год.", icon: "moon" },
  { id: "fireworks", title: "Праздничный залп", desc: "Запустите главный салют.", icon: "sparkle" },
  { id: "solidarity_1000", title: "Уровень солидности +1000", desc: "Секретный код 67 активирован.", icon: "key" },
];
let achListeners = [];
function achOnUnlock(cb) { achListeners.push(cb); return () => { achListeners = achListeners.filter(l => l !== cb); }; }
function achUnlock(id) {
  try {
    const raw = localStorage.getItem(ACH_STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : {};
    if (saved[id]) return;
    saved[id] = true;
    localStorage.setItem(ACH_STORAGE_KEY, JSON.stringify(saved));
  } catch (_) {}
  achListeners.forEach(cb => cb(id));
}
function achIsUnlocked(id) {
  try { return JSON.parse(localStorage.getItem(ACH_STORAGE_KEY) || "{}")[id] === true; } catch (_) { return false; }
}
function achTriggerEasterEgg() {
  FX.burst(window.innerWidth / 2, window.innerHeight * 0.3, 300);
  setTimeout(() => FX.burst(window.innerWidth * 0.3, window.innerHeight * 0.4, 200), 150);
  setTimeout(() => FX.burst(window.innerWidth * 0.7, window.innerHeight * 0.4, 200), 300);
}
function iconHtml(name, size = 20) {
  const icons = {
    gift: `<rect x="3" y="5" width="18" height="14" rx="2"></rect><line x1="12" y1="5" x2="12" y2="19"></line><path d="M9 12h6"></path><path d="M12 3v6"></path><path d="M10 9l2-3 2 3"></path>`,
    snowflake: `<line x1="12" y1="2" x2="12" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line><circle cx="12" cy="12" r="1.5"></circle>`,
    sparkle: `<path d="M12 2l-2 6 L2 10l6 2 L10 22l6 -2 L22 10l-6 -2 z"></path>`,
    tree: `<path d="M12 2l3 5 h-6 z M11 7l3 4 h-6 z M10 11l3 3 h-6 z M11 15l2 3 h-4 z M12 19l1 4 h-2 z"></path>`,
    key: `<path d="M12 8l-3 3 v4 l-4 4 l1 1 l4 -4 v-4 l3 -3 z"></path><circle cx="7" cy="7" r="1"></circle>`,
    cat: `<circle cx="8" cy="8" r="3"></circle><circle cx="16" cy="8" r="3"></circle><path d="M8 8q2 2 6 0 M12 14l0 -4"></path>`,
    headphones: `<path d="M5 10a7 7 0 0 1 7 7v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1 -1v -2a7 7 0 0 1 7 -7 M2 10c0 -4 4 -4 7 -4 v2 c0 4 0 4 -7 4 M22 10c0 -4 -4 -4 -7 -4 v2 c0 4 0 4 7 4"></path>`,
    crane: `<path d="M12 8l3 3 l2 -1 l-2 -1 l-3 -3 z M15 11l2 3 l-3 1 l-2 -3 z M12 14l0 3"></path>`,
    ticket: `<rect x="5" y="5" width="14" height="14" rx="2"></rect><circle cx="7" cy="7" r="1"></circle><circle cx="17" cy="7" r="1"></circle><circle cx="7" cy="17" r="1"></circle><circle cx="17" cy="17" r="1"></circle>`,
    moon: `<path d="M10 6a6 6 0 0 1 6 6a6 6 0 0 1 -6 6a6 6 0 0 1 -6 -6a6 6 0 0 1 6 -6 z M13 9l2 2"></path>`,
    lock: `<rect x="7" y="8" width="10" height="10" rx="2"></rect><path d="M12 8v -2 a2 2 0 0 1 2 -2 h2 a2 2 0 0 1 2 2 v2"></path>`,
    trophy: `<path d="M12 4l2 4 h4 l1 3 h -8 l1 -3 z M12 12l0 6"></path>`,
    cake: `<path d="M6 12h12 v3 h -12 z M10 8l1 -4 M14 8l1 -4 M9 12l0 -3 M15 12l0 -3"></path>`,
    palette: `<path d="M12 4c -4 0 -8 3 -8 8 c0 4 4 8 8 8 c4 0 8 -3 8 -8 c0 -4 -4 -8 -8 -8 z M16 10l2 -2"></path>`,
    phone: `<path d="M10 4h4 v8 h -4 z M10 14l0 4 M14 14l0 4 M7 8l3 0 M14 8l3 0"></path>`,
    scarf: `<path d="M5 12l7 4 l7 -4 v -4 l -7 -4 l -7 4 z M12 12l0 4"></path>`,
    chocolate: `<rect x="5" y="8" width="14" height="6" rx="1"></rect><line x1="7" y1="8" x2="7" y2="14"></line><line x1="10" y1="8" x2="10" y2="14"></line><line x1="13" y1="8" x2="13" y2="14"></line><line x1="5" y1="10" x2="19" y2="10"></line><line x1="5" y1="12" x2="19" y2="12"></line>`,
    lightning: `<path d="M13 2l-3 6 h3 l-3 6 h3 l-3 6"></path>`,
    star: `<path d="M12 2l2.37 7.36 L22 10.75l-5.63 5.69 L14.74 22 12 17.75 9.26 22 l-5.63 -5.69 L2 10.75l7.63 -1.39 z"></path>`,
    play: `<polygon points="8 5 19 12 8 19 8 5"></polygon>`,
    pause: `<rect x="9" y="5" width="2" height="14"></rect><rect x="13" y="5" width="2" height="14"></rect>`,
    "skip-back": `<polygon points="8 5 2 12 8 19 8 5"></polygon><line x1="16" y1="6" x2="16" y2="18"></line>`,
    "skip-forward": `<polygon points="16 5 22 12 16 19 16 5"></polygon><line x1="8" y1="6" x2="8" y2="18"></line>`,
  };
  const d = icons[name] || icons.gift;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

const FX = (() => {
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");
  const confetti = [];
  const flakes = [];
  const colors = ["#f2c76e", "#7fe3cb", "#ff9f8f", "#9fd0ff", "#fff6ec", "#ffb3d9"];
  let width = 0;
  let height = 0;
  let rafId = null;
  let snowOn = true;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildFlakes();
  }

  function buildFlakes() {
    flakes.length = 0;
    const count = Math.min(110, Math.round(width / 14));
    for (let i = 0; i < count; i += 1) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 2.2,
        speed: 0.25 + Math.random() * 0.85,
        drift: (Math.random() - 0.5) * 0.5,
        alpha: 0.2 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function ensureLoop() {
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function drawSnow() {
    ctx.fillStyle = "#ffffff";
    flakes.forEach((f) => {
      f.y += f.speed;
      f.phase += 0.01;
      f.x += Math.sin(f.phase) * f.drift;
      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x < -6) f.x = width + 6;
      if (f.x > width + 6) f.x = -6;
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawConfetti() {
    for (let i = confetti.length - 1; i >= 0; i -= 1) {
      const p = confetti[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > height + 40) {
        confetti.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);
    if (snowOn) drawSnow();
    drawConfetti();
    if (snowOn || confetti.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function burst(originX = width / 2, originY = height * 0.45, count = 90) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;
      confetti.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
        shape: Math.random() > 0.35 ? "rect" : "circle",
      });
    }
    ensureLoop();
  }

  window.addEventListener("resize", resize);
  resize();
  ensureLoop();

  return {
    burst,
    toggleSnow() {
      snowOn = !snowOn;
      if (snowOn) {
        ensureLoop();
      } else {
        ctx.clearRect(0, 0, width, height);
      }
      return snowOn;
    },
    setSnow(on) {
      snowOn = Boolean(on);
      if (snowOn) ensureLoop(); else ctx.clearRect(0, 0, width, height);
      return snowOn;
    },
    isSnowOn() { return snowOn; },
    burstFrom(el, count = 60) {
      const rect = el.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
    },
  };
})();

/* ---------- Мягкое появление при скролле ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  items.forEach((el) => observer.observe(el));
}

/* ---------- Отсчёт до Нового года ---------- */
function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const captionEl = document.getElementById("countdown-caption");
  const countdownEl = document.getElementById("countdown");
  const target = new Date(2027, 0, 1, 0, 0, 0);

  let timer = null;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function showNewYear() {
    if (countdownEl) countdownEl.hidden = true;
    if (captionEl) {
      captionEl.textContent = "С НОВЫМ 2027 ГОДОМ!";
      captionEl.classList.add("is-newyear");
    }
  }

  function tick() {
    const diff = target - new Date();
    if (diff <= 0) {
      showNewYear();
      clearInterval(timer);
      return;
    }
    const totalSeconds = Math.floor(diff / 1000);
    daysEl.textContent = pad(Math.floor(totalSeconds / 86400));
    hoursEl.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    minutesEl.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    secondsEl.textContent = pad(totalSeconds % 60);
  }

  tick();
  if (timer === null && new Date() < target) {
    timer = setInterval(tick, 1000);
  }
}

/* ---------- Ёлка с гирляндой ---------- */
function initTree() {
  const bulbs = Array.from(document.querySelectorAll(".bulb"));
  const litCountEl = document.getElementById("lit-count");
  const litTotalEl = document.getElementById("lit-total");
  const lightAllBtn = document.getElementById("light-all-btn");
  const lightsOffBtn = document.getElementById("lights-off-btn");
  const message = document.getElementById("tree-message");
  const stage = document.querySelector(".tree-stage");
  const glow = document.getElementById("tree-glow");
  const lit = bulbs.map(() => false);

  litTotalEl.textContent = String(bulbs.length);

  function updateUI(triggerCelebration = false) {
    const onCount = lit.filter(Boolean).length;
    litCountEl.textContent = String(onCount);
    if (glow) {
      glow.style.opacity = String(0.18 + (onCount / bulbs.length) * 0.82);
    }

    if (onCount === bulbs.length) {
      lightAllBtn.classList.add("is-hidden");
      lightsOffBtn.classList.remove("is-hidden");
      message.classList.add("is-visible");
      if (stage) stage.classList.add("is-complete");
      achUnlock("full_tree");
      if (triggerCelebration) {
        FX.burstFrom(document.getElementById("newyear-tree"), 140);
      }
    } else {
      lightAllBtn.classList.remove("is-hidden");
      lightsOffBtn.classList.add("is-hidden");
      message.classList.remove("is-visible");
      if (stage) stage.classList.remove("is-complete");
    }
  }

  function lightBulb(index) {
    if (lit[index]) return;
    lit[index] = true;
    bulbs[index].classList.add("is-lit");
    bulbs[index].setAttribute("aria-pressed", "true");
    achUnlock("first_light");
    updateUI(lit.every(Boolean));
  }

  bulbs.forEach((bulb, index) => {
    bulb.addEventListener("click", () => lightBulb(index));
    bulb.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        lightBulb(index);
      }
    });
  });

  lightAllBtn.addEventListener("click", () => {
    bulbs.forEach((_, index) => {
      if (!lit[index]) {
        setTimeout(() => lightBulb(index), index * 90);
      }
    });
  });

  lightsOffBtn.addEventListener("click", () => {
    lit.fill(false);
    bulbs.forEach((bulb) => {
      bulb.classList.remove("is-lit");
      bulb.setAttribute("aria-pressed", "false");
    });
    updateUI(false);
  });

  updateUI(false);
}

/* ---------- Карточки личных разделов на общей странице ---------- */
function initHubCards() {
  const grid = document.getElementById("girls-grid");
  if (!grid) return;

  GIFT_CONFIG.girls.forEach((girl) => {
    const ready = Boolean(girl.gift && girl.gift.ready && girl.gift.url);
    const card = document.createElement("article");
    card.className = "hub-card reveal is-visible";
    card.innerHTML = `
      <div class="hub-card__top">
        <span class="hub-card__emoji" aria-hidden="true">${iconHtml(girl.icon)}</span>
        <span class="hub-card__tag">${girl.tag}</span>
      </div>
      <h3 class="hub-card__name">${girl.name}</h3>
      <p class="hub-card__text">${girl.wish}</p>
      ${
        ready
          ? ""
          : `<p class="hub-card__lock">Сайт с подарком для вас пока закрыт. Нажмите кнопку — там написано, когда он откроется.</p>`
      }
      <div class="hub-card__actions">
        <a class="btn btn--primary btn--small" href="#/girl/${girl.slug}">Её раздел</a>
        ${
          ready
            ? `<a class="btn btn--ghost btn--small" href="${girl.gift.url}" target="_blank" rel="noopener">Открыть подарок</a>`
            : `<a class="btn btn--small btn--age" href="#/girl/${girl.slug}">Сайт закрыт — узнать когда</a>`
        }
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- Содержимое личного раздела ---------- */
function renderGirlPage(girl) {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  document.getElementById("girl-emoji").innerHTML = iconHtml(girl.icon);
  setText("girl-tag", girl.tag);
  setText("girl-name", girl.name);
  setText("girl-lead", girl.wish);

  const letterEl = document.getElementById("girl-letter");
  if (letterEl) {
    letterEl.textContent = "";
    (girl.letter || []).forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      letterEl.appendChild(p);
    });
  }

  const giftEl = document.getElementById("girl-gift");
  if (giftEl) {
    const ready = Boolean(girl.gift && girl.gift.ready && girl.gift.url);
    giftEl.innerHTML = `
      <span class="girl-page__gift-title">${(girl.gift && girl.gift.title) || "Подарок"}</span>
      <p class="girl-page__gift-note">      ${
        ready
          ? "Сайт откроется в новой вкладке."
          : "Сайт с вашим подарком пока закрыт: подарок ещё не готов. Нажмите на кнопку — там написано, когда он откроется."
      }</p>
      ${
        ready
          ? `<a class="btn btn--primary" href="${girl.gift.url}" target="_blank" rel="noopener">Открыть подарок ↗</a>`
          : `<a class="btn btn--age" href="#/girl/${girl.slug}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> Сайт закрыт — узнать когда</a>`
      }
    `;
  }

  renderGirlExtras(girl);
  const dBlock = document.getElementById("girl-player-block");
  if (dBlock) {
    const isDasha = girl.slug === "dasha";
    dBlock.hidden = !isDasha;
    if (isDasha) setTimeout(() => DashaPlayer.start(), 150);
  }

  const navEl = document.getElementById("girl-nav");
  if (navEl) {
    navEl.textContent = "";
    GIFT_CONFIG.girls
      .filter((item) => item.slug !== girl.slug)
      .forEach((item) => {
        const link = document.createElement("a");
        link.className = "btn btn--ghost btn--small";
        link.href = `#/girl/${item.slug}`;
        link.innerHTML = `${iconHtml(item.icon, 14)} ${item.name}`;
        navEl.appendChild(link);
      });
    const back = document.createElement("a");
    back.className = "btn btn--ghost btn--small";
    back.href = "#/";
    back.textContent = "← Общий раздел";
    navEl.appendChild(back);
  }
}

/* ---------- Эксклюзив и секретный код личного раздела ---------- */
function renderGirlExtras(girl) {
  const perksEl = document.getElementById("girl-perks");
  if (perksEl) {
    perksEl.textContent = "";
    (girl.perks || []).forEach((perk) => {
      const card = document.createElement("div");
      card.className = "perk";
      card.innerHTML = `
        <span class="perk__icon" aria-hidden="true">${perk.icon}</span>
        <div>
          <p class="perk__title">${perk.title}</p>
          <p class="perk__text">${perk.text}</p>
        </div>
      `;
      perksEl.appendChild(card);
    });
  }

  const secretEl = document.getElementById("girl-secret");
  const secret = girl.secret;
  if (!secretEl || !secret) return;

  secretEl.innerHTML = `
    <p class="secret-box__hint">${secret.hint}</p>
    <div class="secret-box__row">
      <input id="secret-input" class="secret-box__input" type="text" maxlength="12"
        autocomplete="off" placeholder="Код" aria-label="Секретный код" />
      <button id="secret-btn" class="btn btn--primary btn--small" type="button">Проверить</button>
    </div>
    <p id="secret-result" class="secret-box__result" aria-live="polite"></p>
  `;

  const input = document.getElementById("secret-input");
  const button = document.getElementById("secret-btn");
  const result = document.getElementById("secret-result");
  if (!input || !button || !result) return;

  function check() {
    const value = input.value.trim().toLowerCase();
    if (!value) return;
    if (value === String(secret.code).toLowerCase()) {
      result.classList.remove("is-error");
      result.textContent = secret.text;
      input.disabled = true;
      button.disabled = true;
      FX.burstFrom(secretEl, 60);
      if (secret.code === "67") {
        achUnlock("solidarity_1000");
        achTriggerEasterEgg();
      }
    } else {
      result.classList.add("is-error");
      result.textContent = "Не тот код. Подсказка рядом.";
    }
  }

  button.addEventListener("click", check);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      check();
    }
  });
}

/* ---------- Бесконечная бегущая строка в подвале ---------- */
function initMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track) return;
  const source = track.querySelector(".marquee__group");
  if (!source) return;
  const base = source.innerHTML;

  function build() {
    // 1. Один блок — чтобы измерить его ширину.
    track.style.animation = "none";
    track.innerHTML = `<span class="marquee__group">${base}</span>`;
    const unit = track.firstElementChild.getBoundingClientRect().width;
    if (!unit) return;

    // 2. Столько копий, чтобы блок был шире экрана.
    const copies = Math.max(1, Math.ceil((window.innerWidth * 1.1) / unit));
    const half = `<span class="marquee__group">${base.repeat(copies)}</span>`;

    // 3. Две одинаковые половины — сдвиг на 50% даёт бесконечный цикл.
    track.innerHTML = half + `<span class="marquee__group" aria-hidden="true">${base.repeat(copies)}</span>`;
    const halfWidth = track.getBoundingClientRect().width / 2;
    const seconds = Math.max(16, Math.round(halfWidth / 55));

    track.style.animation = "none";
    void track.offsetWidth;
    track.style.animation = "";
    track.style.animationDuration = `${seconds}s`;
  }

  build();

  // Шрифты грузятся позже скрипта — пересчитать после загрузки.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => build()).catch(() => {});
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 240);
  });
}

/* ---------- Переключение между общим и личными разделами ---------- */
function initRouter() {
  const hub = document.getElementById("view-hub");
  const girlView = document.getElementById("view-girl");
  if (!hub || !girlView) return;

  const baseTitle = document.title;
  let currentSlug = null;
  let jingleStartTime = 0;

  function normalizeHash() {
    const hash = window.location.hash;
    // Любой пустой/битый хеш ведёт на главную хаба
    if (hash === "" || hash === "#" || hash === "#/" || hash === "#/girl" || hash === "#/girl/") {
      if (hash !== "") window.location.hash = "";
      return null;
    }
    const match = /^#\/girl\/([^/?]+)/.exec(hash);
    return match ? match[1] : null;
  }

  function apply() {
    const slug = normalizeHash();
    const girl = slug ? GIFT_CONFIG.girls.find((item) => item.slug === slug) : null;

    const wa = document.getElementById("player-audio");
    const da = document.getElementById("girl-audio");

    if (girl) {
      // Входим в раздел девочки: ставим Jingle Bells на паузу
      if (wa && !wa.paused) {
        try { jingleStartTime = wa.currentTime; wa.pause(); } catch (_) {}
      }
      // Если Даша — запускаем её плейлист
      if (slug === "dasha" && da) {
        try { da.currentTime = 0; da.loop = true; da.play().catch(() => {}); } catch (_) {}
        achUnlock("meloman");
      }
      renderGirlPage(girl);
      girlView.hidden = false;
      hub.hidden = true;
      document.title = `${girl.name} — Новый год`;
    } else {
      // Выходим из раздела: останавливаем Дашу, возвращаем Jingle Bells
      if (da && !da.paused) { try { da.pause(); } catch (_) {} }
      if (wa) {
        try {
          wa.loop = true;
          if (jingleStartTime > 0) wa.currentTime = jingleStartTime;
          if (wa.paused) wa.play().catch(() => {});
        } catch (_) {}
      }
      jingleStartTime = 0;
      girlView.hidden = true;
      hub.hidden = false;
      document.title = baseTitle;
    }

    if (currentSlug !== slug) {
      currentSlug = slug;
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  window.addEventListener("hashchange", apply);
  apply();
}

/* ---------- Предсказания ---------- */
function initPredictions() {
  const grid = document.getElementById("prediction-grid");
  const randomBtn = document.getElementById("random-prediction-btn");
  const cards = [];

  PREDICTIONS.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "fortune-card reveal is-visible";
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", `${item.label} — нажми, чтобы открыть`);
    card.innerHTML = `
      <div class="fortune-card__inner">
        <div class="fortune-card__face fortune-card__front">
          <span class="fortune-card__suit" aria-hidden="true">${item.suit}</span>
          <span class="fortune-card__label">${item.label}</span>
          <span class="fortune-card__tap">Нажмите, чтобы открыть</span>
        </div>
        <div class="fortune-card__face fortune-card__back">
          <div>
            <span class="fortune-card__back-tag">${item.tag}</span>
            <h3 class="fortune-card__back-title">${item.title}</h3>
          </div>
          <p class="fortune-card__back-text">${item.text}</p>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      if (flipped) achUnlock("predictor");
    });

    grid.appendChild(card);
    cards.push(card);
  });

  randomBtn.addEventListener("click", () => {
    const closed = cards.filter((card) => !card.classList.contains("is-flipped"));
    const pool = closed.length > 0 ? closed : cards;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    chosen.classList.add("is-flipped");
    chosen.setAttribute("aria-pressed", "true");
    FX.burstFrom(chosen, 45);
    chosen.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

/* ---------- Плеер (MP3 лежат в папке music/) ---------- */
const PLAYER_TRACKS = [
  { artist: "Kevin MacLeod", title: "Jingle Bells", src: "./audio/jingle-bells.mp3", note: "Одна песня. Играет по кругу без конца." },
];

/* ---------- Плавающая панель управления музыкой ---------- */
const MusicBar = (() => {
  let bar = null, toggleBtn = null, chevronBtn = null, textEl = null, active = null;
  let collapseTimer = null, swallowClick = false, inited = false, hovered = false;
  const controllers = {};
  function setCollapsed(collapsed) {
    if (!bar) return;
    bar.classList.toggle("is-collapsed", collapsed);
  }
  /* Раскрыть панель. */
  function expand() {
    clearTimeout(collapseTimer);
    setCollapsed(false);
  }
  /* Свернуть панель через ms миллисекунд. Пока мышка на панели, не сворачиваем. */
  function scheduleCollapse(ms) {
    clearTimeout(collapseTimer);
    if (!bar || bar.hidden) return;
    collapseTimer = setTimeout(() => { if (!hovered) setCollapsed(true); }, ms);
  }
  function refresh() {
    const ctrl = controllers[active];
    if (!bar || !ctrl) { if (bar) bar.hidden = true; return; }
    const cur = ctrl.current();
    if (textEl) textEl.textContent = cur.artist + " — " + cur.title;
    if (toggleBtn) {
      toggleBtn.innerHTML = ctrl.isPlaying()
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="4" width="2" height="16"></rect><rect x="13" y="4" width="2" height="16"></rect></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="8 5 19 12 8 19"></polygon></svg>';
    }
    if (chevronBtn) {
      const isCollapsed = bar.classList.contains("is-collapsed");
      chevronBtn.innerHTML = isCollapsed
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
    }
    bar.hidden = false;
  }
  function init() {
    if (inited) return;
    bar = document.getElementById("music-bar");
    toggleBtn = document.getElementById("music-bar-toggle");
    chevronBtn = document.getElementById("music-bar-chevron");
    textEl = document.getElementById("music-bar-text");
    if (!bar || !toggleBtn || !chevronBtn) return;
    inited = true;
    /* Если панель свёрнута, первое касание только раскрывает её. */
    bar.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") hovered = false;
      if (bar.classList.contains("is-collapsed")) {
        swallowClick = true;
        expand();
        scheduleCollapse(5000);
      } else {
        scheduleCollapse(5000);
      }
    }, true);
    toggleBtn.addEventListener("click", () => {
      if (swallowClick) { swallowClick = false; return; }
      const c = controllers[active]; if (c) c.toggle();
      scheduleCollapse(5000);
    });
    chevronBtn.addEventListener("click", () => {
      const isCollapsed = bar.classList.contains("is-collapsed");
      setCollapsed(!isCollapsed);
      if (!isCollapsed) expand(); else scheduleCollapse(5000);
    });
    /* Только настоящая мышка держит панель раскрытой. Касание пальцем — нет. */
    bar.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || bar.hidden) return;
      hovered = true;
      expand();
    });
    bar.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      hovered = false;
      scheduleCollapse(1200);
    });
    bar.addEventListener("focusin", () => { expand(); scheduleCollapse(5000); });
    bar.addEventListener("focusout", () => scheduleCollapse(1200));
    window.addEventListener("blur", () => { hovered = false; scheduleCollapse(1200); });
    setCollapsed(true);
  }
  return {
    init,
    register(name, ctrl) { controllers[name] = ctrl; },
    show(name) {
      init();
      active = name;
      refresh();
      expand();
      scheduleCollapse(5000);
    },
    refresh() { init(); refresh(); },
  };
})();

function initPlayer() {
  const listEl = document.getElementById("playlist-list");
  const audio = document.getElementById("player-audio");
  const playBtn = document.getElementById("player-play");
  const prevBtn = document.getElementById("player-prev");
  const nextBtn = document.getElementById("player-next");
  const titleEl = document.getElementById("player-title");
  const artistEl = document.getElementById("player-artist");
  const statusEl = document.getElementById("player-status");
  const progress = document.getElementById("player-progress");
  const curEl = document.getElementById("player-time-current");
  const totEl = document.getElementById("player-time-total");
  if (!listEl || !audio || !playBtn) return;
  audio.loop = true;

  let index = 0;
  let seeking = false;

  function fmt(sec) {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function playTrack() {
    DashaPlayer.stop();
    MusicBar.show("winter");
    return audio.play().then(() => MusicBar.refresh()).catch(() => { MusicBar.refresh(); });
  }

  function renderList() {
    listEl.innerHTML = "";
    PLAYER_TRACKS.forEach((track, i) => {
      const li = document.createElement("li");
      li.className = "playlist__item" + (i === index ? " is-active" : "");
      li.innerHTML =
        '<span class="playlist__num" aria-hidden="true">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<div class="playlist__info">' +
          '<span class="playlist__artist">' + track.artist + '</span>' +
          '<span class="playlist__title">' + track.title + '</span>' +
          '<span class="playlist__note">' + track.note + '</span>' +
        '</div>' +
        '<button class="btn btn--ghost btn--small playlist__play" type="button" data-index="' + i + '">' + (i === index && !audio.paused ? "|| Пауза" : "> Играть") + '</button>';
      listEl.appendChild(li);
    });
    listEl.querySelectorAll(".playlist__play").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.index);
        if (i === index && !audio.paused) { audio.pause(); }
        else if (i === index) { playTrack(); }
        else { load(i); playTrack(); }
      });
    });
  }

  function load(i) {
    const t = PLAYER_TRACKS[index];
    audio.src = t.src;
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    statusEl.textContent = "Загрузка…";
    progress.value = 0;
    curEl.textContent = "0:00";
    totEl.textContent = "0:00";
    renderList();
  }

  function syncPlayBtn() {
    playBtn.textContent = audio.paused ? ">" : "||";
    statusEl.textContent = audio.paused ? "Пауза" : "Играет";
    renderList();
    MusicBar.refresh();
  }

  playBtn.addEventListener("click", () => {
    if (audio.paused) playTrack(); else audio.pause();
  });
  prevBtn.addEventListener("click", () => { load(index - 1); playTrack(); });
  nextBtn.addEventListener("click", () => { load(index + 1); playTrack(); });

  audio.addEventListener("ended", () => { load(index + 1); playTrack(); });
  audio.addEventListener("play", syncPlayBtn);
  audio.addEventListener("pause", syncPlayBtn);
  audio.addEventListener("loadedmetadata", () => { totEl.textContent = fmt(audio.duration); });
  audio.addEventListener("timeupdate", () => {
    if (seeking) return;
    curEl.textContent = fmt(audio.currentTime);
    if (audio.duration) progress.value = (audio.currentTime / audio.duration) * 100;
  });
  progress.addEventListener("input", () => {
    seeking = true;
    if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration;
    curEl.textContent = fmt(audio.currentTime);
  });
  progress.addEventListener("change", () => { seeking = false; });

  load(0);
  MusicBar.register("winter", {
    isPlaying: () => !audio.paused,
    toggle: () => { if (audio.paused) playTrack(); else audio.pause(); },
    next: () => { load(index + 1); playTrack(); },
    current: () => PLAYER_TRACKS[index],
  });
}

/* ---------- Плеер Даши (её 17 треков, локальные файлы) ---------- */
const DASHA_TRACKS = [
  { title: "Дайте танк (!)", artist: "Маленький", file: "./audio/dasha/01.m4a" },
  { title: "Фейерверк", artist: "Электрофорез", file: "./audio/dasha/02.m4a" },
  { title: "Всё было так", artist: "Электрофорез", file: "./audio/dasha/03.m4a" },
  { title: "По разбитым зеркалам", artist: "Электрофорез, Женя Меркель", file: "./audio/dasha/04.m4a" },
  { title: "The Feels Sexy", artist: "SuperSolar", file: "./audio/dasha/05.m4a" },
  { title: "Ты лети", artist: "BUINAGOLOVUSHKA", file: "./audio/dasha/06.m4a" },
  { title: "Вселенная бесконечна?", artist: "Noize MC", file: "./audio/dasha/07.m4a" },
  { title: "Чёрная луна", artist: "Агата Кристи", file: "./audio/dasha/08.m4a" },
  { title: "Весна", artist: "Русский Размер", file: "./audio/dasha/09.m4a" },
  { title: "Ах, Россия-матушка!", artist: "DEAD BLONDE", file: "./audio/dasha/10.m4a" },
  { title: "Oblivion", artist: "Grimes", file: "./audio/dasha/11.m4a" },
  { title: "You Are My Destiny", artist: "Paul Anka", file: "./audio/dasha/12.m4a" },
  { title: "Forever (Single Version)", artist: "The Little Dippers", file: "./audio/dasha/13.m4a" },
  { title: "Зима", artist: "KSB muzic", file: "./audio/dasha/14.m4a" },
  { title: "Я хочу быть с тобой", artist: "Nautilus Pompilius", file: "./audio/dasha/15.m4a" },
  { title: "Снег растаял на плечах", artist: "DEAD BLONDE", file: "./audio/dasha/16.m4a" },
  { title: "Музыка нас связала", artist: "Мираж", file: "./audio/dasha/17.m4a" },
];

const DashaPlayer = (() => {
  let audio = null, listEl = null, playBtn = null, statusEl = null, index = 0, loaded = false;
  function renderList() {
    if (!listEl) return;
    listEl.innerHTML = "";
    DASHA_TRACKS.forEach((t, i) => {
      const li = document.createElement("li");
      li.className = "playlist__item" + (i === index ? " is-active" : "");
      li.innerHTML = '<span class="playlist__num">' + String(i+1).padStart(2,"0") + '</span><div class="playlist__info"><span class="playlist__artist">' + t.artist + '</span><span class="playlist__title">' + t.title + '</span></div><button class="btn btn--ghost btn--small playlist__play" type="button">></button>';
      li.querySelector("button").addEventListener("click", () => { if (i === index && !audio.paused) audio.pause(); else { load(i); play(); } });
      listEl.appendChild(li);
    });
  }
  function load(i) {
    index = (i + DASHA_TRACKS.length) % DASHA_TRACKS.length;
    audio.src = DASHA_TRACKS[index].file;
    loaded = true;
    if (playBtn) playBtn.textContent = (audio.paused ? "> " : "|| ") + DASHA_TRACKS[index].title;
    renderList();
  }
  function play() {
    const winterAudio = document.getElementById("player-audio");
    if (winterAudio && !winterAudio.paused) winterAudio.pause();
    MusicBar.show("dasha");
      audio.play().then(() => { if (statusEl) statusEl.textContent = "Играет: " + DASHA_TRACKS[index].title; if (playBtn) playBtn.textContent = "|| " + DASHA_TRACKS[index].title; MusicBar.refresh(); }).catch(() => { if (statusEl) statusEl.textContent = "Браузер не дал автозапуск без клика. Нажмите > на панели внизу — песня включится."; MusicBar.refresh(); });
  }
  return {
    init() {
      audio = document.getElementById("girl-audio");
      listEl = document.getElementById("girl-playlist");
      playBtn = document.getElementById("girl-play-btn");
      statusEl = document.getElementById("girl-player-status");
      if (!audio || !listEl || !playBtn) return;
      playBtn.addEventListener("click", () => { if (!loaded) load(0); if (audio.paused) play(); else audio.pause(); });
      audio.addEventListener("ended", () => { load(index + 1); play(); });
      audio.addEventListener("play", () => { if (playBtn) playBtn.textContent = "|| " + DASHA_TRACKS[index].title; renderList(); MusicBar.refresh(); });
      audio.addEventListener("pause", () => { if (playBtn) playBtn.textContent = "> " + DASHA_TRACKS[index].title; renderList(); MusicBar.refresh(); });
      load(0);
      MusicBar.register("dasha", {
        isPlaying: () => !audio.paused,
        toggle: () => { if (audio.paused) play(); else audio.pause(); },
        next: () => { load(index + 1); play(); },
        current: () => DASHA_TRACKS[index],
      });
    },
    start() { if (!audio) return; if (!loaded) load(0); play(); },
    stop() { if (audio && !audio.paused) audio.pause(); },
  };
})();

/* ---------- Запуск ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const senderDisplay = document.getElementById("sender-name-display");
  const closingMessage = document.getElementById("closing-message");
  if (senderDisplay) senderDisplay.textContent = GIFT_CONFIG.senderName;
  if (closingMessage) closingMessage.textContent = GIFT_CONFIG.closingMessage;

  // Set initial volume for shared audio
  const wa = document.getElementById("player-audio");
  if (wa) {
    try { wa.volume = 0.5; } catch (_) {}
  }

  // Achievement UI setup
  const achBtn = document.getElementById("achievements-btn");
  const achCount = document.getElementById("achievements-count");
  const achToast = document.getElementById("achievement-toast");
  const achToastIcon = document.getElementById("achievement-toast-icon");
  const achToastTitle = document.getElementById("achievement-toast-title");
  const achToastDesc = document.getElementById("achievement-toast-desc");
  const achModal = document.getElementById("achievement-modal");
  const achModalList = document.getElementById("achievement-modal-list");

  function renderAchModal() {
    if (!achModalList) return;
    achModalList.innerHTML = ACHIEVEMENTS.map(a => {
      const unlocked = achIsUnlocked(a.id);
      return `
        <div class="achievement-item ${unlocked ? "unlocked" : "locked"}">
          <div class="achievement-item__icon">${iconHtml(a.icon, 24)}</div>
          <div class="achievement-item__info">
            <div class="achievement-item__title">${a.title}</div>
            <div class="achievement-item__desc">${a.desc}</div>
          </div>
          <span class="achievement-item__status">${unlocked ? "Открыто" : "Заблокировано"}</span>
        </div>
      `;
    }).join("");
    const count = ACHIEVEMENTS.filter(a => achIsUnlocked(a.id)).length;
    if (achCount) achCount.textContent = `${count}/6`;
  }

  achOnUnlock((id) => {
    const a = ACHIEVEMENTS.find(x => x.id === id);
    if (!a) return;
    if (achBtn) achBtn.classList.add("achievement-new");
    if (achToastIcon) achToastIcon.innerHTML = iconHtml(a.icon, 32);
    if (achToastTitle) achToastTitle.textContent = a.title;
    if (achToastDesc) achToastDesc.textContent = a.desc;
    if (achToast) {
      achToast.style.display = "block";
      setTimeout(() => { achToast.style.display = "none"; }, 4000);
    }
    renderAchModal();
  });

  renderAchModal();

  if (achBtn) {
    achBtn.addEventListener("click", () => {
      achModal.style.display = achModal.style.display === "flex" ? "none" : "flex";
    });
  }

  // 1. Подарочная обёртка
  const introOverlay = document.getElementById("intro-overlay");
  const openGiftBtn = document.getElementById("open-gift-btn");
  document.body.classList.add("is-locked");

  openGiftBtn.addEventListener("click", () => {
    /* Первая кнопка: включаем Jingle Bells и заранее открываем звук курантов. Телефон разрешает звук после нажатия на этой же странице. */
    try {
      const wa = document.getElementById("player-audio");
      if (wa) {
        wa.volume = 0.5;
        wa.loop = true;
        if (wa.paused) { wa.play().then(() => MusicBar.refresh()).catch(() => {}); }
      }
    } catch (_) {}
    try { Celeb.unlockAudio(); } catch (_) {}
    introOverlay.classList.add("is-opened");
    document.body.classList.remove("is-locked");
    FX.burst(window.innerWidth / 2, window.innerHeight * 0.45, 110);
    setTimeout(() => {
      introOverlay.style.display = "none";
      // Гарантированно показать все элементы с reveal после закрытия интро-оверлея
      document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("is-visible");
      });
    }, 750);
  });

  // Снег включен по умолчанию
  FX.setSnow(true);

  const snowToggle = document.getElementById("snow-toggle");
  if (snowToggle) {
    snowToggle.addEventListener("click", () => {
      const on = FX.toggleSnow();
      snowToggle.classList.toggle("is-off", !on);
      snowToggle.setAttribute("aria-pressed", String(on));
      const label = snowToggle.querySelector(".icon-btn__label");
      if (label) label.textContent = on ? "Снег" : "Снег выкл";
    });
  }

  // 3. Секции
  initReveal();
  initCountdown();
  initTree();
  initHubCards();
  initPredictions();
  MusicBar.init();
  initPlayer();
  DashaPlayer.init();
  initMarquee();
  initRouter();

  // 4. Финальный салют
  const closingCanvas = document.getElementById("closing-fireworks");
  const closingCtx = closingCanvas ? closingCanvas.getContext("2d") : null;
  let closingFireworks = [], closingRaf = null;

  function resizeClosing() {
    if (!closingCanvas || !closingCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    closingCanvas.width = window.innerWidth * dpr;
    closingCanvas.height = window.innerHeight * dpr;
    closingCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchClosing(x, y, count) {
    if (!closingCtx) return;
    const color = FIREWORKS_COLORS[Math.floor(Math.random() * FIREWORKS_COLORS.length)];
    for (let i = 0; i < (count || 80); i += 1) {
      const angle = (Math.PI * 2 * i) / (count || 80) + Math.random() * 0.3;
      const speed = 4 + Math.random() * 8;
      closingFireworks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        life: 1,
        decay: 0.006 + Math.random() * 0.006,
        size: 3 + Math.random() * 5,
        color,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.4,
        shape: Math.random() > 0.3 ? "rect" : "circle"
      });
    }
  }

  function drawClosing() {
    if (!closingCtx) return;
    closingCtx.clearRect(0, 0, closingCanvas.width, closingCanvas.height);
    closingCtx.globalCompositeOperation = "lighter";
    let alive = false;
    for (let i = closingFireworks.length - 1; i >= 0; i -= 1) {
      const p = closingFireworks[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.vx *= 0.97; p.life -= p.decay; p.rotation += p.vRot;
      if (p.life <= 0) { closingFireworks.splice(i, 1); continue; }
      alive = true;
      closingCtx.globalAlpha = Math.max(0, p.life);
      closingCtx.fillStyle = p.color;
      if (p.shape === "rect") {
        closingCtx.fillRect(p.x - p.size / 2, p.y - p.size / 3, p.size, p.size * 0.7);
      } else {
        closingCtx.beginPath();
        closingCtx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        closingCtx.fill();
      }
    }
    closingCtx.globalAlpha = 1;
    closingCtx.globalCompositeOperation = "source-over";
    if (alive) closingRaf = requestAnimationFrame(drawClosing); else closingRaf = null;
  }

  function burstClosing(x, y, count = 120) {
    launchClosing(x, y, count);
    setTimeout(() => launchClosing(x * 0.6, y * 0.7, 90), 250);
    setTimeout(() => launchClosing(x * 1.4, y * 0.7, 90), 500);
    setTimeout(() => launchClosing(x, y * 0.5, 100), 750);
    if (!closingRaf) drawClosing();
  }

  window.addEventListener("resize", resizeClosing);
  resizeClosing();

  // Автоматический салют при загрузке最終 секции
  setTimeout(() => burstClosing(window.innerWidth / 2, window.innerHeight * 0.35, 140), 800);

  document.getElementById("celebrate-again-btn").addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    achUnlock("fireworks");
    burstClosing(window.innerWidth / 2, window.innerHeight * 0.5, 160);
    // Повторный залп через короткий интервал для каскадного эффекта
    setTimeout(() => burstClosing(window.innerWidth * 0.35, window.innerHeight * 0.45, 100), 150);
    setTimeout(() => burstClosing(window.innerWidth * 0.65, window.innerHeight * 0.45, 100), 300);
  });
});

/* ---------- Новогодняя анимация 2027: цифры, гирлянды, салюты, куранты ---------- */
/* 1) Сама показывается только 1 января 2027: в 00:00 и при входе в этот день (время браузера каждого). После 1 января — только по кнопке админа.
    2) Включает админ со своего IP кнопкой в шапке «Анимация» — флаг лежит в общей базе
      Firebase (Realtime Database, путь celebration), все сайты спрашивают его каждые 5 секунд.
   3) Без базы работает так: у админа свой показ, у остальных — только 1 января. */
const Celeb = (() => {
  const FLAG_URL = "https://ny2027girl-default-rtdb.firebaseio.com/celebration.json";
  const DB_BASE = "https://ny2027girl-default-rtdb.firebaseio.com";
  const FIREWORKS_COLORS = ["#f2c76e", "#7fe3cb", "#ff9f8f", "#9fd0ff", "#fff6ec", "#ffb3d9"];
  let overlay = null, canvas = null, ctx = null, closeBtn = null, soundBtn = null, noteEl = null;
  let adminBtn = null, isAdmin = false, showing = false, shownThisSession = false;
  let phase = "clock", showStartMs = 0, lastStrikeIdx = 0;
  const STRIKE_START = 21.1;
  const STRIKE_TIMES = [21.1, 24.9, 28.3, 31.7, 35.1, 38.5, 41.9, 45.2, 48.5, 51.8, 55.1, 58.5];
  let flagOn = false, lastFlagVersion = 0, adminClosedOnce = false, rafId = null, fireworks = [], spawnTimer = null;
  let visitorId = "", myIp = "", isBlocked = false, banOverlayEl = null, lastVisitSent = 0;
  let audioCtx = null, chimeTimer = null, chimeCount = 0, soundOn = false, chimeWanted = false, soundCdUntil = 0, soundCdTimer = null, silentUnlocking = false, silentUnlocked = false;

  function isAutoCelebDay() {
    const now = new Date();
    return now.getFullYear() === 2027 && now.getMonth() === 0 && now.getDate() === 1;
  }

  /* --- Салюты на своём canvas поверх экрана --- */
  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = Math.min(window.innerWidth, 1100) * dpr;
    canvas.height = Math.min(window.innerHeight, 1100) * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launch() {
    const w = window.innerWidth, h = window.innerHeight;
    const x = w * (0.12 + Math.random() * 0.76);
    const y = h * (0.15 + Math.random() * 0.45);
    const color = FIREWORKS_COLORS[Math.floor(Math.random() * FIREWORKS_COLORS.length)];
    const count = 55 + Math.floor(Math.random() * 25);
    if (fireworks.length > 420) return;
    fireworks.push({ flash: true, x, y, r: 2, life: 1, decay: 0.07, color });
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.1;
      const inner = Math.random() < 0.3;
      const base = inner ? 1.4 + Math.random() * 1.2 : 2.6 + Math.random() * 3.2;
      const speed = base + Math.random() * 0.8;
      fireworks.push({
        x, y, px: x, py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (inner ? 0.2 : 0),
        life: 1,
        decay: inner ? 0.012 + Math.random() * 0.01 : 0.006 + Math.random() * 0.008,
        size: inner ? 1.6 + Math.random() * 1.2 : 2.2 + Math.random() * 1.8,
        color: Math.random() > 0.25 ? color : FIREWORKS_COLORS[Math.floor(Math.random() * FIREWORKS_COLORS.length)],
      });
    }
  }


  /* --- Сцена по времени курантов: мелодия -> циферблат к 12:00 -> удары, салют, надпись --- */
  function audioPos() {
    if (chimeAudio && isFinite(chimeAudio.currentTime) && chimeAudio.currentTime > 0) return chimeAudio.currentTime;
    return (Date.now() - showStartMs) / 1000;
  }
  function setClockHands(progress) {
    const hourEl = document.getElementById("celeb-hour-hand");
    const minuteEl = document.getElementById("celeb-minute-hand");
    const minuteAngle = 330 + progress * 30;
    const hourAngle = 357.5 + progress * 2.5;
    if (minuteEl) minuteEl.setAttribute("transform", "rotate(" + minuteAngle.toFixed(2) + " 200 200)");
    if (hourEl) hourEl.setAttribute("transform", "rotate(" + hourAngle.toFixed(2) + " 200 200)");
  }
  function strikeMoment() {
    phase = "struck";
    if (overlay) overlay.dataset.phase = "struck";
    launch(); launch(); launch();
  }
  function syncSequence() {
    if (!showing) return;
    const pos = audioPos();
    if (phase === "clock") {
      setClockHands(Math.min(1, Math.max(0, pos / STRIKE_START)));
      if (pos >= STRIKE_START) strikeMoment();
    }
    if (phase === "struck") {
      let idx = 0;
      STRIKE_TIMES.forEach((t) => { if (pos >= t) idx += 1; });
      if (idx > lastStrikeIdx) {
        if (lastStrikeIdx > 0) { launch(); }
        lastStrikeIdx = idx;
      }
    }
  }

  function drawFireworks() {
    if (!showing) return;
    syncSequence();
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (let i = fireworks.length - 1; i >= 0; i -= 1) {
      const p = fireworks[i];
      p.life -= p.decay;
      if (p.life <= 0) { fireworks.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.flash) {
        p.r += 2.4;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
        continue;
      }
      p.px = p.x; p.py = p.y;
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.045; p.vx *= 0.985; p.vy *= 0.994;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1, p.size * 0.55);
      ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    rafId = requestAnimationFrame(drawFireworks);
  }

  /* --- Гирлянды сверху и снизу --- */
  function buildGarlands() {
    ["celeb-garland", "celeb-garland-bottom"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = "";
      const colors = ["#f2c76e", "#7fe3cb", "#ff9f8f", "#9fd0ff", "#ffb3d9"];
      const n = Math.max(8, Math.floor(window.innerWidth / 56));
      for (let i = 0; i < n; i += 1) {
        const b = document.createElement("span");
        b.className = "celeb__bulb";
        const c = colors[i % colors.length];
        b.style.background = c;
        b.style.color = c;
        b.style.animationDelay = (i % 5) * 0.18 + "s";
        el.appendChild(b);
      }
    });
  }

  /* --- Куранты: настоящий MP3 (бой на Красной площади + 12 ударов). --- */
  let chimeAudio = null;
  function pauseAllMusic() {
    ["player-audio", "girl-audio"].forEach((id) => {
      const a = document.getElementById(id);
      if (a && !a.paused) { try { a.pause(); } catch (_) {} }
    });
    try { if (typeof MusicBar !== "undefined") MusicBar.refresh(); } catch (_) {}
  }

  function ensureChimeAudio() {
    if (!chimeAudio) {
      chimeAudio = document.getElementById("celeb-audio") || new Audio("music/kuranty.mp3");
      chimeAudio.preload = "auto";
      chimeAudio.addEventListener("playing", () => { if (!silentUnlocking) { soundOn = true; updateSoundBtn(); } });
      chimeAudio.addEventListener("pause", () => { if (!silentUnlocking) { soundOn = false; updateSoundBtn(); } });
      chimeAudio.addEventListener("ended", () => { soundOn = false; soundCdUntil = 0; if (soundCdTimer) { clearInterval(soundCdTimer); soundCdTimer = null; } updateSoundBtn(); resumeJingleBells(); });
      chimeAudio.addEventListener("error", () => { soundOn = false; updateSoundBtn(); });
    }
    return chimeAudio;
  }
  function playChimes() {
    ["player-audio", "girl-audio"].forEach((id) => { const a0 = document.getElementById(id); if (a0 && !a0.paused) { try { a0.pause(); } catch (_) {} } });
    const a = ensureChimeAudio();
    try { a.volume = 1; } catch (_) {}
    try { a.currentTime = 0; } catch (_) {}
    let p;
    try { p = a.play(); } catch (_) { p = null; }
    if (p && p.catch) {
      p.catch(() => {
        soundOn = false;
        soundCdUntil = 0; if (soundCdTimer) { clearInterval(soundCdTimer); soundCdTimer = null; }
        updateSoundBtn();
        resumeJingleBells();
        if (noteEl && showing) noteEl.textContent = "Куранты не заиграли сами. Нажми кнопку «Включить куранты».";
      });
    }
  }
  function resumeJingleBells() {
    const wa = document.getElementById("player-audio");
    if (!wa) return;
    try {
      wa.loop = true;
      if (wa.paused) wa.play().then(() => { try { MusicBar.refresh(); } catch (_) {} }).catch(() => {});
      else { try { MusicBar.refresh(); } catch (_) {} }
    } catch (_) {}
  }
  function stopChimes() {
    if (chimeAudio) { try { chimeAudio.pause(); chimeAudio.currentTime = 0; } catch (_) {} }
  }
  function updateSoundBtn() {
    if (!soundBtn) return;
    const left = Math.max(0, Math.ceil((soundCdUntil - Date.now()) / 1000));
    if (left > 0) {
      soundBtn.disabled = true;
      soundBtn.textContent = "Куранты играют (" + left + " сек)";
      if (!soundCdTimer) {
        soundCdTimer = setInterval(() => {
          if (Date.now() >= soundCdUntil) {
            clearInterval(soundCdTimer); soundCdTimer = null;
            soundCdUntil = 0;
          }
          updateSoundBtn();
        }, 500);
      }
      return;
    }
    soundBtn.disabled = false;
    soundBtn.textContent = "Включить куранты";
  }
  function unlockAudio() { unlockChimeAudio(); }
  function startSoundFromGesture() {
    if (Date.now() < soundCdUntil) return;
    soundCdUntil = Date.now() + 60000;
    updateSoundBtn();
    phase = "clock";
    lastStrikeIdx = 0;
    showStartMs = Date.now();
    if (overlay) overlay.dataset.phase = "clock";
    playChimes();
  }
  function unlockChimeAudio() {
    if (silentUnlocked) return;
    const a = ensureChimeAudio();
    silentUnlocking = true;
    const oldVol = a.volume;
    try { a.volume = 0; } catch (_) {}
    let p;
    try { p = a.play(); } catch (_) { p = null; }
    const ok = () => { silentUnlocked = true; silentUnlocking = false; try { a.pause(); a.currentTime = 0; a.volume = oldVol; } catch (_) {} if (showing && chimeWanted && !soundOn && Date.now() >= soundCdUntil) startSoundFromGesture(); };
    const fail = () => { silentUnlocking = false; try { a.volume = oldVol; } catch (_) {} };
    if (p && p.then) p.then(ok).catch(fail); else if (!chimeAudio.paused) ok(); else fail();
  }

  /* --- Показ --- */
  function show(source) {
    if (!overlay || showing || isBlocked) return;
    showing = true;
    shownThisSession = true;
    phase = "clock";
    lastStrikeIdx = 0;
    showStartMs = Date.now();
    overlay.dataset.phase = "clock";
    overlay.hidden = false;
    document.body.classList.add("is-locked");
    resize();
    buildGarlands();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(drawFireworks);
    setClockHands(0);
    if (spawnTimer) clearInterval(spawnTimer);
    spawnTimer = setInterval(() => { if (phase === "struck") launch(); }, 2000);
    pauseAllMusic();
    if (soundBtn) soundBtn.hidden = source === "admin-preview-disabled";
    updateSoundBtn();
         if (noteEl) noteEl.textContent = (source === "flag" ? "Анимацию включил админ для всех " : "") + "Куранты пытаются играть сами. Если телефон молчит — нажми «Включить куранты».";
    /* Куранты сами: пробуем играть сразу при показе. Телефон может запретить звук без касания — тогда играет по кнопке или после первого касания экрана. */
    chimeWanted = true;
    soundOn = false;
    updateSoundBtn();
    playChimes();
    if (closeBtn) closeBtn.focus();
  }

  function hide() {
    if (!overlay || !showing) return;
    showing = false;
    chimeWanted = false;
    overlay.hidden = true;
    document.body.classList.remove("is-locked");
    const wasSoundOn = soundOn;
    stopChimes();
    soundOn = false;
    if (wasSoundOn) resumeJingleBells();
    updateSoundBtn();
    if (spawnTimer) { clearInterval(spawnTimer); spawnTimer = null; }
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    fireworks = [];
    phase = "clock";
    if (overlay) overlay.dataset.phase = "clock";
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /* --- Общий флаг у всех (Firebase Realtime Database) --- */
  async function readFlag() {
    try {
      const res = await fetch(FLAG_URL, { cache: "no-store" });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    }
  }

  async function writeState(patch) {
    const fresh = (await readFlag()) || {};
    const now = Date.now();
    const payload = Object.assign({}, fresh, { src: "admin", v: now }, patch || {});
    if (patch && patch.cmd) payload.cmdV = now;
    else if (patch && payload.cmd) { payload.cmd = ""; payload.cmdV = 0; }
    const res = await fetch(FLAG_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("flag write failed " + res.status);
    return res.json();
  }

  let flagPrimed = false, lastCmdV = 0, panelState = { snow: null, banner: "" };

  function applySnow(flag) {
    if (typeof flag.snow === "boolean" && flag.snow !== panelState.snow) {
      panelState.snow = flag.snow;
      try { FX.setSnow(flag.snow); } catch (_) {}
      const t = document.getElementById("snow-icon");
      const b = document.getElementById("snow-toggle");
      if (t) t.textContent = flag.snow ? "снег" : "выкл";
      if (b) { b.classList.toggle("is-off", !flag.snow); b.setAttribute("aria-pressed", String(flag.snow)); }
    }
  }

  function applyBanner(flag) {
    const text = typeof flag.banner === "string" ? flag.banner.trim() : "";
    panelState.banner = text;
    const el = document.getElementById("admin-banner");
    if (!el) return;
    if (text) { el.textContent = text; el.hidden = false; } else { el.hidden = true; }
  }

  function execCmd(cmd) {
    if (cmd === "fireworks") {
      try {
        FX.burst(window.innerWidth / 2, window.innerHeight * 0.45, 120);
        setTimeout(() => FX.burst(window.innerWidth * 0.3, window.innerHeight * 0.4, 90), 350);
        setTimeout(() => FX.burst(window.innerWidth * 0.7, window.innerHeight * 0.4, 90), 700);
      } catch (_) {}
    } else if (cmd === "stopMusic") {
      pauseAllMusic();
    }
  }


  /* --- Баны: посетитель получает id в этом браузере, сайт запоминает вход и проверяет бан --- */
  function getVisitorId() {
    try {
      let id = localStorage.getItem("ny27-visitor-id") || "";
      if (!id) {
        id = "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("ny27-visitor-id", id);
      }
      return id;
    } catch (_) {
      return "v" + Date.now().toString(36);
    }
  }

  function ipKey(ip) {
    return String(ip || "").replace(/[^a-zA-Z0-9]/g, "_") || "unknown";
  }

  function applyBanUI() {
    if (!banOverlayEl) banOverlayEl = document.getElementById("ban-overlay");
    if (banOverlayEl) banOverlayEl.hidden = !isBlocked;
    if (isBlocked) {
      document.body.classList.add("is-locked");
      if (showing) hide();
      pauseAllMusic();
    } else if (!showing) {
      document.body.classList.remove("is-locked");
    }
  }

  async function registerVisit(force) {
    if (!myIp || isBlocked) return;
    const now = Date.now();
    if (!force && now - lastVisitSent < 60000) return;
    lastVisitSent = now;
    try {
      const flag = (await readFlag()) || {};
      const visitors = (flag.visitors && typeof flag.visitors === "object") ? flag.visitors : {};
      visitors[visitorId] = { ip: myIp, ua: String(navigator.userAgent || "").slice(0, 120), last: now };
      const payload = Object.assign({}, flag, { visitors: visitors });
      await fetch(FLAG_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (_) {}
  }

  async function checkBan() {
    try {
      const flag = await readFlag();
      if (!flag || typeof flag !== "object") return;
      const bans = (flag.bans && typeof flag.bans === "object") ? flag.bans : {};
      const banIps = (flag.banIps && typeof flag.banIps === "object") ? flag.banIps : {};
      let blocked = Boolean(visitorId && bans[visitorId]);
      if (!blocked && myIp && banIps[ipKey(myIp)]) blocked = true;
      if (blocked !== isBlocked) {
        isBlocked = blocked;
        applyBanUI();
      }
    } catch (_) {}
  }

  async function identifyVisitor() {
    visitorId = getVisitorId();
    banOverlayEl = document.getElementById("ban-overlay");
    try {
      await checkBan();
    } catch (_) {}
    if (isBlocked) { applyBanUI(); return; }
    try {
      const res = await fetch("https://api.ipify.org?format=json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ip) myIp = String(data.ip);
      }
    } catch (_) {}
    await checkBan();
    if (isBlocked) { applyBanUI(); return; }
    registerVisit(true);
  }

  function handleFlag(flag) {
    if (!flag || typeof flag !== "object") return;
    if (isBlocked) return;
    if (flag.src !== "admin") return;
    const version = Number(flag.v || 0);
    const firstRead = !flagPrimed;
    flagPrimed = true;
    applySnow(flag);
    applyBanner(flag);
    const cmdV = Number(flag.cmdV || 0);
    if (flag.cmd && cmdV && cmdV > lastCmdV) {
      lastCmdV = cmdV;
      let own = false;
      let done = false;
      try {
        own = String(sessionStorage.getItem("adminSentCmdV") || "") === String(cmdV);
        done = String(sessionStorage.getItem("adminDoneCmdV") || "") === String(cmdV);
        if (!done) sessionStorage.setItem("adminDoneCmdV", String(cmdV));
      } catch (_) {}
      if (!firstRead && !own && !done) execCmd(flag.cmd);
    }
    if (version && lastFlagVersion && version <= lastFlagVersion) return;
    lastFlagVersion = version;
    flagOn = Boolean(flag.on);
    refreshAdminBtn();
    refreshPanel();
    // При входе/обновлении не показываем: только если админ включил уже после загрузки страницы.
    if (flagOn && !showing && !firstRead && !adminClosedOnce) show("flag");
    if (!flagOn && showing && !isAutoCelebDay()) hide();
  }

  async function pollFlag() {
    const flag = await readFlag();
    if (flag) handleFlag(flag);
  }

  function refreshAdminBtn() {
    if (!adminBtn) return;
    adminBtn.setAttribute("aria-pressed", String(flagOn));
    adminBtn.title = flagOn ? "Админ-панель" : "Админ-панель";
  }

  function ensureAdminBtn() {
    if (!adminBtn) {
      adminBtn = document.getElementById("admin-celeb-btn");
    }
    return !!adminBtn;
  }

  function refreshPanel() {
    const st = document.getElementById("admin-panel-status");
    if (st) st.textContent = (flagOn ? "Анимация включена у всех." : "Анимация выключена.") +
      " Снег: " + (panelState.snow === false ? "выкл" : "вкл.") +
      (panelState.banner ? " Надпись на сайте есть." : "");
    const t = document.getElementById("admin-panel-toggle");
    if (t) t.textContent = flagOn ? "Выключить анимацию у всех" : "Включить анимацию у всех";
  }

  async function sendCmd(cmd) {
    const saved = await writeState({ cmd });
    try { sessionStorage.setItem("adminSentCmdV", String(saved.cmdV || "")); } catch (_) {}
    handleFlag(saved);
    execCmd(cmd);
  }

  async function onAdminToggle() {
    try {
      const fresh = (await readFlag()) || {};
      const next = !Boolean(fresh.on);
      if (next) adminClosedOnce = false;
      const saved = await writeState({ on: next, cmd: "" });
      handleFlag(saved);
      if (next && !showing) show("flag");
      if (noteEl && showing) noteEl.textContent = next ? "Анимация включена у всех" : "Анимация для всех выключена.";
      if (!next && showing && !isAutoCelebDay()) hide();
      refreshPanel();
    } catch (err) {
      flagOn = !flagOn;
      adminClosedOnce = false;
      refreshAdminBtn();
      if (!showing) show("flag");
      if (noteEl) noteEl.textContent = "Общая база ещё не создана. Пока анимация видна только тебе.";
    }
  }

  function openPanel() { return; }
  function closePanel() {
    const panel = document.getElementById("admin-panel");
    if (panel) panel.hidden = true;
  }

  function initPanel() {}

  async function detectAdmin() {}

  function init() {
    overlay = document.getElementById("celeb-overlay");
    canvas = document.getElementById("celeb-canvas");
    closeBtn = document.getElementById("celeb-close-btn");
    soundBtn = document.getElementById("celeb-sound-btn");
    noteEl = document.getElementById("celeb-admin-note");
    adminBtn = document.getElementById("admin-celeb-btn");
    if (!overlay || !canvas) return;
    ctx = canvas.getContext("2d");
    if (closeBtn) closeBtn.addEventListener("click", () => { adminClosedOnce = true; hide(); });
    if (soundBtn) soundBtn.addEventListener("click", startSoundFromGesture);
    document.addEventListener("pointerdown", unlockChimeAudio, { once: true });
    document.addEventListener("touchend", unlockChimeAudio, { once: true });
    initPanel();
    window.addEventListener("resize", () => { if (showing) { resize(); buildGarlands(); } });
    identifyVisitor();
    setInterval(checkBan, 10000);
    setInterval(() => registerVisit(false), 60000);
    pollFlag();
    setInterval(pollFlag, 5000);
    function autoCheck() {
      if (isAutoCelebDay() && !shownThisSession && !showing) show("auto");
    }
    autoCheck();
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const wait = Math.min(Math.max(midnight - now, 0), 2147483647);
    if (wait <= 86400000) setTimeout(autoCheck, wait);
    setInterval(autoCheck, 30000);
  }

  return { init, show, hide, unlockAudio };
})();

document.addEventListener("DOMContentLoaded", () => {
  try { Celeb.init(); } catch (_) {}
});

window.onerror = function (msg, url, line) {
  console.error("Ошибка:", msg, url, line);
  return false;
};
