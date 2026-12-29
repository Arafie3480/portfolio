const KARLANCER = "https://www.karlancer.com/profile/1231657";
const SIMORGH_DEMO = "https://arafie3480.github.io/Simorgh-Air/";
const ALLOWED_EXTERNAL = new Set([KARLANCER, SIMORGH_DEMO]);

const cases = {
  "eodlift": {
    "tag": {
      "fa": "پروژه کارفرما",
      "en": "Client project"
    },
    "title": {
      "fa": "اطمینان اوج دماوند",
      "en": "Etminan Owj Damavand"
    },
    "kind": {
      "fa": "سایت شرکتی خدمات آسانسور",
      "en": "Elevator company website"
    },
    "shots": [
      {
        "src": "assets/work/eodlift-home.webp?v=54",
        "thumb": "assets/work/eodlift-home-sm.webp?v=54",
        "width": 1600,
        "height": 1000,
        "fa": "صفحه اصلی: معرفی خدمات و دو مسیر اصلی",
        "en": "Home: service introduction and two main paths"
      },
      {
        "src": "assets/work/eodlift-services.webp?v=54",
        "thumb": "assets/work/eodlift-services-sm.webp?v=54",
        "width": 1600,
        "height": 1000,
        "fa": "صفحه خدمات، از مشاوره تا اخذ استاندارد",
        "en": "Services, from consultation to certification"
      },
      {
        "src": "assets/work/eodlift-products.webp?v=54",
        "thumb": "assets/work/eodlift-products-sm.webp?v=54",
        "width": 1600,
        "height": 1000,
        "fa": "صفحه محصولات آسانسور و بالابر",
        "en": "Elevator and lift products"
      }
    ],
    "role": {
      "fa": "طراحی هویت بصری و رابط کاربری، و پیاده‌سازی صفحات روی وردپرس و المنتور.",
      "en": "Visual identity and interface design, plus implementation in WordPress and Elementor."
    },
    "problem": {
      "fa": "شرکت به حضوری آنلاین و قابل اعتماد نیاز داشت تا مالکان و سازندگان ساختمان خدمات و محصولاتش را سریع پیدا کنند.",
      "en": "The company needed a credible online presence where building owners and builders could quickly find its services and products."
    },
    "decision": {
      "fa": "صفحه اصلی را روی معرفی شرکت و دو مسیر «خدمات» و «محصولات» متمرکز کردم. هر خدمت و محصول کارت و بخش مستقل دارد و صفحات با المنتور قابل ویرایش‌اند.",
      "en": "I focused the home page on the company and two paths, services and products. Each item has its own card and section, and pages stay editable in Elementor."
    },
    "outcome": {
      "fa": "سایت شرکتی فارسی منتشر شد؛ با صفحه اصلی، خدمات، محصولات، درباره ما و تماس.",
      "en": "A Persian corporate website was launched with home, services, products, about, and contact pages."
    },
    "tech": {
      "fa": "وردپرس، المنتور، HTML و CSS",
      "en": "WordPress, Elementor, HTML and CSS"
    }
  },
  "institute": {
    "tag": {
      "fa": "پروژه کارفرما",
      "en": "Client project"
    },
    "title": {
      "fa": "ایده آرای آرسس",
      "en": "IAA Future"
    },
    "kind": {
      "fa": "سایت مؤسسه علمی",
      "en": "Scientific institute website"
    },
    "shots": [
      {
        "src": "assets/work/institute-home.webp?v=54",
        "thumb": "assets/work/institute-home-sm.webp?v=54",
        "width": 1600,
        "height": 1000,
        "fa": "صفحه اصلی و سه مسیر همکاری",
        "en": "Home and the three collaboration paths"
      },
      {
        "src": "assets/work/institute-path.webp?v=54",
        "thumb": "assets/work/institute-path-sm.webp?v=54",
        "width": 1584,
        "height": 520,
        "fa": "صفحه انتخاب مسیر همکاری",
        "en": "Collaboration path selection"
      }
    ],
    "role": {
      "fa": "طراحی ساختار و رابط فارسی سایت و پیاده‌سازی آن روی وبزی.",
      "en": "Structure and Persian interface design, and implementation on Webzi."
    },
    "problem": {
      "fa": "مؤسسه با سه گروه متفاوت کار می‌کند و هر بازدیدکننده باید سریع بفهمد کدام مسیر برای اوست.",
      "en": "The institute works with three different groups, and each visitor needs to see quickly which path is theirs."
    },
    "decision": {
      "fa": "هر سه مسیر را در صفحه اصلی گذاشتم و همه دکمه‌های اصلی را به یک اقدام واحد رساندم تا انتخاب برای مخاطب ساده بماند.",
      "en": "I placed all three paths on the home page and tied every primary button to one action, keeping the choice simple."
    },
    "outcome": {
      "fa": "سایت هشت‌صفحه‌ای روی وبزی منتشر شد و تیم مؤسسه می‌تواند محتوای آن را مدیریت کند.",
      "en": "An eight-page website was launched on Webzi, and the institute team can manage its content."
    },
    "tech": {
      "fa": "وبزی، رابط فارسی راست‌چین",
      "en": "Webzi, RTL Persian interface"
    }
  },
  "next": {
    "tag": {
      "fa": "پیش‌نمایش محصول وب",
      "en": "Web product preview"
    },
    "title": {
      "fa": "نسخه Next.js مؤسسه IAA",
      "en": "IAA Next.js prototype"
    },
    "kind": {
      "fa": "رابط وب کدنویسی‌شده",
      "en": "Custom-coded web interface"
    },
    "shots": [
      {
        "src": "assets/work/institute-next-home.webp?v=54",
        "thumb": "assets/work/institute-next-home-sm.webp?v=54",
        "width": 1440,
        "height": 900,
        "fa": "صفحه اصلی نسخه Next.js",
        "en": "Next.js prototype home"
      },
      {
        "src": "assets/work/institute-next-path.webp?v=54",
        "thumb": "assets/work/institute-next-path-sm.webp?v=54",
        "width": 1440,
        "height": 900,
        "fa": "مسیر پنج‌مرحله‌ای همکاری",
        "en": "Five-step collaboration journey"
      },
      {
        "src": "assets/work/institute-next-mobile.webp?v=54",
        "thumb": "assets/work/institute-next-mobile-sm.webp?v=54",
        "width": 600,
        "height": 1200,
        "fa": "نمای موبایل",
        "en": "Mobile view"
      }
    ],
    "role": {
      "fa": "طراحی رابط و توسعه کامل نسخه پیش‌نمایش.",
      "en": "Interface design and full development of the prototype."
    },
    "problem": {
      "fa": "پیش از اجرا روی سایت‌ساز، کارفرما باید ساختار صفحات، لحن و مسیرهای ورود را در یک نسخه قابل استفاده می‌دید.",
      "en": "Before the site-builder build, the client needed to review page structure, tone, and entry paths in a working version."
    },
    "decision": {
      "fa": "رابط را با کامپوننت‌های اختصاصی ساختم، برای هر گروه مخاطب صفحه و فرم جدا گذاشتم و مسیرها و فرم‌ها را با تست خودکار پوشش دادم.",
      "en": "I built bespoke components, gave each audience its own page and form, and covered routes and forms with automated tests."
    },
    "outcome": {
      "fa": "پیش‌نمایشی واکنش‌گرا با سئوی پایه. فرم‌ها ورودی را اعتبارسنجی می‌کنند و در این نسخه داده‌ای ذخیره یا ارسال نمی‌شود.",
      "en": "A responsive prototype with core SEO. Forms validate input; this version does not store or send data."
    },
    "tech": {
      "fa": "Next.js، React، TypeScript، Tailwind CSS",
      "en": "Next.js, React, TypeScript, Tailwind CSS"
    }
  },
  "simorgh": {
    "tag": {
      "fa": "دموی تعاملی · برند فرضی",
      "en": "Interactive demo · fictional brand"
    },
    "title": {
      "fa": "سیمرغ ایر",
      "en": "Simorgh Air"
    },
    "kind": {
      "fa": "رابط رزرو پرواز",
      "en": "Flight booking interface"
    },
    "shots": [
      {
        "src": "assets/work/simorgh-home.webp?v=54",
        "thumb": "assets/work/simorgh-home-sm.webp?v=54",
        "width": 1584,
        "height": 891,
        "fa": "صفحه اصلی و فرم جست‌وجوی پرواز",
        "en": "Home and flight search"
      },
      {
        "src": "assets/work/simorgh-destinations.webp?v=54",
        "thumb": "assets/work/simorgh-destinations-sm.webp?v=54",
        "width": 1440,
        "height": 900,
        "fa": "کاروسل مقصدهای محبوب",
        "en": "Popular destinations carousel"
      },
      {
        "src": "assets/work/simorgh-mobile.webp?v=54",
        "thumb": "assets/work/simorgh-mobile-sm.webp?v=54",
        "width": 600,
        "height": 1200,
        "fa": "نمای موبایل",
        "en": "Mobile view"
      }
    ],
    "role": {
      "fa": "طراحی و پیاده‌سازی کامل این دموی مستقل.",
      "en": "Full design and build of this independent demo."
    },
    "problem": {
      "fa": "می‌خواستم نشان دهم یک رابط شلوغ مثل رزرو پرواز در فارسی هم می‌تواند مرتب، خوانا و خوش‌دست باشد.",
      "en": "I wanted to show that a dense interface like flight booking can feel orderly and readable in Persian."
    },
    "decision": {
      "fa": "فرم رزرو را روی لبه تصویر اصلی گذاشتم و مقصدها را در کاروسلی با قیمت نمونه چیدم. همه‌چیز بدون فریم‌ورک ساخته شده است.",
      "en": "I set the booking form over the edge of the hero image and arranged destinations in a carousel with sample prices. It is built without a framework."
    },
    "outcome": {
      "fa": "دموی زنده و دوزبانه که از همین پنجره باز می‌شود. برند و قیمت‌ها فرضی‌اند.",
      "en": "A live bilingual demo you can open from this window. The brand and prices are fictional."
    },
    "tech": {
      "fa": "HTML، CSS، JavaScript",
      "en": "HTML, CSS, JavaScript"
    },
    "demo": true
  },
  "cafe": {
    "tag": {
      "fa": "نرم‌افزار دسکتاپ",
      "en": "Desktop software"
    },
    "title": {
      "fa": "کافه صفر",
      "en": "Cafe Zero"
    },
    "kind": {
      "fa": "سامانه صندوق و حسابداری کافه",
      "en": "Cafe POS and bookkeeping"
    },
    "shots": [
      {
        "src": "assets/work/cafe-zero-main.webp?v=54",
        "thumb": "assets/work/cafe-zero-main-sm.webp?v=54",
        "width": 1258,
        "height": 739,
        "fa": "صفحه اصلی صندوق کافه صفر",
        "en": "Cafe Zero main counter screen"
      }
    ],
    "role": {
      "fa": "طراحی جریان کار صندوق و توسعه نرم‌افزار دسکتاپ.",
      "en": "Counter workflow design and desktop development."
    },
    "problem": {
      "fa": "صندوق‌دار کافه باید سفارش بگیرد، صف آماده‌سازی را دنبال کند و حساب روز را بداند، بدون جابه‌جایی بین چند برنامه.",
      "en": "A cafe cashier needs to take orders, follow the preparation queue, and know the day’s numbers without switching apps."
    },
    "decision": {
      "fa": "کار اصلی را در سه ستون کنار هم چیدم، خلاصه مالی را بالای صفحه ثابت کردم و هزینه‌ها و مشتریان نسیه را در تب‌های جدا گذاشتم.",
      "en": "I arranged the core work in three columns, pinned the financial summary to the top, and moved expenses and credit customers into tabs."
    },
    "outcome": {
      "fa": "نرم‌افزاری که سفارش را از ثبت تا تحویل دنبال می‌کند و فروش، هزینه و سود روز را نشان می‌دهد.",
      "en": "An app that follows each order from entry to handover and shows the day’s sales, expenses, and profit."
    },
    "tech": {
      "fa": "Python، Tkinter، پایگاه داده محلی",
      "en": "Python, Tkinter, local database"
    }
  },
  "psychology": {
    "tag": {
      "fa": "نرم‌افزار پژوهشی · LANALANG",
      "en": "Research software · LANALANG"
    },
    "title": {
      "fa": "psychology-test",
      "en": "psychology-test"
    },
    "kind": {
      "fa": "آزمایش زمان‌بندی‌شده خواندن واژه",
      "en": "Timed word-reading experiment"
    },
    "shots": [
      {
        "src": "assets/work/psychology-instructions.webp?v=54",
        "thumb": "assets/work/psychology-instructions-sm.webp?v=54",
        "width": 1600,
        "height": 900,
        "fa": "بازسازی صفحه راهنمای آزمایش",
        "en": "Reconstruction of the instruction screen"
      },
      {
        "src": "assets/work/psychology-fixation.webp?v=54",
        "thumb": "assets/work/psychology-fixation-sm.webp?v=54",
        "width": 1600,
        "height": 900,
        "fa": "علامت تمرکز پیش از هر واژه",
        "en": "Fixation mark before each word"
      },
      {
        "src": "assets/work/psychology-word.webp?v=54",
        "thumb": "assets/work/psychology-word-sm.webp?v=54",
        "width": 1600,
        "height": 900,
        "fa": "یک واژه تمرینی",
        "en": "A practice word"
      },
      {
        "src": "assets/work/psychology-mask.webp?v=54",
        "thumb": "assets/work/psychology-mask-sm.webp?v=54",
        "width": 1600,
        "height": 900,
        "fa": "پوشش پس از نمایش واژه",
        "en": "Mask after the word"
      }
    ],
    "role": {
      "fa": "توسعه نرم‌افزار آزمایش: زمان‌بندی نمایش، ضبط صدا، تخمین شروع گفتار و خروجی داده.",
      "en": "Experiment software development: display timing, audio recording, speech-onset estimation, and data export."
    },
    "problem": {
      "fa": "پژوهشگر به ابزاری نیاز داشت که واژه‌ها را با زمان‌بندی دقیق نشان دهد و فاصله تا شروع پاسخ گفتاری را برای هر واژه ثبت کند.",
      "en": "The researcher needed a tool that shows words on a precise schedule and records the delay before each spoken response."
    },
    "decision": {
      "fa": "آستانه تشخیص صدا از نویز پیش از هر واژه محاسبه می‌شود. اگر تخمین معتبر نباشد، به‌جای عدد ساختگی دلیل آن ثبت می‌شود.",
      "en": "The detection threshold adapts to the noise before each word. When no valid estimate exists, the reason is logged in place of a made-up number."
    },
    "outcome": {
      "fa": "هر جلسه فایل اکسل و کلیپ صوتی پاسخ‌ها را تحویل می‌دهد و نمره‌دهی را ارزیاب انجام می‌دهد. این ابزار پژوهشی است و کاربرد تشخیصی بالینی ندارد. تصاویر، بازسازی صفحه‌های آزمایش‌اند.",
      "en": "Each session produces an Excel file and audio clips, and raters score responses by hand. This is a research tool with no clinical diagnostic use. The images reconstruct the experiment screens."
    },
    "tech": {
      "fa": "Python، PsychoPy، پردازش صوت",
      "en": "Python, PsychoPy, audio processing"
    }
  }
};

