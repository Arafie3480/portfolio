const KARLANCER = "https://www.karlancer.com/profile/1231657";
const SIMORGH_DEMO = "https://arafie3480.github.io/Simorgh-Air/";
const ALLOWED_EXTERNAL = new Set([KARLANCER, SIMORGH_DEMO]);

const cases = {
  institute: {
    tag: { fa: "پروژه کارفرما · وبزی", en: "Client project · Webzi" },
    title: { fa: "ایده آرای آرسس", en: "IAA Future" },
    shots: [
      {
        src: "assets/work/institute-home.jpg?v=52",
        width: 1600,
        height: 1000,
        fa: "خانه ایده آرای آرسس؛ معرفی خدمت و سه مسیر همکاری",
        en: "IAA Future home: service introduction and three collaboration paths"
      },
      {
        src: "assets/work/institute-path.jpg?v=52",
        width: 1600,
        height: 600,
        fa: "صفحه مسیر همکاری با سه گزینه مشخص",
        en: "Collaboration-path page with three clear options"
      }
    ],
    role: {
      fa: "طراحی رابط فارسی، پیاده‌سازی سایت خدماتی، و تحویل برای استفاده بعد از انتشار.",
      en: "Persian interface design, service-site implementation, and a handoff meant to stay usable after launch."
    },
    problem: {
      fa: "ایده آرای آرسس به سایتی راست‌چین نیاز داشت که خدمت را سریع معرفی کند و مسیر همکاری را جدا و مرحله‌به‌مرحله نشان دهد.",
      en: "IAA Future needed an RTL site that introduced the service quickly and showed the collaboration path as its own sequence."
    },
    decision: {
      fa: "معرفی و اقدام اصلی در خانه ماند. همان خانه سه مسیر نخبگان، شرکت‌ها و استادان را نشان می‌دهد و صفحه مسیر همکاری این گزینه‌ها را جدا ادامه می‌دهد.",
      en: "The introduction and main action stayed on the home page. That page also shows three paths: distinguished clients, companies, and faculty. The collaboration-path page continues those options separately."
    },
    outcome: {
      fa: "خانه خدماتی با سه مسیر همکاری، و صفحه جدا برای ادامه همان مسیر، روی وبزی تحویل شد.",
      en: "A service home with three collaboration paths, plus a separate page that continues the same path, was delivered on Webzi."
    },
    tech: { fa: "وبزی، رابط فارسی راست‌چین", en: "Webzi, RTL Persian interface" }
  },
  eodlift: {
    tag: { fa: "پروژه کارفرما · وردپرس و المنتور", en: "Client project · WordPress and Elementor" },
    title: { fa: "اطمینان اوج دماوند", en: "Etminan Owj Damavand" },
    shots: [
      {
        src: "assets/work/eodlift-home.jpg?v=52",
        width: 1600,
        height: 1000,
        fa: "خانه سایت؛ معرفی خدمت نصب، تعمیر و سرویس آسانسور",
        en: "Site home: elevator installation, repair, and service"
      },
      {
        src: "assets/work/eodlift-services.jpg?v=52",
        width: 1600,
        height: 1000,
        fa: "صفحه خدمات با کارت جدا برای هر خدمت",
        en: "Services page with a separate card for each service"
      },
      {
        src: "assets/work/eodlift-products.jpg?v=52",
        width: 1600,
        height: 1000,
        fa: "صفحه محصولات با کارت جدا برای هر محصول",
        en: "Products page with a separate card for each product"
      }
    ],
    role: {
      fa: "طراحی هویت بصری و پیاده‌سازی صفحات فارسی راست‌چین روی وردپرس و المنتور.",
      en: "Visual identity design and Persian right-to-left pages on WordPress and Elementor."
    },
    problem: {
      fa: "شرکت خدمات آسانسور به سایت شرکتی نیاز داشت که خدمت، محصول، و اقدام بعدی را در مسیر روشن نشان دهد.",
      en: "The elevator service company needed a corporate site that showed the service, the product, and the next action on a clear path."
    },
    decision: {
      fa: "خانه روی معرفی خدمت ماند و دو اقدام مشاهده خدمات و مشاهده محصولات گرفت. صفحات خدمات و محصولات هر مورد را با کارت جدا، عنوان، و توضیح کوتاه نشان می‌دهند.",
      en: "The home page stayed on the service introduction and gained two actions: view services and view products. The services and products pages show each item as a separate card with a title and a short description."
    },
    outcome: {
      fa: "خانه، صفحه خدمات، و صفحه محصولات با همین ساختار در این نمونه آمده است. راه تماس کارفرما داخل این صفحه نیست.",
      en: "The home page, services page, and products page are shown here with that structure. The client contact path is not on this page."
    },
    tech: { fa: "وردپرس، المنتور، رابط فارسی راست‌چین", en: "WordPress, Elementor, RTL Persian interface" }
  },
  next: {
    tag: { fa: "پیش‌نمایش محصول وب سفارشی", en: "Custom web product preview" },
    title: { fa: "رابط Next.js ایده آرای آرسس", en: "IAA Future Next.js interface" },
    shots: [
      {
        src: "assets/work/institute-next-home.jpg?v=52",
        width: 1600,
        height: 1000,
        fa: "هیرو پیش‌نمایش؛ پیام اصلی و دو اقدام جدا",
        en: "Preview hero: one main message and two separate actions"
      },
      {
        src: "assets/work/institute-next-path.jpg?v=52",
        width: 1600,
        height: 1000,
        fa: "مسیر همکاری در پیش‌نمایش Next.js، با پنج مرحله مشخص",
        en: "Collaboration path in the Next.js preview, with five clear steps"
      }
    ],
    role: {
      fa: "طراحی و پیش‌نمایش رابط فارسی اختصاصی با Next.js.",
      en: "Design and preview of a custom Persian interface in Next.js."
    },
    problem: {
      fa: "وقتی خروجی باید ساختار اختصاصی داشته باشد، قالب آماده جای پیام اصلی، منوی فارسی، و اقدام جدا را نمی‌دهد.",
      en: "When the output needs a custom structure, a stock theme does not hold the main message, Persian navigation, and a separate action."
    },
    decision: {
      fa: "هیرو روی یک پیام اصلی ماند. «اعلام آمادگی همکاری» و «درباره IAA» دو اقدام جدا شدند. منو فارسی و راست‌چین ماند.",
      en: "The hero stayed on one main message. Collaboration readiness and About IAA became two separate actions. Navigation stayed Persian and RTL."
    },
    outcome: {
      fa: "پیش‌نمایش رابط فارسی با یک پیام اصلی و دو اقدام جدا آماده شد. این نمونه جدا از سایت تحویلی روی وبزی است.",
      en: "A Persian interface preview with one main message and two separate actions was prepared. This sample is separate from the delivered Webzi site."
    },
    tech: { fa: "Next.js، رابط فارسی راست‌چین", en: "Next.js, RTL Persian interface" }
  },
  simorgh: {
    tag: { fa: "دموی نمایشی · برند ساختگی", en: "Showcase demo · fictional brand" },
    title: { fa: "سیمرغ ایر", en: "Simorgh Air" },
    shots: [
      {
        src: "assets/work/simorgh-home.jpg?v=24",
        width: 1600,
        height: 900,
        fa: "خانه دمو؛ پیام سفر و فرم جست‌وجوی پرواز",
        en: "Demo home: travel message and flight search form"
      },
      {
        src: "assets/work/simorgh-destinations.jpg?v=24",
        width: 1600,
        height: 900,
        fa: "مقصدهای محبوب با قیمت شروع و اقدام مشاهده",
        en: "Popular destinations with a starting price and a view action"
      }
    ],
    role: {
      fa: "طراحی و پیاده‌سازی رابط فارسی یک دموی مستقل.",
      en: "Design and implementation of a Persian interface for an independent demo."
    },
    problem: {
      fa: "لازم بود رزرو و معرفی مقصد با متن فارسی خوانا و جست‌وجوی مشخص دیده شود، بدون استفاده از برند هواپیمایی واقعی.",
      en: "Booking and destinations needed readable Persian copy and a clear search, without using a real airline brand."
    },
    decision: {
      fa: "برند ساختگی سیمرغ ایر، تصویر هیرو، و فرم جست‌وجو در خانه آمد. مقصدها با کارت، قیمت شروع، و اقدام مشاهده در ادامه مسیر قرار گرفت.",
      en: "A fictional Simorgh Air brand, a photographic hero, and a search form sit on the home page. Destinations follow as cards with a starting price and a view action."
    },
    outcome: {
      fa: "دموی زنده با جست‌وجوی پرواز و کارت مقصدها برای باز کردن آماده است.",
      en: "A live demo with flight search and destination cards is ready to open."
    },
    tech: { fa: "HTML، CSS، JavaScript، رابط وب فارسی", en: "HTML, CSS, JavaScript, Persian web interface" },
    demo: true
  },
  cafe: {
    tag: { fa: "نرم‌افزار اختصاصی", en: "Custom software" },
    title: { fa: "کافه صفر", en: "Cafe Zero" },
    shots: [
      {
        src: "assets/work/cafe-zero-main.jpg?v=24",
        width: 1276,
        height: 771,
        fa: "صفحه صندوق؛ منو، فاکتور جاری، سفارش‌های باز، و خلاصه مالی",
        en: "Counter screen: menu, current bill, open orders, and financial summary"
      }
    ],
    role: {
      fa: "طراحی جریان کار صندوق و پیاده‌سازی نرم‌افزار دسکتاپ.",
      en: "Counter workflow design and desktop software implementation."
    },
    problem: {
      fa: "صندوق کافه به ابزاری نیاز داشت که سفارش، نسیه، و جمع روزانه را در یک صفحه نگه دارد.",
      en: "A cafe counter needed one screen for orders, credit sales, and the daily total."
    },
    decision: {
      fa: "منو، فاکتور جاری، و سفارش‌های باز در سه ستون آمد. خلاصه فروش نقدی، کارتی، و نسیه بالای صفحه ماند تا وضعیت روز قبل از ثبت سفارش دیده شود.",
      en: "The menu, current bill, and open orders sit in three columns. Cash, card, and credit totals stay at the top so the day is visible before an order is saved."
    },
    outcome: {
      fa: "صندوق در یک صفحه سفارش، نوع پرداخت، مشتری، و خلاصه مالی روزانه را ثبت و نشان می‌دهد.",
      en: "The counter records orders, payment type, customer, and the daily financial summary on one screen."
    },
    tech: { fa: "پایتون، Tkinter، پایگاه داده محلی", en: "Python, Tkinter, local database" }
  },
  psychology: {
    tag: { fa: "LANALANG · نرم‌افزار پژوهشی", en: "LANALANG · research software" },
    title: { fa: "psychology-test", en: "psychology-test" },
    shots: [
      {
        src: "assets/work/psychology-instructions.jpg?v=52",
        width: 1600,
        height: 900,
        fa: "دستور شروع؛ خواندن واژه با صدا و کنترل با صفحه‌کلید",
        en: "Opening instructions: name the word aloud and use the keyboard"
      },
      {
        src: "assets/work/psychology-fixation.jpg?v=52",
        width: 1600,
        height: 900,
        fa: "علامت تثبیت پیش از هر ترایال",
        en: "Fixation mark before each trial"
      },
      {
        src: "assets/work/psychology-word.jpg?v=52",
        width: 1600,
        height: 900,
        fa: "واژه تمرینی روی میدان سیاه",
        en: "A practice word on the black field"
      },
      {
        src: "assets/work/psychology-mask.jpg?v=52",
        width: 1600,
        height: 900,
        fa: "ماسک پس از نمایش کوتاه واژه",
        en: "Mask after the brief word display"
      }
    ],
    role: {
      fa: "ساخت نرم‌افزار آزمایش: زمان‌بندی نمایش، ضبط صدا، و برآورد شروع گفتار.",
      en: "Experiment software: display timing, voice recording, and vocal-onset estimation."
    },
    problem: {
      fa: "پژوهش به اجرایی زمان‌بندی‌شده نیاز داشت که واژه انگلیسی را کوتاه نشان دهد، پاسخ گفتاری را ضبط کند، و شروع صدا را برای بازبینی آماده کند.",
      en: "The study needed a timed run that briefly shows an English word, records the spoken response, and prepares the vocal onset for review."
    },
    decision: {
      fa: "میدان سیاه و متن سفید ماند. هر ترایال با تثبیت شروع می‌شود، واژه کوتاه دیده می‌شود، و ماسک جای آن را می‌گیرد. چهار واژه برای تمرین و سی واژه برای بخش اصلی است.",
      en: "The field stayed black with white type. Each trial starts with fixation, the word appears briefly, and a mask replaces it. Four words are for practice and thirty words are for the main task."
    },
    outcome: {
      fa: "خروجی جلسه، تخمین شروع صدا و فایل‌های بازبینی را کنار هم می‌گذارد. نمره درستی پاسخ دستی است. این نمونه تشخیص بالینی نیست و دقت تأخیر دستگاه ادعا نشده است.",
      en: "A session output places the vocal-onset estimate beside files for review. Response accuracy is scored by hand. This sample is not a clinical diagnosis, and device-latency accuracy is not claimed."
    },
    tech: { fa: "پایتون، PsychoPy، ضبط صدا", en: "Python, PsychoPy, voice recording" }
  }
};

