/**
 * Yousef Harby — portfolio
 *
 * Boot, EN/AR i18n with RTL, motion (GSAP + ScrollTrigger + Lenis),
 * pinned work gallery, case-study overlay, custom cursor, menu.
 *
 * Everything animated here is an enhancement: with JavaScript off, or with
 * prefers-reduced-motion on, the page stays fully readable and usable.
 */
import { PROJECTS, MARQUEE } from './data.js';

/* ───────────────────────────── helpers ───────────────────────────── */
const doc = document.documentElement;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const pad = (n, len = 2) => String(Math.round(n)).padStart(len, '0');
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const gsap = window.gsap || null;
const ScrollTrigger = window.ScrollTrigger || null;
const Lenis = window.Lenis || null;
const hasGSAP = !!(gsap && ScrollTrigger);
if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
const reduced = mqReduce.matches;
// The motion preference is baked into every setup below, so re-apply it from scratch if it changes.
mqReduce.addEventListener?.('change', () => window.location.reload());

const state = {
  lang: doc.dataset.lang === 'ar' ? 'ar' : 'en',
  lenis: null,
  intro: null,
  introPlayed: false,
  marquee: null,
  splitTweens: [],
  pinST: null,
  activeProject: 0,
  caseOpen: false,
  caseIndex: 0,
  caseOpener: null,
  caseTween: null,
  menuOpen: false,
};