const caseIds = Object.keys(cases);
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const dialog = $("#case-dialog");
const menuToggle = $(".menu-toggle");
const mobileNav = $("#mobile-nav");
const languageToggle = $(".language-toggle");
const header = $(".site-header");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lang = document.documentElement.lang === "en" ? "en" : "fa";
let openCase = null;
let shotIndex = 0;
let lastTrigger = null;
let showIndex = 0;

const t = (value) => value[lang];
const pick = (fa, en) => (lang === "en" ? en : fa);

function applyLanguage(next) {
  lang = next;
  try {
    localStorage.setItem("portfolio-lang", lang);
  } catch (error) {}
  const root = document.documentElement;
  root.lang = lang;
  root.dir = pick("rtl", "ltr");

  $$("[data-fa][data-en]").forEach((node) => {
    const value = node.dataset[lang];
    if (node.tagName === "META") node.setAttribute("content", value);
    else node.textContent = value;
  });
  $$("[data-fa-aria]").forEach((node) => node.setAttribute("aria-label", pick(node.dataset.faAria, node.dataset.enAria)));
  $$("[data-fa-alt]").forEach((node) => node.setAttribute("alt", pick(node.dataset.faAlt, node.dataset.enAlt)));
  $('meta[property="og:locale"]').setAttribute("content", pick("fa_IR", "en_US"));

  $('meta[property="og:locale:alternate"]').setAttribute("content", pick("en_US", "fa_IR"));
  languageToggle.setAttribute("aria-label", pick("EN, switch to English", "فا، تغییر به فارسی"));
  const label = $("span", languageToggle);
  label.textContent = pick("EN", "فا");
  label.lang = pick("en", "fa");

  syncMenuLabel();
  syncLabToggle();
  $("#filter-status").textContent = "";
  showSlide(showIndex);
  root.classList.remove("lang-pending");
  if (openCase) fillDialog(openCase, shotIndex);
}