const dialog = document.querySelector("#case-dialog");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const languageToggle = document.querySelector(".language-toggle");
const navLinks = document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]');
let lang = "fa";
try {
  lang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "fa";
} catch (error) {}
let openCase = null;
let lastTrigger = null;

function t(value) {
  return value[lang];
}

function setMeta(selector, attribute) {
  const node = document.querySelector(selector);
  if (!node || !node.dataset.fa || !node.dataset.en) return;
  node.setAttribute(attribute, lang === "en" ? node.dataset.en : node.dataset.fa);
}

function applyLanguage(next) {
  lang = next;
  try {
    localStorage.setItem("portfolio-lang", lang);
  } catch (error) {}
  const english = lang === "en";
  document.documentElement.lang = english ? "en" : "fa";
  document.documentElement.dir = english ? "ltr" : "rtl";

  document.querySelectorAll("[data-fa][data-en]").forEach((node) => {
    if (node.matches("title, meta")) return;
    node.textContent = english ? node.dataset.en : node.dataset.fa;
  });

  document.querySelectorAll("[data-fa-aria][data-en-aria]").forEach((node) => {
    node.setAttribute("aria-label", english ? node.dataset.enAria : node.dataset.faAria);
  });

  document.querySelectorAll("[data-fa-alt][data-en-alt]").forEach((node) => {
    node.setAttribute("alt", english ? node.dataset.enAlt : node.dataset.faAlt);
  });

  setMeta('meta[name="description"]', "content");
  setMeta('meta[property="og:title"]', "content");
  setMeta('meta[property="og:description"]', "content");
  setMeta('meta[name="twitter:title"]', "content");
  setMeta('meta[name="twitter:description"]', "content");

  const title = document.querySelector("title");
  document.title = english ? title.dataset.en : title.dataset.fa;

  languageToggle.setAttribute("aria-pressed", String(english));
  languageToggle.setAttribute("aria-label", english ? "تغییر به فارسی" : "Switch to English");
  languageToggle.querySelector("span").textContent = english ? "FA" : "EN";
  syncMenuLabel();

  if (openCase && dialog.open) fillDialog(openCase);
}