/* ───────────────────────────── i18n ───────────────────────────── */
const I18N = {
  en: {
    'meta.title': 'Yousef Harby — Full-Stack Programmer, Media Buyer & Graphic Designer',
    'meta.desc':
      'Yousef Harby takes brands from zero to scale, alone: website, store, branding, ads and order automation. Your one-person online department.',

    'a11y.skip': 'Skip to projects',
    'a11y.lang': 'Switch language to Arabic',
    'a11y.menu': 'Open menu',
    'a11y.menuClose': 'Close menu',
    'a11y.close': 'Close case study',

    'top.role1': 'FULL-STACK PROGRAMMER',
    'top.role2': 'MEDIA BUYER • GRAPHIC DESIGNER',
    'top.status': 'AVAILABLE FOR FREELANCE',

    'nav.work': 'Work',
    'nav.systems': 'Systems',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    'hero.word': 'PORTFOLIO',
    'hero.hello': "Hello, I'm",
    'hero.name1': 'YOUSEF',
    'hero.name2': 'HARBY',
    'hero.role1': 'FULL-STACK PROGRAMMER & MEDIA BUYER',
    'hero.role2': 'GRAPHIC DESIGNER',
    'hero.bio':
      "I take any brand from zero to scale, alone — website, store, branding, ads and order automation. No extra team needed: I'm your one-person online department.",
    'hero.tag': 'AVAILABLE WORLDWIDE',
    'hero.note': 'Turning ideas into brands that sell.',
    'hero.stat1': 'YEARS EXPERIENCE',
    'hero.stat2': 'PROJECTS COMPLETED',
    'hero.stat3': 'HAPPY CLIENTS',
    'hero.scroll': 'SCROLL',

    'work.title': 'SELECTED PROJECTS',
    'work.all': 'VIEW ALL PROJECTS',
    'work.hint': 'SCROLL TO EXPLORE',
    'work.open': 'Open case study',
    'work.visit': 'Visit',

    'sys.eyebrow': 'SYSTEMS & AUTOMATION',
    'sys.title': 'YOUR STORE, ON AUTOPILOT',
    'sys.lead':
      'Websites are only half the job. I wire the part that runs after the sale — orders, notifications and the numbers behind them.',
    'sys.bots.title': 'TELEGRAM ORDER BOTS',
    'sys.bots.copy':
      'Every order lands in your Telegram instantly — name, products, totals, shipping, payment, timestamp.',
    'sys.bots.l1': 'Product image and order number',
    'sys.bots.l2': 'Customer name, phone and address',
    'sys.bots.l3': 'Items, quantities, shipping and total',
    'sys.bots.l4': 'Payment method and timestamp',
    'sys.bots.note': 'No dashboard to check. No order left behind.',
    'sys.toast': 'New order received',
    'sys.fig1': 'Sedra Store — order bot',
    'sys.fig2': 'Om Nour — order bot',
    'sys.dash.title': 'ADMIN DASHBOARD',
    'sys.dash.copy': 'Own your data: visitors, funnel, conversion, best-selling designs, top governorates.',
    'sys.dash.l1': 'Traffic and page views by section',
    'sys.dash.l2': 'Funnel from visit to order',
    'sys.dash.l3': 'Best-selling products and revenue',
    'sys.dash.l4': 'Orders by governorate',
    'sys.dash.note': 'Live numbers from the Sedra Store dashboard.',
    'sys.dash.s1': 'VISITORS',
    'sys.dash.s2': 'ORDERS',
    'sys.dash.s3': 'CHECKOUT-FORM OPENS',
    'sys.dash.s4': 'CONVERSION',

    'srv.eyebrow': 'WHAT I DO',
    'srv.title': 'ONE PERSON. FIVE DEPARTMENTS.',
    'srv.lead':
      'Most brands hire a developer, a designer, a media buyer and someone to connect it all. I do all of it — so nothing gets lost between people.',
    'srv.1.t': 'Web Development & E-commerce',
    'srv.1.d':
      'Fast, responsive websites and stores built to sell: landing pages, catalogues, carts, checkout and admin dashboards.',
    'srv.1.a': 'Landing pages',
    'srv.1.b': 'Online stores',
    'srv.1.c': 'Dashboards',
    'srv.2.t': 'Media Buying / Performance Ads',
    'srv.2.d':
      'Meta campaigns built around the funnel: creative, targeting, testing and budget aimed at orders, not clicks.',
    'srv.2.a': 'Campaign setup',
    'srv.2.b': 'Ad creatives',
    'srv.2.c': 'Testing & reporting',
    'srv.3.t': 'Graphic Design & Branding',
    'srv.3.d':
      'Visual identity and ad creatives that make a brand look expensive: logos, social designs and product visuals.',
    'srv.3.a': 'Logo & identity',
    'srv.3.b': 'Social designs',
    'srv.3.c': 'Ad creatives',
    'srv.4.t': 'Telegram Bots & Order Automation',
    'srv.4.d':
      'Bots that send every order to your phone the second it is placed — with the product image, customer data, totals, shipping, payment and time.',
    'srv.4.a': 'Order bots',
    'srv.4.b': 'Instant notifications',
    'srv.4.c': '24/7 automation',
    'srv.5.t': 'Full Brand Launch (zero → online)',
    'srv.5.d':
      'The whole package from one person: brand, website, store, ads and automation. No agency, no handoffs, no lost weeks.',
    'srv.5.a': 'Brand identity',
    'srv.5.b': 'Website & store',
    'srv.5.c': 'Ads & automation',

    'about.skills': 'SKILLS & TOOLS',
    'sk.g1': 'DEVELOPMENT',
    'sk.g2': 'E-COMMERCE & AUTOMATION',
    'sk.g3': 'DESIGN',
    'sk.g4': 'GROWTH',
    'sk.order': 'Order systems',
    'sk.pay': 'Payment integration',
    'sk.ui': 'UI / UX',
    'sk.brand': 'Branding',
    'sk.media': 'Media buying',
    'sk.seo': 'SEO basics',
    'sk.analytics': 'Analytics',

    'about.process': 'ZERO TO BRAND',
    'pr.1.t': 'DISCOVER',
    'pr.1.d': 'Goals, audience, offer and the numbers that matter.',
    'pr.2.t': 'BRAND & DESIGN',
    'pr.2.d': 'Identity, visuals and a storefront that looks premium.',
    'pr.3.t': 'BUILD',
    'pr.3.d': 'Website, store, checkout and admin — fast and mobile-first.',
    'pr.4.t': 'LAUNCH ADS',
    'pr.4.d': 'Campaigns, creatives and testing aimed at orders.',
    'pr.5.t': 'AUTOMATE & SCALE',
    'pr.5.d': 'Telegram bots, dashboards and the data to keep growing.',

    'quote.text':
      "You don't need a bigger team. You need one person who can build it, brand it, sell it — and automate it.",
    'quote.cta': "LET'S CREATE SOMETHING GREAT TOGETHER.",

    'ct.title1': "LET'S WORK",
    'ct.title2': 'TOGETHER',
    'ct.lead':
      "I'm currently open for new projects and collaborations. Tell me about your brand and I'll take it from zero to online.",
    'ct.phone': 'Phone',
    'ct.location': 'Location',
    'ct.locationValue': 'Egypt — working worldwide',

    'ft.word': 'YOUSEF HARBY',
    'ft.rights': 'All rights reserved.',
    'ft.made': 'Designed & built by Yousef Harby',
    'ft.top': 'BACK TO TOP',

    'wa.tip': 'Chat on WhatsApp',

    'case.close': 'CLOSE',
    'case.built': 'WHAT I BUILT',
    'case.features': 'FEATURES',
    'case.tech': 'TECH & STACK',
    'case.visit': 'VISIT SITE',
    'case.prev': 'PREV',
    'case.next': 'NEXT',
    'case.live': 'LIVE',
  },

  ar: {
    'meta.title': 'يوسف حربي — مبرمج فول ستاك وميديا باير ومصمم جرافيك',
    'meta.desc':
      'يوسف حربي يأخذ أي براند من الصفر حتى التوسع بمفرده: موقع، متجر، هوية، إعلانات وأتمتة للطلبات. قسمك الإلكتروني الكامل في شخص واحد.',

    'a11y.skip': 'تخطَّ إلى المشاريع',
    'a11y.lang': 'التبديل إلى اللغة الإنجليزية',
    'a11y.menu': 'فتح القائمة',
    'a11y.menuClose': 'إغلاق القائمة',
    'a11y.close': 'إغلاق تفاصيل المشروع',

    'top.role1': 'مبرمج فول ستاك',
    'top.role2': 'ميديا باير • مصمم جرافيك',
    'top.status': 'متاح للعمل الحر',

    'nav.work': 'الأعمال',
    'nav.systems': 'الأنظمة',
    'nav.services': 'الخدمات',
    'nav.about': 'عني',
    'nav.contact': 'تواصل',

    'hero.word': 'بورتفوليو',
    'hero.hello': 'أهلًا، أنا',
    'hero.name1': 'يوسف',
    'hero.name2': 'حربي',
    'hero.role1': 'مبرمج فول ستاك وميديا باير',
    'hero.role2': 'مصمم جرافيك',
    'hero.bio':
      'آخذ أي براند من الصفر حتى التوسع، بمفردي — موقع، متجر، هوية، إعلانات وأتمتة للطلبات. بدون فريق إضافي: أنا قسمك الإلكتروني الكامل.',
    'hero.tag': 'متاح للعمل مع عملاء حول العالم',
    'hero.note': 'أحوّل الأفكار إلى براندات تبيع.',
    'hero.stat1': 'سنوات الخبرة',
    'hero.stat2': 'مشاريع مكتملة',
    'hero.stat3': 'عملاء سعداء',
    'hero.scroll': 'مرّر',

    'work.title': 'مشاريع مختارة',
    'work.all': 'عرض كل المشاريع',
    'work.hint': 'مرّر للاستكشاف',
    'work.open': 'عرض تفاصيل المشروع',
    'work.visit': 'زيارة',

    'sys.eyebrow': 'الأنظمة والأتمتة',
    'sys.title': 'متجرك يعمل وحده',
    'sys.lead': 'الموقع نصف المهمة فقط. أبني الجزء الذي يعمل بعد البيع — الطلبات، الإشعارات والأرقام خلفها.',
    'sys.bots.title': 'بوتات طلبات تيليجرام',
    'sys.bots.copy': 'كل طلب يصلك على تيليجرام فورًا — الاسم، المنتجات، الإجمالي، الشحن، طريقة الدفع، الوقت.',
    'sys.bots.l1': 'صورة المنتج ورقم الطلب',
    'sys.bots.l2': 'اسم العميل ورقم الهاتف والعنوان',
    'sys.bots.l3': 'المنتجات والكميات والشحن والإجمالي',
    'sys.bots.l4': 'طريقة الدفع ووقت الطلب',
    'sys.bots.note': 'بدون لوحة تحكم تفتحها. ولا طلب يضيع.',
    'sys.toast': 'وصلك طلب جديد',
    'sys.fig1': 'سدرة ستور — بوت الطلبات',
    'sys.fig2': 'أم نور — بوت الطلبات',
    'sys.dash.title': 'لوحة تحكم وإحصائيات',
    'sys.dash.copy': 'بياناتك عندك: الزوار، مسار الشراء، نسبة التحويل، التصميمات الأكثر مبيعًا، وأعلى المحافظات.',
    'sys.dash.l1': 'الزيارات ومشاهدات الصفحات لكل قسم',
    'sys.dash.l2': 'مسار الشراء من الزيارة إلى الطلب',
    'sys.dash.l3': 'المنتجات الأكثر مبيعًا والإيرادات',
    'sys.dash.l4': 'الطلبات حسب المحافظة',
    'sys.dash.note': 'أرقام حقيقية من لوحة تحكم سدرة ستور.',
    'sys.dash.s1': 'زوار',
    'sys.dash.s2': 'طلب',
    'sys.dash.s3': 'فتح نموذج الطلب',
    'sys.dash.s4': 'نسبة التحويل',

    'srv.eyebrow': 'ما أقدمه',
    'srv.title': 'شخص واحد. خمسة أقسام.',
    'srv.lead':
      'أغلب البراندات توظّف مبرمجًا ومصممًا وميديا باير وشخصًا يربط بينهم. أنا أعمل كل ذلك — فلا يضيع شيء بين الأشخاص.',
    'srv.1.t': 'تطوير مواقع ومتاجر إلكترونية',
    'srv.1.d': 'مواقع ومتاجر سريعة ومتجاوبة مصممة للبيع: صفحات هبوط، كتالوجات، سلة، إتمام الطلب ولوحة تحكم.',
    'srv.1.a': 'صفحات هبوط',
    'srv.1.b': 'متاجر إلكترونية',
    'srv.1.c': 'لوحات تحكم',
    'srv.2.t': 'ميديا باينج وإعلانات الأداء',
    'srv.2.d': 'حملات ميتا مبنية على مسار الشراء: تصميمات، استهداف، اختبار وميزانية هدفها الطلبات لا النقرات.',
    'srv.2.a': 'إعداد الحملات',
    'srv.2.b': 'تصميمات الإعلانات',
    'srv.2.c': 'اختبار وتقارير',
    'srv.3.t': 'تصميم جرافيك وبراندينج',
    'srv.3.d': 'هوية بصرية وتصميمات إعلانية تجعل البراند يبدو فاخرًا: شعارات، تصاميم سوشيال وصور منتجات.',
    'srv.3.a': 'شعار وهوية',
    'srv.3.b': 'تصاميم سوشيال',
    'srv.3.c': 'تصميمات إعلانات',
    'srv.4.t': 'بوتات تيليجرام وأتمتة الطلبات',
    'srv.4.d':
      'بوتات ترسل كل طلب إلى موبايلك لحظة إرساله — مع صورة المنتج، بيانات العميل، الإجمالي، الشحن، الدفع والوقت.',
    'srv.4.a': 'بوتات طلبات',
    'srv.4.b': 'إشعارات فورية',
    'srv.4.c': 'أتمتة 24/7',
    'srv.5.t': 'إطلاق براند كامل (من الصفر إلى أونلاين)',
    'srv.5.d': 'الباقة كاملة من شخص واحد: الهوية، الموقع، المتجر، الإعلانات والأتمتة. بدون وكالة، بدون تسليمات، بدون أسابيع ضائعة.',
    'srv.5.a': 'هوية البراند',
    'srv.5.b': 'موقع ومتجر',
    'srv.5.c': 'إعلانات وأتمتة',

    'about.skills': 'المهارات والأدوات',
    'sk.g1': 'التطوير',
    'sk.g2': 'المتاجر والأتمتة',
    'sk.g3': 'التصميم',
    'sk.g4': 'النمو',
    'sk.order': 'أنظمة الطلبات',
    'sk.pay': 'ربط الدفع',
    'sk.ui': 'واجهات وتجربة المستخدم',
    'sk.brand': 'براندينج',
    'sk.media': 'ميديا باينج',
    'sk.seo': 'أساسيات SEO',
    'sk.analytics': 'تحليلات',

    'about.process': 'من الصفر إلى براند',
    'pr.1.t': 'الاكتشاف',
    'pr.1.d': 'الأهداف، الجمهور، العرض والأرقام المهمة.',
    'pr.2.t': 'البراند والتصميم',
    'pr.2.d': 'الهوية، الصور وواجهة متجر بمظهر فاخر.',
    'pr.3.t': 'البناء',
    'pr.3.d': 'موقع، متجر، صفحة طلب ولوحة تحكم — سريع ومُصمم للموبايل أولًا.',
    'pr.4.t': 'إطلاق الإعلانات',
    'pr.4.d': 'حملات وتصميمات واختبارات هدفها الطلبات.',
    'pr.5.t': 'الأتمتة والتوسع',
    'pr.5.d': 'بوتات تيليجرام ولوحات تحكم وبيانات تكمل النمو.',

    'quote.text': 'لست بحاجة إلى فريق أكبر. أنت بحاجة إلى شخص واحد يستطيع البناء، وبناء الهوية، والبيع — وأتمتة كل ذلك.',
    'quote.cta': 'لنصنع شيئًا عظيمًا معًا.',

    'ct.title1': 'لنعمل',
    'ct.title2': 'معًا',
    'ct.lead': 'متاح حاليًا لمشاريع وتعاونات جديدة. أخبرني عن براندك وسآخذه من الصفر إلى أونلاين.',
    'ct.phone': 'الهاتف',
    'ct.location': 'الموقع',
    'ct.locationValue': 'مصر — أعمل مع عملاء حول العالم',

    'ft.word': 'يوسف حربي',
    'ft.rights': 'جميع الحقوق محفوظة.',
    'ft.made': 'تصميم وتنفيذ يوسف حربي',
    'ft.top': 'العودة للأعلى',

    'wa.tip': 'تواصل عبر واتساب',

    'case.close': 'إغلاق',
    'case.built': 'ما قمت ببنائه',
    'case.features': 'المميزات',
    'case.tech': 'التقنيات',
    'case.visit': 'زيارة الموقع',
    'case.prev': 'السابق',
    'case.next': 'التالي',
    'case.live': 'مباشر',
  },
};