/* Hero showcase */
const showcase = $(".showcase");
const showcaseMain = $(".showcase-main");
const showToggle = $(".show-toggle");
const slides = $$(".slide");
const thumbs = $$(".thumb");
let showTimer = null;
let showAuto = !reduceMotion;
let showHeld = false;
let showVisible = true;
let motionOff = reduceMotion;
const connection = navigator.connection || {};
const saveData = Boolean(connection.saveData) || /2g/.test(connection.effectiveType || "");
if (saveData) showAuto = false;

function loadSlide(index) {
  const image = $("img", slides[(index + slides.length) % slides.length]);
  if (!image.dataset.src) return image;
  image.srcset = image.dataset.srcset;
  image.src = image.dataset.src;
  delete image.dataset.src;
  delete image.dataset.srcset;
  return image;
}

function showSlide(index) {
  showIndex = (index + caseIds.length) % caseIds.length;
  const id = caseIds[showIndex];
  if (showIndex !== 0) loadSlide(showIndex);
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === showIndex));
  thumbs.forEach((thumb, i) => thumb.setAttribute("aria-pressed", String(i === showIndex)));
  showcaseMain.dataset.case = id;
  $("#show-title").textContent = t(cases[id].title);
  $("#show-kind").textContent = t(cases[id].kind);
  scheduleSlide();
}