function fillDialog(id) {
  const item = cases[id];
  if (!item) return;
  openCase = id;
  document.querySelector("#dialog-tag").textContent = t(item.tag);
  document.querySelector("#dialog-title").textContent = t(item.title);
  document.querySelector("#dialog-role").textContent = t(item.role);
  document.querySelector("#dialog-problem").textContent = t(item.problem);
  document.querySelector("#dialog-decision").textContent = t(item.decision);
  document.querySelector("#dialog-outcome").textContent = t(item.outcome);
  document.querySelector("#dialog-tech").textContent = t(item.tech);

  const shots = document.querySelector("#dialog-shots");
  shots.replaceChildren();
  item.shots.forEach((shot) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    const caption = document.createElement("figcaption");
    img.src = shot.src;
    img.alt = t(shot);
    img.width = shot.width;
    img.height = shot.height;
    img.decoding = "async";
    caption.textContent = t(shot);
    figure.append(img, caption);
    shots.append(figure);
  });
  shots.classList.toggle("is-single", item.shots.length === 1);

  const demo = document.querySelector("#dialog-demo");
  const demoLink = document.querySelector("#dialog-demo-link");
  demo.hidden = !item.demo;
  demoLink.href = SIMORGH_DEMO;
  demoLink.textContent = lang === "en" ? demoLink.dataset.en : demoLink.dataset.fa;
}