const t = (key) => I18N[state.lang][key] ?? I18N.en[key] ?? key;

/* ───────────────────────────── projects ───────────────────────────── */
const workTrack = $('#workTrack');
const workStage = $('.work__stage');
const workCur = $('#workCur');
const workGhost = $('#workGhost');
const workProgress = $('#workProgress');
let projectEls = [];

function buildProjects() {
  const sizes = { xl: '56vw', lg: '44vw', sm: '30vw' };
  workTrack.innerHTML = PROJECTS.map((p, i) => {
    const c = p[state.lang] || p.en;
    return `
      <article class="project project--${p.size}" data-index="${i}">
        <a class="project__frame" href="${esc(p.url)}" target="_blank" rel="noopener" data-cursor="view">
          <div class="browser">
            <div class="browser__bar" aria-hidden="true">
              <i></i><i></i><i></i>
              <span class="browser__url">${esc(p.domain)}</span>
              ${p.live ? '<span class="browser__live">LIVE</span>' : ''}
            </div>
            <div class="browser__view">
              <picture>
                <source type="image/webp" srcset="${p.image}-800.webp 800w, ${p.image}.webp 1265w" sizes="(max-width: 900px) 84vw, ${sizes[p.size] || '44vw'}">
                <img src="${p.image}.jpg" alt="${esc(`${c.title} — ${c.tagline}`)}" width="1265" height="897" loading="lazy" decoding="async">
              </picture>
              <span class="project__glow" aria-hidden="true"></span>
            </div>
          </div>
        </a>
        <div class="project__meta">
          <span class="project__index">${p.index}</span>
          <div class="project__body">
            <h3 class="project__title">${esc(c.title)}</h3>
            <p class="project__cat">${esc(c.category)}</p>
          </div>
          <span class="project__year">${esc(p.year)}</span>
          <a class="project__visit" href="${esc(p.url)}" target="_blank" rel="noopener" data-cursor="link">
            <span class="project__visit-text">Visit</span><svg aria-hidden="true"><use href="#i-arrow-ne"/></svg>
          </a>
        </div>
      </article>`;
  }).join('');
  projectEls = $$('.project', workTrack);
  $('#workTotal').textContent = pad(PROJECTS.length);
}