function scheduleSlide() {
  clearTimeout(showTimer);
  showToggle.classList.toggle("is-paused", !showAuto);
  showToggle.setAttribute("aria-label", showAuto ? pick("توقف پخش خودکار", "Pause autoplay") : pick("شروع پخش خودکار", "Start autoplay"));
  document.documentElement.classList.toggle("motion-paused", motionOff);
  const running = showAuto && !showHeld && showVisible && !dialog.open && !document.hidden;
  showcase.classList.remove("is-playing");
  if (!running) return;
  void showcase.offsetWidth;
  showcase.classList.add("is-playing");
  showTimer = setTimeout(() => {
    const next = loadSlide(showIndex + 1);
    if (next.complete) showSlide(showIndex + 1);
    else scheduleSlide();
  }, 5000);
  if (document.readyState === "complete") loadSlide(showIndex + 1);
}
window.addEventListener("load", () => showAuto && setTimeout(() => loadSlide(showIndex + 1), 1500));
document.addEventListener("visibilitychange", scheduleSlide);

function pickSlide(index) {
  showAuto = false;
  showSlide(index);
}
thumbs.forEach((thumb, i) => {
  thumb.addEventListener("click", () => pickSlide(i));
  thumb.addEventListener("pointerenter", () => loadSlide(i));
});
showToggle.addEventListener("click", () => {
  showAuto = !showAuto;
  motionOff = !showAuto;
  showHeld = false;
  scheduleSlide();
});
function keyboardFocus(node) {
  try {
    return node.matches(":focus-visible");
  } catch (error) {
    return false;
  }
}
const hold = (value) => {
  if (showHeld === value) return;
  showHeld = value;
  scheduleSlide();
};
showcase.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && hold(true));
showcase.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && hold(false));
showcase.addEventListener("focusin", (e) => e.target !== showToggle && keyboardFocus(e.target) && hold(true));
showcase.addEventListener("focusout", () => hold(false));