function syncMenuLabel() {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  const english = lang === "en";
  const label = open
    ? (english ? menuToggle.dataset.enClose : menuToggle.dataset.faClose)
    : (english ? menuToggle.dataset.enAria : menuToggle.dataset.faAria);
  menuToggle.setAttribute("aria-label", label);
}

function setMenu(open) {
  mobileNav.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
  syncMenuLabel();
}

function closeMenu() {
  setMenu(false);
}

function openCaseDialog(id, trigger) {
  if (!cases[id]) return;
  lastTrigger = trigger || null;
  fillDialog(id);
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
}

function assertSafeLinks() {
  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("assets/")) return;
    if (!ALLOWED_EXTERNAL.has(href)) {
      link.removeAttribute("href");
    }
  });
}

document.querySelectorAll("[data-case]").forEach((button) => {
  button.addEventListener("click", () => openCaseDialog(button.dataset.case, button));
});

dialog.addEventListener("click", (event) => {
  const rect = dialog.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!inside) dialog.close();
});

dialog.addEventListener("close", () => {
  openCase = null;
  document.body.classList.remove("dialog-open");
  if (lastTrigger) lastTrigger.focus();
  lastTrigger = null;
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  setMenu(!open);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") !== "true") return;
  if (mobileNav.contains(event.target) || menuToggle.contains(event.target)) return;
  closeMenu();
});

languageToggle.addEventListener("click", () => {
  applyLanguage(lang === "fa" ? "en" : "fa");
});

if ("IntersectionObserver" in window) {
  const sections = ["services", "work", "method", "about"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const ratios = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      let currentId = "";
      let best = 0;
      ratios.forEach((ratio, id) => {
        if (ratio > best) {
          best = ratio;
          currentId = id;
        }
      });
      navLinks.forEach((link) => {
        const current = currentId && link.getAttribute("href") === `#${currentId}`;
        if (current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] }
  );
  sections.forEach((section) => observer.observe(section));
}

function setupMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.querySelector(".scroll-progress span");
  const header = document.querySelector(".site-header");

  const updateChrome = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateChrome();
  window.addEventListener("scroll", updateChrome, { passive: true });

  if (reduce) return;
  document.documentElement.classList.add("js-motion");
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        reveal.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
  );
  items.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 50}ms`);
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 80) item.classList.add("is-in");
    else reveal.observe(item);
  });
  window.setTimeout(() => {
    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) item.classList.add("is-in");
    });
  }, 1800);
  window.setTimeout(() => {
    items.forEach((item) => item.classList.add("is-in"));
  }, 5000);
}

assertSafeLinks();
applyLanguage(lang);
setupMotion();