function updateProjectText() {
  projectEls.forEach((el, i) => {
    const p = PROJECTS[i];
    const c = p[state.lang] || p.en;
    $('.project__title', el).textContent = c.title;
    $('.project__cat', el).textContent = c.category;
    $('.project__visit-text', el).textContent = t('work.visit');
    $('.project__frame', el).setAttribute('aria-label', `${t('work.open')}: ${c.title}`);
    $('.project__visit', el).setAttribute('aria-label', `${t('work.visit')}: ${c.title} (${p.domain})`);
    $('img', el).alt = `${c.title} — ${c.tagline}`;
    const live = $('.browser__live', el);
    if (live) live.textContent = t('case.live');
  });
}

/* ───────────────────────────── marquee ───────────────────────────── */
function buildMarquee() {
  const track = $('#marqueeTrack');
  if (!track) return;
  const group = document.createElement('div');
  group.className = 'marquee__group';
  group.innerHTML = MARQUEE[state.lang].map((s) => `<span>${esc(s)}</span><svg><use href="#i-spark"/></svg>`).join('');
  track.replaceChildren(group);
  // Repeat the group until the track is at least two screens wide, so the loop never shows a gap.
  let guard = 0;
  while (track.scrollWidth < window.innerWidth * 2 && guard++ < 12) track.appendChild(group.cloneNode(true));
}

function initMarquee() {
  if (state.marquee) {
    state.marquee.kill();
    state.marquee = null;
  }
  if (!hasGSAP || reduced) return;
  const track = $('#marqueeTrack');
  const group = track.firstElementChild;
  if (!group) return;
  const sign = doc.dir === 'rtl' ? 1 : -1;
  state.marquee = gsap.to(track, {
    x: () => sign * group.offsetWidth,
    duration: () => Math.max(8, group.offsetWidth / 62),
    ease: 'none',
    repeat: -1,
  });
}

/* ───────────────────────────── language ───────────────────────────── */
function applyLang(lang, { save = true } = {}) {
  state.lang = lang === 'ar' ? 'ar' : 'en';
  doc.lang = state.lang;
  doc.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  doc.dataset.lang = state.lang;
  if (save) {
    try {
      localStorage.setItem('yh-lang', state.lang);
    } catch (e) {
      /* storage unavailable — the choice just won't persist */
    }
  }

  $$('[data-i18n]').forEach((el) => {
    const v = t(el.dataset.i18n);
    if (v != null) el.textContent = v;
  });
  $$('[data-i18n-aria]').forEach((el) => {
    const v = t(el.dataset.i18nAria);
    if (v != null) el.setAttribute('aria-label', v);
  });

  document.title = t('meta.title');
  const desc = $('meta[name="description"]');
  if (desc) desc.setAttribute('content', t('meta.desc'));

  $$('.lang__opt').forEach((el) => el.classList.toggle('is-active', el.dataset.lang === state.lang));
  $('#menuBtn')?.setAttribute('aria-label', t(state.menuOpen ? 'a11y.menuClose' : 'a11y.menu'));

  updateProjectText();
  buildMarquee();
  if (state.caseOpen) fillCase(state.caseIndex);
}

function setLang(lang) {
  applyLang(lang);
  // Text changed → rebuild the split spans, the marquee loop and every scroll position.
  splitAll();
  initSplitReveals();
  initMarquee();
  if (hasGSAP) {
    if (state.introPlayed) gsap.set($$('.hero__name .split-char, .hero__name .split-word'), { yPercent: 0 });
    ScrollTrigger.refresh();
  }
}

/* ───────────────────────────── split text ───────────────────────────── */
function splitAll() {
  $$('[data-split]').forEach((el) => {
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    const frag = document.createDocumentFragment();
    // Arabic letters join their neighbours, so they are never split per character:
    // in RTL, "chars" targets fall back to whole words (or stay untouched).
    const mode = el.dataset.split === 'chars' && state.lang !== 'ar' ? 'chars' : 'words';
    if (mode === 'chars') {
      for (const ch of text) {
        if (ch === ' ') {
          frag.appendChild(document.createTextNode(' '));
          continue;
        }
        const span = document.createElement('span');
        span.className = 'split-char';
        span.textContent = ch;
        frag.appendChild(span);
      }
    } else {
      const words = text.split(' ');
      // A single word with no mask already behaves like one block (e.g. the footer word in Arabic).
      const plain = el.classList.contains('footer__word') && state.lang === 'ar';
      words.forEach((word, i, arr) => {
        if (plain) {
          frag.appendChild(document.createTextNode(i < arr.length - 1 ? `${word} ` : word));
          return;
        }
        const mask = document.createElement('span');
        mask.className = 'split-mask';
        const span = document.createElement('span');
        span.className = 'split-word';
        span.textContent = word;
        mask.appendChild(span);
        frag.appendChild(mask);
        if (i < arr.length - 1) frag.appendChild(document.createTextNode(' '));
      });
    }
    el.replaceChildren(frag);
  });
}

function initSplitReveals() {
  state.splitTweens.forEach((tw) => {
    tw.scrollTrigger?.kill();
    tw.kill();
  });
  state.splitTweens = [];
  if (!hasGSAP || reduced) return;

  $$('[data-split]').forEach((el) => {
    if (el.closest('.hero__name')) return; // the hero name belongs to the intro timeline
    const chars = el.dataset.split === 'chars' && state.lang !== 'ar';
    const found = $$(chars ? '.split-char' : '.split-word', el);
    const targets = found.length ? found : [el]; // unsplit text (Arabic footer word) moves as one
    const loose = el.classList.contains('footer__word');
    state.splitTweens.push(
      gsap.fromTo(targets, loose ? { yPercent: 70, opacity: 0 } : { yPercent: 120 }, {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'power4.out',
        stagger: chars ? 0.03 : 0.07,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }),
    );
  });
}