/* Physical direction: swiping toward the inline start moves forward. */
const forward = () => (lang === "en" ? 1 : -1);
function onSwipe(node, step) {
  let x = 0;
  let y = 0;
  let swiped = false;
  let multi = false;
  node.addEventListener("touchstart", (e) => {
    multi = e.touches.length > 1 || (window.visualViewport && window.visualViewport.scale > 1.05);
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
    swiped = false;
  }, { passive: true });
  node.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x;
    const dy = e.changedTouches[0].clientY - y;
    if (multi || Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    swiped = true;
    setTimeout(() => (swiped = false), 400);
    step(dx * forward() < 0 ? 1 : -1);
  }, { passive: true });
  node.addEventListener("click", (e) => {
    if (!swiped) return;
    swiped = false;
    e.stopImmediatePropagation();
  }, true);
}
onSwipe(showcaseMain, (d) => pickSlide(showIndex + d));

/* Filters */
let activeFilter = "all";
$$("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    if (filter === activeFilter) return;
    activeFilter = filter;
    $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    $$(".case").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.cat !== filter;
      if (!card.hidden) {
        card.classList.add("is-in");
        if (!reduceMotion && card.animate) {
          card.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,.7,.2,1)" });
        }
      }
    });
    const count = $$(".case:not([hidden])").length;
    $("#filter-status").textContent = pick(`${count} پروژه نمایش داده می‌شود`, `${count} projects shown`);
  })
);

