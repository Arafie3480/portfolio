const KARLANCER = "https://www.karlancer.com/profile/1231657";
const SIMORGH_DEMO = "https://arafie3480.github.io/Simorgh-Air/";

const cases = {
  institute: {
    tag: { fa: "پروژه کارفرما · نمایش ناشناس", en: "Client project · anonymous view" },
    title: { fa: "سایت مؤسسه فارسی", en: "Persian institute website" },
    shots: [
      { src: "assets/work/institute-home.jpg", fa: "خانه سایت خدماتی", en: "Service-site home" },
      { src: "assets/work/institute-path.jpg", fa: "مسیر همکاری", en: "Collaboration path" },
      { src: "assets/work/institute-next-home.jpg", fa: "پیش‌نمایش Next.js", en: "Next.js preview" }
    ],
    role: {
      fa: "طراحی رابط فارسی، پیاده‌سازی سایت خدماتی، و تحویل پروژه کارلنسر.",
      en: "Persian interface design, service-site implementation, and Karlancer project delivery."
    },
    problem: {
      fa: "مؤسسه به سایتی راست‌چین نیاز داشت که خدمات را روشن کند و مسیر همکاری را از صفحه خانه جدا نشان دهد.",
      en: "The institute needed an RTL site that explained its services and showed a collaboration path apart from the home page."
    },
    decision: {
      fa: "خانه روی معرفی و اقدام اصلی متمرکز شد. مسیر همکاری در صفحه جدا با مراحل مشخص آمد. پیش‌نمایش Next.js رابط اختصاصی را نشان می‌دهد.",
      en: "The home page stayed focused on the offer and the main action. The collaboration path moved to its own page with clear steps. A Next.js preview shows the custom interface."
    },
    outcome: {
      fa: "خانه و مسیر همکاری به‌صورت ناشناس دیده می‌شود. صفحه تماس کارفرما در نمونه‌کار نیامده است.",
      en: "Home and the collaboration path are shown anonymously. The client contact page is not included."
    },
    tech: { fa: "وبزی، رابط فارسی راست‌چین، پیش‌نمایش Next.js", en: "Webzi, RTL Persian interface, Next.js preview" }
  },
  simorgh: {
    tag: { fa: "دموی نمایشی", en: "Showcase demo" },
    title: { fa: "سیمرغ ایر", en: "Simorgh Air" },
    shots: [
      { src: "assets/work/simorgh-home.jpg", fa: "خانه دمو", en: "Demo home" },
      { src: "assets/work/simorgh-destinations.jpg", fa: "مقصدهای محبوب", en: "Popular destinations" }
    ],
    role: {
      fa: "طراحی و پیاده‌سازی رابط فارسی یک دموی مستقل.",
      en: "Design and implementation of a Persian interface for an independent demo."
    },
    problem: {
      fa: "لازم بود یک تجربه رزرو و معرفی مقصد، با خوانایی فارسی و مسیر جست‌وجوی روشن، بدون استفاده از برند واقعی نمایش داده شود.",
      en: "The demo needed a Persian booking and destination experience with clear search, without using a real airline brand."
    },
    decision: {
      fa: "برند ساختگی سیمرغ ایر، هیرو تصویری، و فرم جست‌وجوی پرواز در همان صفحه خانه.",
      en: "A fictional Simorgh Air brand, a photographic hero, and a flight search form on the home page."
    },
    outcome: {
      fa: "دموی زنده برای مشاهده رابط در دسترس است.",
      en: "A live demo is available for viewing the interface."
    },
    tech: { fa: "رابط وب فارسی، HTML، CSS، JavaScript", en: "Persian web interface, HTML, CSS, JavaScript" },
    demo: true
  },
  cafe: {
    tag: { fa: "نرم‌افزار اختصاصی", en: "Custom software" },
    title: { fa: "کافه صفر", en: "Cafe Zero" },
    shots: [
      { src: "assets/work/cafe-zero-main.jpg", fa: "صفحه اصلی صندوق", en: "Main counter screen" }
    ],
    role: {
      fa: "طراحی جریان کار و پیاده‌سازی نرم‌افزار دسکتاپ.",
      en: "Workflow design and desktop software implementation."
    },
    problem: {
      fa: "صندوق کافه به ابزاری نیاز داشت که سفارش، نسیه، و جمع روزانه را در یک صفحه نگه دارد.",
      en: "A cafe counter needed one screen for orders, credit sales, and the daily total."
    },
    decision: {
      fa: "سه ستون برای منو، فاکتور جاری، و سفارش‌های باز؛ با خلاصه فروش نقدی، کارتی، و نسیه در بالای صفحه.",
      en: "Three columns for the menu, the current bill, and open orders, with cash, card, and credit totals at the top."
    },
    outcome: {
      fa: "نرم‌افزار در حال اجرا دیده می‌شود: ثبت قلم، نوع پرداخت، و خلاصه مالی.",
      en: "The running software shows item entry, payment type, and the financial summary."
    },
    tech: { fa: "پایتون، رابط دسکتاپ، پایگاه داده محلی", en: "Python, desktop interface, local database" }
  }
};

const dialog = document.querySelector("#case-dialog");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const languageToggle = document.querySelector(".language-toggle");
let lang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "fa";
let openCase = null;

function t(value) {
  return value[lang];
}

function applyLanguage(next) {
  lang = next;
  localStorage.setItem("portfolio-lang", lang);
  const english = lang === "en";
  document.documentElement.lang = english ? "en" : "fa";
  document.documentElement.dir = english ? "ltr" : "rtl";

  document.querySelectorAll("[data-fa][data-en]").forEach((node) => {
    if (node.matches("title") || node.tagName === "TITLE") return;
    node.textContent = english ? node.dataset.en : node.dataset.fa;
  });

  document.querySelectorAll("[data-fa-aria][data-en-aria]").forEach((node) => {
    node.setAttribute("aria-label", english ? node.dataset.enAria : node.dataset.faAria);
  });

  document.querySelectorAll("[data-fa-alt][data-en-alt]").forEach((node) => {
    node.setAttribute("alt", english ? node.dataset.enAlt : node.dataset.faAlt);
  });

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", english ? description.dataset.en : description.dataset.fa);
  }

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
    const img = document.createElement("img");
    img.src = shot.src;
    img.alt = t(shot);
    shots.append(img);
  });
  if (item.shots.length === 1) shots.style.gridTemplateColumns = "1fr";
  else shots.style.gridTemplateColumns = "";

  const demo = document.querySelector("#dialog-demo");
  const demoLink = document.querySelector("#dialog-demo-link");
  demo.hidden = !item.demo;
  demoLink.href = SIMORGH_DEMO;
}

function syncMenuLabel() {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  const english = lang === "en";
  const label = open
    ? (english ? menuToggle.dataset.enClose : menuToggle.dataset.faClose)
    : (english ? menuToggle.dataset.enAria : menuToggle.dataset.faAria);
  menuToggle.setAttribute("aria-label", label);
}

function closeMenu() {
  mobileNav.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  syncMenuLabel();
}

document.querySelectorAll("[data-case]").forEach((button) => {
  button.addEventListener("click", () => {
    fillDialog(button.dataset.case);
    dialog.showModal();
  });
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  openCase = null;
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  mobileNav.hidden = open;
  syncMenuLabel();
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

languageToggle.addEventListener("click", () => {
  applyLanguage(lang === "fa" ? "en" : "fa");
});

applyLanguage(lang);

void KARLANCER;