/* ───────────────────────────── smooth scroll ───────────────────────────── */
function initLenis() {
  if (!hasGSAP || reduced || !Lenis) return;
  const lenis = new Lenis({
    duration: 1.1,
    easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  state.lenis = lenis;
}

function lockScroll(on) {
  doc.classList.toggle('is-locked', on);
  if (state.lenis) on ? state.lenis.stop() : state.lenis.start();
}

/* ───────────────────────────── counters ───────────────────────────── */
function countUp(el, { hero = false, duration = 1.7 } = {}) {
  const end = parseFloat(el.dataset.count) || 0;
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  const fmt = (v) => (hero ? pad(v) : v.toFixed(decimals)) + suffix;
  const proxy = { v: 0 };
  el.textContent = fmt(0);
  return gsap.to(proxy, {
    v: end,
    duration,
    ease: 'power3.out',
    onUpdate: () => {
      el.textContent = fmt(proxy.v);
    },
  });
}

/* ───────────────────────────── hero ───────────────────────────── */
function initHero() {
  if (!hasGSAP || reduced) return;
  const hero = $('#hero');
  if (!hero) return;
  const rtl = state.lang === 'ar' ? -1 : 1;
  const img = $('#heroFigure img');
  const stats = $$('.stat');

  // Intro — built paused so the "from" state is in place before the preloader lifts.
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
  tl.fromTo($$('.hero__word-text'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.5 }, 0)
    .fromTo(img, { yPercent: 16, opacity: 0, scale: 1.06 }, { yPercent: 0, opacity: 1, scale: 1, duration: 1.6 }, 0.08)
    .fromTo($$('.hero__name .split-char, .hero__name .split-word'), { yPercent: 112 }, { yPercent: 0, duration: 1.05, stagger: 0.035 }, 0.4)
    .fromTo($('.hero__hello'), { opacity: 0, x: -24 * rtl }, { opacity: 1, x: 0, duration: 0.9 }, 0.6)
    .fromTo([...$$('.hero__role span'), $('.hero__bio'), $('.hero__intro .tag')], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.75)
    .fromTo($('.hero__note'), { opacity: 0, x: 24 * rtl }, { opacity: 1, x: 0, duration: 0.9 }, 0.9)
    .fromTo(stats, { opacity: 0, x: 30 * rtl }, { opacity: 1, x: 0, duration: 0.9, stagger: 0.1 }, 0.95)
    .fromTo($('.hero__scroll'), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.3);
  stats.forEach((stat, i) => {
    const num = $('.stat__num', stat);
    if (num && !num.hasAttribute('data-placeholder')) tl.add(countUp(num, { hero: true }), 1 + i * 0.1);
  });
  state.intro = tl;

  gsap.fromTo($('.hero__scroll i'), { scaleY: 0 }, { scaleY: 1, duration: 1.3, ease: 'power2.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 0%' });

  // Depth on scroll: the word sinks faster than the portrait.
  const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to($$('.hero__word'), { yPercent: 34, ease: 'none', scrollTrigger: scrub });
  gsap.to($('#heroFigure'), { yPercent: 12, ease: 'none', scrollTrigger: scrub });
  gsap.to($('#heroGlow'), { yPercent: 45, opacity: 0.25, ease: 'none', scrollTrigger: scrub });
  gsap.to($('.hero__grid'), { yPercent: 16, ease: 'none', scrollTrigger: scrub });

  // Mouse parallax
  if (!mqFine.matches) return;
  const words = $$('.hero__word');
  const figure = $('#heroFigure');
  const glow = $('#heroGlow');
  const grid = $('.hero__grid');
  const to = (targets, prop, duration) => targets.map((el) => gsap.quickTo(el, prop, { duration, ease: 'power3.out' }));
  const wordX = to(words, 'x', 1.5);
  const glowX = to([glow], 'x', 1.2);
  const glowY = to([glow], 'y', 1.2);
  const figX = to([figure], 'x', 1.1);
  const figY = to([figure], 'y', 1.1);
  const gridX = to([grid], 'x', 1);

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = hero.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    wordX.forEach((f) => f(nx * 26));
    glowX.forEach((f) => f(nx * 44));
    glowY.forEach((f) => f(ny * 26));
    figX.forEach((f) => f(nx * 14));
    figY.forEach((f) => f(ny * 8));
    gridX.forEach((f) => f(-nx * 8));
  });
  hero.addEventListener('pointerleave', () => {
    [...wordX, ...glowX, ...glowY, ...figX, ...figY, ...gridX].forEach((f) => f(0));
  });
}

/* ───────────────────────────── work gallery ───────────────────────────── */
function updateWorkUI() {
  if (!projectEls.length) return;
  const trackRect = workTrack.getBoundingClientRect();
  // How far the cards have moved: the pinned tween translates the track on desktop,
  // the CSS carousel scrolls it natively on mobile / reduced motion.
  const pinned = !!state.pinST && hasGSAP;
  const scrollX = doc.dir === 'rtl' ? -workTrack.scrollLeft : workTrack.scrollLeft;
  const moved = pinned ? Math.abs(Number(gsap.getProperty(workTrack, 'x')) || 0) : Math.abs(scrollX);
  // Card centres are compared in the track's own (untransformed) coordinates.
  const center = window.innerWidth / 2 - trackRect.left + scrollX;
  let best = 0;
  let bestDist = Infinity;
  projectEls.forEach((el, i) => {
    const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  });
  const dist = Math.max(1, workTrack.scrollWidth - workStage.clientWidth);
  // At either end of the track the counter names the end card, even when the
  // neighbouring card is the one nearest the centre.
  if (moved >= dist - 2) best = projectEls.length - 1;
  else if (moved <= 2) best = 0;
  if (best !== state.activeProject) {
    state.activeProject = best;
    workCur.textContent = pad(best + 1);
    if (hasGSAP && !reduced) {
      gsap.to(workGhost, {
        yPercent: -105,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          workGhost.textContent = pad(best + 1);
          gsap.fromTo(workGhost, { yPercent: 105 }, { yPercent: 0, duration: 0.5, ease: 'power3.out' });
        },
      });
    } else {
      workGhost.textContent = pad(best + 1);
    }
  }
  if (hasGSAP) gsap.set(workProgress, { scaleX: clamp(moved / dist, 0, 1) });
}

function initWork() {
  workTrack.addEventListener('scroll', updateWorkUI, { passive: true });

  // Card click → case study (modified clicks still open the live site).
  workTrack.addEventListener('click', (e) => {
    const frame = e.target.closest('.project__frame');
    if (!frame || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openCase(Number(frame.closest('.project').dataset.index), frame);
  });

  // Keyboard: bring a focused card into view while the gallery is pinned.
  workTrack.addEventListener('focusin', (e) => {
    const frame = e.target.closest('.project__frame');
    const st = state.pinST;
    if (!frame || !st || !st.isActive) return;
    const card = frame.closest('.project');
    const r = card.getBoundingClientRect();
    if (r.left >= 0 && r.right <= window.innerWidth) return;
    const dist = Math.max(1, workTrack.scrollWidth - workStage.clientWidth);
    const sign = doc.dir === 'rtl' ? 1 : -1;
    const wantX = (window.innerWidth - card.offsetWidth) / 2 - card.offsetLeft;
    const progress = clamp(-wantX / (sign * dist), 0, 1);
    const y = st.start + progress * (st.end - st.start);
    if (state.lenis) state.lenis.scrollTo(y, { duration: 0.7 });
    else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  });

  $('#workAll')?.addEventListener('click', (e) => openCase(state.activeProject, e.currentTarget));

  // Tilt + cursor glow on the browser frames.
  if (hasGSAP && !reduced && mqFine.matches) {
    $$('.project__frame').forEach((frame) => {
      const browser = $('.browser', frame);
      const rx = gsap.quickTo(browser, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(browser, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      frame.addEventListener('pointermove', (e) => {
        const r = frame.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        frame.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        frame.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        ry((px - 0.5) * 7);
        rx((0.5 - py) * 5);
      });
      frame.addEventListener('pointerleave', () => {
        rx(0);
        ry(0);
      });
    });
  }

  if (!hasGSAP) return;

  // Desktop: pin the section and scroll the track sideways.
  // Mobile / reduced motion: the CSS carousel (native swipe + snap) takes over.
  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 901px)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => {
    const { desktop, reduce } = ctx.conditions;
    if (!desktop || reduce) {
      state.pinST = null;
      updateWorkUI();
      return;
    }
    const section = $('#work');
    const distance = () => Math.max(0, workTrack.scrollWidth - workStage.clientWidth);
    const tween = gsap.to(workTrack, {
      x: () => (doc.dir === 'rtl' ? 1 : -1) * distance(),
      ease: 'none',
      // on the tween (not the ScrollTrigger) so it also fires while the scrub catches up
      onUpdate: updateWorkUI,
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: updateWorkUI,
      },
    });
    state.pinST = tween.scrollTrigger;
    return () => {
      state.pinST = null;
    };
  });
}