/* Lab demo */
const lab = $(".lab");
const labToggle = $(".lab-toggle");
const labDurations = [1100, 1300, 1100, 2000];
const practiceWords = ["apple", "window", "hospital", "beautiful"];
let phase = 1;
let wordIndex = 0;
let labPlaying = !reduceMotion;
let labVisible = false;
let labTimer = null;

function setPhase(next) {
  phase = next;
  lab.dataset.phase = String(phase);
  lab.style.setProperty("--dur", `${labDurations[phase]}ms`);
  $$(".lab-step").forEach((step, i) => step.setAttribute("aria-pressed", String(i === phase)));
  runLab();
}

function syncLabToggle() {
  labToggle.classList.toggle("is-paused", !labPlaying);
  labToggle.setAttribute("aria-label", labPlaying ? pick("توقف نمایش", "Pause demo") : pick("پخش نمایش", "Play demo"));
}

function runLab() {
  clearTimeout(labTimer);
  const running = labPlaying && labVisible && !dialog.open;
  lab.classList.toggle("is-playing", running);
  syncLabToggle();
  if (!running) return;
  labTimer = setTimeout(() => {
    const next = (phase + 1) % 4;
    if (next === 0) {
      wordIndex = (wordIndex + 1) % practiceWords.length;
      $(".lab-word").textContent = practiceWords[wordIndex];
    }
    setPhase(next);
  }, labDurations[phase]);
}