/* ───────────────────────────── systems ───────────────────────────── */
function initSystems() {
  // Telegram: the chat starts empty, then the order message arrives.
  $$('[data-tg]').forEach((fig, i) => {
    const empty = $('.tg__empty', fig);
    const bubble = $('.tg__bubble', fig);
    const toast = $('.tg__toast', fig);
    if (!empty || !bubble) return;
    if (!hasGSAP) return;

    gsap.set(empty, { opacity: 1 });
    gsap.set(bubble, { opacity: 0, y: 28, scale: 0.8, transformOrigin: '0% 100%' });
    // normalise the CSS centring into percentages so the drop-in can use yPercent
    gsap.set(toast, { x: 0, y: 0, xPercent: -50, yPercent: -170, opacity: 0 });
    if (reduced) {
      gsap.set(bubble, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const decoded = Promise.allSettled([empty.decode?.(), bubble.decode?.()].filter(Boolean));
    ScrollTrigger.create({
      trigger: fig,
      start: 'top 72%',
      once: true,
      onEnter: () => {
        decoded.then(() => {
          gsap
            .timeline({ delay: i * 0.45 })
            .fromTo(toast, { yPercent: -170, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.5)' })
            .to(bubble, { opacity: 1, duration: 0.2 }, '+=0.3')
            .to(bubble, { y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.6)' }, '<')
            .to(toast, { yPercent: -170, opacity: 0, duration: 0.5, ease: 'power3.in' }, '+=2.4');
        });
      },
    });
  });

  // Dashboard numbers
  if (!hasGSAP) return;
  $$('#dashStats [data-count]').forEach((el) => {
    if (reduced) {
      const end = parseFloat(el.dataset.count) || 0;
      el.textContent = end.toFixed(parseInt(el.dataset.decimals || '0', 10)) + (el.dataset.suffix || '');
      return;
    }
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => countUp(el, { duration: 1.9 }),
    });
  });
}

/* ───────────────────────────── section reveals ───────────────────────────── */
function initReveals() {
  if (!hasGSAP || reduced) return;
  const dir = state.lang === 'ar' ? -1 : 1;
  const up = (targets, trigger, { y = 34, stagger = 0, start = 'top 86%', duration = 0.9 } = {}) =>
    gsap.from(targets, {
      y,
      opacity: 0,
      duration,
      ease: 'power3.out',
      stagger,
      scrollTrigger: { trigger, start, once: true },
    });

  // Section heads
  $$('.section-head, .work__head').forEach((head) => {
    const eyebrow = $('.eyebrow', head);
    const lead = $('.section-lead', head);
    const line = $('.hairline', head);
    if (eyebrow) {
      gsap.from(eyebrow, {
        opacity: 0,
        x: -24 * dir,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: head, start: 'top 86%', once: true },
      });
    }
    if (lead) up(lead, head, { y: 24, start: 'top 82%' });
    if (line) {
      gsap.from(line, {
        scaleX: 0,
        duration: 1.3,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: head, start: 'top 80%', once: true },
      });
    }
  });

  // Systems
  up($$('.sys-row--bots .sys-num, .sys-row--bots .sys-text, .sys-row--bots .sys-list li, .sys-row--bots .sys-note'), '.sys-row--bots', { stagger: 0.06, y: 24 });
  up($$('.sys-row--dash .sys-num, .sys-row--dash .sys-text, .sys-row--dash .sys-list li, .sys-row--dash .sys-note'), '.sys-row--dash', { stagger: 0.06, y: 24 });
  up($('.sys-row--bots .sys-devices'), '.sys-row--bots', { y: 56, start: 'top 78%', duration: 1.1 });
  up($('.sys-row--dash .dash'), '.sys-row--dash', { y: 56, start: 'top 78%', duration: 1.1 });

  // Services
  up($$('.service'), '.services__list', { stagger: 0.09, y: 46, start: 'top 84%' });

  // About
  up($$('.about__col--skills .skills__group, .about__col--skills .chips li'), '.about__col--skills', { stagger: 0.03, y: 20, start: 'top 82%' });
  up($$('.process__step'), '#process', { stagger: 0.1, y: 26, start: 'top 82%' });
  gsap.to('.process__line', {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: { trigger: '#process', start: 'top 70%', end: 'bottom 62%', scrub: 0.4 },
  });
  $$('.process__step').forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 64%',
      onToggle: (self) => step.classList.toggle('is-active', self.isActive),
    });
  });
  gsap.from('.quote', {
    clipPath: 'inset(100% 0 0 0)',
    duration: 1.15,
    ease: 'power4.inOut',
    scrollTrigger: { trigger: '.quote', start: 'top 86%', once: true },
  });
  up($$('.quote > *'), '.quote', { stagger: 0.08, y: 24, start: 'top 72%' });

  // Contact
  up($$('.contact__intro > *:not(.contact__title)'), '.contact__intro', { stagger: 0.1, y: 24, start: 'top 84%' });
  gsap.from('.contact__title .spark', {
    scale: 0,
    rotation: -180,
    duration: 1,
    ease: 'back.out(2)',
    scrollTrigger: { trigger: '.contact__title', start: 'top 80%', once: true },
  });
  up($$('.contact__list li'), '.contact__list', { stagger: 0.08, y: 24, start: 'top 84%' });
  gsap.from('.laptop', {
    opacity: 0,
    y: 70,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.contact__visual', start: 'top 86%', once: true },
  });
  gsap.fromTo('.laptop', { yPercent: 8 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Footer
  up($$('.footer__top > *'), '.footer__top', { stagger: 0.08, y: 18, start: 'top 92%' });
  up($$('.footer__bottom > *'), '.footer__bottom', { stagger: 0.08, y: 14, start: 'top 95%' });
}

/* ───────────────────────────── chrome: bar, nav, menu, anchors ───────────────────────────── */
function initChrome() {
  const topbar = $('#topbar');
  const bar = $('#scrollProgress');
  const wa = $('.wa-float');
  let maxScroll = 1;

  const onScroll = () => {
    topbar.classList.toggle('is-scrolled', window.scrollY > 30);
    if (hasGSAP) gsap.set(bar, { scaleX: clamp(window.scrollY / maxScroll, 0, 1) });
  };
  const measure = () => {
    maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    onScroll();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measure);
  if (hasGSAP) ScrollTrigger.addEventListener('refresh', measure);
  measure();

  if (hasGSAP) {
    $$('.topbar__nav a').forEach((link) => {
      const target = $(link.getAttribute('href'));
      if (!target) return;
      ScrollTrigger.create({
        trigger: target,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self) => link.classList.toggle('is-active', self.isActive),
      });
    });
    if (wa) {
      wa.classList.add('is-hidden');
      // Hidden over the hero (the contact details are right there) and over the footer
      // (which has its own WhatsApp link), so it never covers the "back to top" link.
      ScrollTrigger.create({
        trigger: $('#hero'),
        start: 'top top',
        end: 'bottom top',
        onToggle: (self) => wa.classList.toggle('is-hidden', self.isActive),
      });
      ScrollTrigger.create({
        trigger: $('.footer'),
        start: 'top 96%',
        onToggle: (self) => wa.classList.toggle('is-hidden', self.isActive),
      });
    }
  }

  // Mobile menu
  const menuBtn = $('#menuBtn');
  const menu = $('#menu');
  const setMenu = (open) => {
    state.menuOpen = open;
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menu'));
    menu.setAttribute('aria-hidden', String(!open));
    lockScroll(open);
    if (open && hasGSAP && !reduced) {
      gsap.fromTo($$('.menu__nav a', menu), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power4.out', stagger: 0.06, delay: 0.25, overwrite: true });
    }
  };
  menuBtn.addEventListener('click', () => setMenu(!state.menuOpen));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.menuOpen) setMenu(false);
  });

  // In-page links
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = id === '#top' ? doc.body : $(id);
      if (!target) return;
      e.preventDefault();
      if (state.menuOpen) setMenu(false);
      if (state.lenis) state.lenis.scrollTo(id === '#top' ? 0 : target, { duration: 1.3 });
      else (id === '#top' ? window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }) : target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));
      try {
        history.replaceState(null, '', id);
      } catch (err) {
        /* file:// — skip */
      }
      if (link.classList.contains('skip-link')) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });

  // Language toggle
  $('#langToggle').addEventListener('click', () => {
    setLang(state.lang === 'en' ? 'ar' : 'en');
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      }
    } catch (err) {
      /* ignore */
    }
  });
}

/* ───────────────────────────── custom cursor + magnetic buttons ───────────────────────────── */
function initCursor() {
  if (!hasGSAP || reduced || !mqFine.matches) return;
  const root = $('#cursor');
  const dot = $('.cursor__dot', root);
  const ring = $('.cursor__ring', root);
  const dx = gsap.quickTo(dot, 'x', { duration: 0.09, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.09, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3' });
  const scale = { state: 1, press: 1 };
  const applyScale = () => gsap.to(ring, { scale: scale.state * scale.press, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
  let shown = false;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      if (!shown) {
        shown = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        root.classList.add('is-on');
        doc.classList.add('has-cursor');
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    },
    { passive: true },
  );
  document.addEventListener('mouseleave', () => root.classList.remove('is-on'));
  document.addEventListener('mouseenter', () => shown && root.classList.add('is-on'));

  document.addEventListener('pointerover', (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el) return;
    const view = el.closest('[data-cursor="view"]');
    const link = el.closest('a, button, [data-cursor="link"]');
    root.classList.toggle('is-view', !!view);
    root.classList.toggle('is-link', !view && !!link);
    scale.state = view ? 2.5 : link ? 1.55 : 1;
    applyScale();
  });
  document.addEventListener('pointerdown', () => {
    scale.press = 0.8;
    applyScale();
  });
  document.addEventListener('pointerup', () => {
    scale.press = 1;
    applyScale();
  });
}

function initMagnetic() {
  if (!hasGSAP || reduced || !mqFine.matches) return;
  $$('[data-magnetic], .btn, .lang, .case__close').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    let cx = 0;
    let cy = 0;
    el.addEventListener('pointerenter', () => {
      const r = el.getBoundingClientRect();
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
    });
    el.addEventListener('pointermove', (e) => {
      x((e.clientX - cx) * 0.32);
      y((e.clientY - cy) * 0.32);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: true });
    });
  });
}

/* ───────────────────────────── case-study overlay ───────────────────────────── */
const projectImg = (i) => (projectEls[i] ? $('img', projectEls[i]) : null);

function fillCase(i) {
  const p = PROJECTS[i];
  const c = p[state.lang] || p.en;
  state.caseIndex = i;
  $('#caseIndex').textContent = p.index;
  $('#caseTotal').textContent = pad(PROJECTS.length);
  $('#caseUrl').textContent = p.domain;
  const live = $('#caseLive');
  live.hidden = !p.live;
  live.textContent = t('case.live');
  const img = $('#caseImg');
  img.srcset = `${p.image}.webp`;
  img.src = `${p.image}.jpg`;
  img.alt = `${c.title} — ${c.tagline}`;
  $('#caseCat').textContent = c.category;
  $('#caseYear').textContent = p.year;
  $('#caseTitle').textContent = c.title;
  $('#caseTagline').textContent = c.tagline;
  $('#caseBuilt').textContent = c.built;
  $('#caseFeatures').innerHTML = c.features.map((f) => `<li>${esc(f)}</li>`).join('');
  $('#caseTech').innerHTML = c.tech.map((f) => `<li>${esc(f)}</li>`).join('');
  const visit = $('#caseVisit');
  visit.href = p.url;
  visit.setAttribute('aria-label', `${t('case.visit')}: ${c.title}`);
}

function preloadCaseImage(i) {
  const img = new Image();
  img.src = `${PROJECTS[i].image}.webp`;
  const decoded = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
  return Promise.race([decoded, new Promise((r) => setTimeout(r, 700))]);
}

function setCaseVisible(on) {
  $('#caseBackdrop').style.opacity = on ? '1' : '0';
  $('#casePanel').style.opacity = on ? '1' : '0';
  $('#caseImg').style.opacity = '1';
}

function makeClone(src) {
  const clone = document.createElement('img');
  clone.className = 'case__clone';
  clone.src = src.currentSrc || src.src;
  clone.alt = '';
  clone.setAttribute('aria-hidden', 'true');
  document.body.appendChild(clone);
  return clone;
}

const inView = (el) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.right > 0 && r.left < window.innerWidth && r.bottom > 0 && r.top < window.innerHeight;
};