labToggle.addEventListener("click", () => {
  labPlaying = !labPlaying;
  setPhase(phase);
});
$$(".lab-step").forEach((step, i) =>
  step.addEventListener("click", () => {
    labPlaying = false;
    setPhase(i);
  })
);

/* Dialog */
if (typeof dialog.showModal !== "function") {
  let isOpen = false;
  Object.defineProperty(dialog, "open", { get: () => isOpen });
  dialog.classList.add("no-modal");
  dialog.showModal = () => {
    isOpen = true;
    dialog.setAttribute("open", "");
  };
  dialog.close = () => {
    isOpen = false;
    dialog.removeAttribute("open");
    dialog.dispatchEvent(new Event("close"));
  };
  $(".dialog-close").addEventListener("click", (event) => {
    event.preventDefault();
    dialog.close();
  });
  document.addEventListener("keydown", (event) => isOpen && event.key === "Escape" && dialog.close());
}
function showShot(index) {
  const item = cases[openCase];
  const total = item.shots.length;
  index = (index + total) % total;
  shotIndex = index;
  const shot = item.shots[index];
  const image = $("#viewer-img");
  image.src = shot.src;
  image.alt = t(shot);
  image.width = shot.width;
  image.height = shot.height;
  $("#viewer-cap").textContent = t(shot);
  $$("#viewer-thumbs button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
  if (total > 1 && !saveData) new Image().src = item.shots[(index + 1) % total].src;
  if (!reduceMotion && image.animate) image.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 260 });
}

function caseOrder(id) {
  const visible = $$(".case:not([hidden])").map((card) => card.id.replace("case-", ""));
  return visible.includes(id) ? visible : caseIds;
}

function fillDialog(id, index = 0) {
  const item = cases[id];
  openCase = id;
  ["tag", "title", "role", "problem", "decision", "outcome", "tech"].forEach((key) => {
    $(`#dialog-${key}`).textContent = t(item[key]);
  });
  const thumbs = $("#viewer-thumbs");
  thumbs.textContent = "";
  thumbs.hidden = item.shots.length < 2;
  $$(".viewer-nav").forEach((b) => (b.hidden = item.shots.length < 2));
  item.shots.forEach((shot, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", t(shot));
    const image = new Image(shot.width, shot.height);
    image.src = shot.thumb;
    image.alt = "";
    button.appendChild(image);
    button.addEventListener("click", () => showShot(i));
    thumbs.appendChild(button);
  });
  showShot(index);
  $("#dialog-demo-link").hidden = !item.demo;
  const order = caseOrder(id);
  $("#dialog-count").textContent = `${order.indexOf(id) + 1} / ${order.length}`;
}

function openCaseDialog(id, trigger) {
  if (!cases[id]) return;
  lastTrigger = trigger;
  fillDialog(id);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add("dialog-open");
  scheduleSlide();
  runLab();
}

$$("[data-case]").forEach((button) => button.addEventListener("click", () => openCaseDialog(button.dataset.case, button)));
$$("[data-step-case]").forEach((button) =>
  button.addEventListener("click", () => {
    const order = caseOrder(openCase);
    const i = order.indexOf(openCase) + Number(button.dataset.stepCase);
    fillDialog(order[(i + order.length) % order.length]);
    dialog.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  })
);
$$("[data-step-shot]").forEach((b) => b.addEventListener("click", () => showShot(shotIndex + Number(b.dataset.stepShot))));
onSwipe($(".viewer-stage"), (d) => cases[openCase].shots.length > 1 && showShot(shotIndex + d));
dialog.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  if (cases[openCase].shots.length < 2) return;
  event.preventDefault();
  showShot(shotIndex + (event.key === "ArrowRight" ? 1 : -1) * forward());
});
let pressedBackdrop = false;
dialog.addEventListener("pointerdown", (event) => (pressedBackdrop = event.target === dialog));
dialog.addEventListener("click", (event) => {
  if (pressedBackdrop && event.target === dialog) dialog.close();
  pressedBackdrop = false;
});
dialog.addEventListener("close", () => {
  openCase = null;
  document.body.classList.remove("dialog-open");
  const back = lastTrigger && lastTrigger.tabIndex < 0 ? $(".link-btn", lastTrigger.closest(".case")) : lastTrigger;
  if (back) back.focus({ preventScroll: true });
  lastTrigger = null;
  scheduleSlide();
  runLab();
});

/* Menu */
function syncMenuLabel() {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-label", open ? pick("بستن فهرست", "Close menu") : pick("باز کردن فهرست", "Open menu"));
}
function setMenu(open) {
  mobileNav.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
  syncMenuLabel();
}
const menuOpen = () => !mobileNav.hidden;
menuToggle.addEventListener("click", () => setMenu(!menuOpen()));
$$("a", mobileNav).forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuOpen()) {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (menuOpen() && !header.contains(event.target)) setMenu(false);
});
const wideScreen = window.matchMedia("(min-width: 901px)");
const closeOnWide = (e) => e.matches && setMenu(false);
if (wideScreen.addEventListener) wideScreen.addEventListener("change", closeOnWide);
else wideScreen.addListener(closeOnWide);
header.addEventListener("focusout", (event) => {
  if (menuOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
languageToggle.addEventListener("click", () => {
  const anchor = window.scrollY > 200 && $$("main > section").find((s) => s.getBoundingClientRect().bottom > 120);
  const before = anchor && anchor.getBoundingClientRect().top;
  applyLanguage(pick("en", "fa"));
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
  if (anchor) {
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    window.scrollBy(0, anchor.getBoundingClientRect().top - before);
    root.style.scrollBehavior = "";
  }
  updateChrome();
});

/* Scroll */
const progress = $(".scroll-progress span");
const navLinks = $$('.desktop-nav a, .mobile-nav a[href^="#"]');
const sections = ["work", "services", "method", "about"].map((id) => document.getElementById(id));
let ticking = false;
let currentSection = null;
function updateChrome() {
  ticking = false;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  let current = "";
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
  });
  progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  header.classList.toggle("is-scrolled", y > 12);
  if (current === currentSection) return;
  currentSection = current;
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${current}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateChrome);
  }
}, { passive: true });
window.addEventListener("resize", updateChrome, { passive: true });

function setupObservers() {
  if (!("IntersectionObserver" in window)) {
    labVisible = true;
    runLab();
    return;
  }
  new IntersectionObserver(([entry]) => {
    showVisible = entry.isIntersecting;
    scheduleSlide();
  }).observe(showcase);
  new IntersectionObserver(([entry]) => {
    labVisible = entry.isIntersecting;
    runLab();
  }, { threshold: 0.2 }).observe(lab);
  if (reduceMotion) return;
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });
  let pending = $$(".reveal");
  pending.forEach((item) => reveal.observe(item));
  /* Safety net: content scrolled past quickly must never stay hidden. */
  let sweepTimer = null;
  const sweep = () => {
    sweepTimer = null;
    pending = pending.filter((item) => {
      if (item.classList.contains("is-in")) return false;
      if (item.hidden || item.getBoundingClientRect().top > window.innerHeight) return true;
      item.classList.add("is-in");
      reveal.unobserve(item);
      return false;
    });
    if (!pending.length) window.removeEventListener("scroll", queueSweep);
  };
  const queueSweep = () => {
    if (!sweepTimer) sweepTimer = setTimeout(sweep, 400);
  };
  window.addEventListener("scroll", queueSweep, { passive: true });
  document.documentElement.classList.add("js-motion");
  window.addEventListener("error", () => document.documentElement.classList.remove("js-motion"));
}

function assertSafeLinks() {
  $$("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href.startsWith("#") && !ALLOWED_EXTERNAL.has(href)) link.removeAttribute("href");
  });
}

assertSafeLinks();
applyLanguage(lang);
updateChrome();
setPhase(phase);
setupObservers();