function openCase(i, opener) {
  if (state.caseOpen) {
    goToCase(i);
    return;
  }
  const root = $('#case');
  const panel = $('#casePanel');
  const backdrop = $('#caseBackdrop');
  const view = $('#caseView');
  const img = $('#caseImg');
  state.caseOpen = true;
  state.caseOpener = opener || document.activeElement;
  fillCase(i);
  panel.scrollTop = 0;
  root.classList.add('is-open');
  root.setAttribute('aria-hidden', 'false');
  lockScroll(true);
  document.addEventListener('keydown', onCaseKey);
  $('#caseClose').focus({ preventScroll: true });

  if (!hasGSAP || reduced) {
    setCaseVisible(true);
    return;
  }

  // Shared-element flight: a clone of the card image travels to the overlay.
  const src = projectImg(i);
  let clone = null;
  let target = null;
  if (src && src.complete && src.naturalWidth && inView(src)) {
    const from = src.getBoundingClientRect();
    target = view.getBoundingClientRect();
    clone = makeClone(src);
    gsap.set(clone, { x: from.left, y: from.top, width: from.width, height: from.height });
  }
  state.caseTween?.kill();
  gsap.set([$('.case__media'), $('.case__info')], { clearProps: 'transform,opacity' });
  gsap.set([backdrop, panel], { opacity: 0 });
  gsap.set(img, { opacity: clone ? 0 : 1 });
  if (!clone) gsap.fromTo(img, { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' });
  gsap.to(backdrop, { opacity: 1, duration: 0.6, ease: 'power2.out' });
  gsap.to(panel, { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.15 });
  if (clone) {
    gsap.to(clone, {
      x: target.left,
      y: target.top,
      width: target.width,
      height: target.height,
      duration: 0.95,
      ease: 'power4.inOut',
      delay: 0.05,
      onComplete: () => {
        gsap.set(img, { opacity: 1 });
        clone.remove();
      },
    });
  }
  gsap.fromTo($$('.case__info > *'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.05, delay: 0.4, clearProps: 'transform,opacity' });
}

function closeCase() {
  if (!state.caseOpen) return;
  state.caseOpen = false;
  const root = $('#case');
  const panel = $('#casePanel');
  const backdrop = $('#caseBackdrop');
  const img = $('#caseImg');
  root.setAttribute('aria-hidden', 'true');
  document.removeEventListener('keydown', onCaseKey);

  let clone = null;
  const done = () => {
    root.classList.remove('is-open');
    clone?.remove();
    if (hasGSAP) gsap.set(img, { opacity: 1, clearProps: 'transform' });
    panel.scrollTop = 0;
    lockScroll(false);
    if (state.caseOpener && document.contains(state.caseOpener)) state.caseOpener.focus({ preventScroll: true });
  };

  if (!hasGSAP || reduced) {
    setCaseVisible(false);
    done();
    return;
  }

  const src = projectImg(state.caseIndex);
  if (src && src.complete && inView(src)) {
    const from = $('#caseView').getBoundingClientRect();
    const to = src.getBoundingClientRect();
    clone = makeClone(src);
    gsap.set(clone, { x: from.left, y: from.top, width: from.width, height: from.height });
    gsap.set(img, { opacity: 0 });
    gsap.to(clone, { x: to.left, y: to.top, width: to.width, height: to.height, duration: 0.85, ease: 'power4.inOut', delay: 0.1 });
  }
  gsap.to(panel, { opacity: 0, duration: 0.3, ease: 'power2.in' });
  gsap.to(backdrop, { opacity: 0, duration: 0.45, ease: 'power2.in', delay: clone ? 0.4 : 0.1, onComplete: done });
}

function goToCase(i) {
  const n = PROJECTS.length;
  const next = ((i % n) + n) % n;
  if (next === state.caseIndex) return;
  if (!hasGSAP || reduced) {
    fillCase(next);
    return;
  }
  const media = $('.case__media');
  const info = $('.case__info');
  state.caseTween?.kill();
  state.caseTween = gsap
    .timeline()
    .to([media, info], { opacity: 0, y: -14, duration: 0.2, ease: 'power2.in' })
    .add(() => {
      preloadCaseImage(next).then(() => {
        fillCase(next);
        $('#casePanel').scrollTop = 0;
        gsap.fromTo([media, info], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' });
      });
    });
}

function onCaseKey(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeCase();
    return;
  }
  const rtl = state.lang === 'ar';
  if (e.key === 'ArrowRight') return goToCase(state.caseIndex + (rtl ? -1 : 1));
  if (e.key === 'ArrowLeft') return goToCase(state.caseIndex + (rtl ? 1 : -1));
  if (e.key !== 'Tab') return;
  const focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', $('#casePanel')).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function initCase() {
  $('#caseClose').addEventListener('click', closeCase);
  $('#caseBackdrop').addEventListener('click', closeCase);
  $('#casePrev').addEventListener('click', () => goToCase(state.caseIndex - 1));
  $('#caseNext').addEventListener('click', () => goToCase(state.caseIndex + 1));
}

/* ───────────────────────────── preloader ───────────────────────────── */
function runPreloader() {
  const pre = $('#preloader');
  const wipe = $('#wipe');
  const count = $('#preloaderCount');
  const bar = $('#preloaderBar');
  const heroImg = $('#heroFigure img');

  const finish = () => {
    doc.classList.remove('is-loading');
    if (pre) pre.style.display = 'none';
    if (wipe) wipe.style.visibility = 'hidden';
    if (state.lenis) state.lenis.start();
    if (hasGSAP) ScrollTrigger.refresh();
  };

  if (!hasGSAP || reduced) {
    finish();
    return;
  }
  state.lenis?.stop();

  // Give fonts and the portrait a moment, but never hold the page hostage.
  Promise.allSettled([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    heroImg?.decode ? heroImg.decode().catch(() => {}) : Promise.resolve(),
    new Promise((r) => setTimeout(r, 1500)),
  ]).then(() => {
    const proxy = { v: 0 };
    // red panel waits directly behind the preloader (y: 0 clears the CSS pixel offset)
    gsap.set(wipe, { autoAlpha: 1, y: 0, yPercent: 0 });
    gsap
      .timeline({ onComplete: finish })
      .to(proxy, {
        v: 100,
        duration: 1.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          count.textContent = pad(proxy.v, 3);
          gsap.set(bar, { scaleX: proxy.v / 100 });
        },
      })
      .to(pre, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.1')
      .to(wipe, { yPercent: -101, duration: 1, ease: 'power4.inOut' }, '-=0.35')
      .add(() => {
        state.introPlayed = true;
        state.intro?.play();
      }, '-=0.7');
  });
}

/* ───────────────────────────── boot ───────────────────────────── */
function boot() {
  $('#year').textContent = new Date().getFullYear();
  buildProjects();
  applyLang(state.lang, { save: false });
  splitAll();

  initLenis();
  initHero();
  initMarquee();
  initWork();
  initSystems();
  initSplitReveals();
  initReveals();
  initChrome();
  initCase();
  initCursor();
  initMagnetic();

  if (hasGSAP) {
    ScrollTrigger.config({ ignoreMobileResize: true });
    ScrollTrigger.refresh();
    document.fonts?.ready.then(() => {
      // Web fonts change text widths: refill the marquee and re-measure every trigger.
      const track = $('#marqueeTrack');
      if (track.scrollWidth < window.innerWidth * 2) buildMarquee();
      initMarquee();
      ScrollTrigger.refresh();
    });
    window.addEventListener('resize', () => {
      const track = $('#marqueeTrack');
      if (track.scrollWidth < window.innerWidth * 2) {
        buildMarquee();
        initMarquee();
      }
    });
  }

  runPreloader();
}

boot();
