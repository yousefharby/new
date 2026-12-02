/**
 * Single source of truth for the portfolio content.
 * Edit here, refresh the page — nothing else needs to change.
 *
 * Every visible string exists in English (en) and Arabic (ar).
 */

export const PROJECTS = [
  {
    id: 'sedra-store',
    index: '01',
    url: 'https://sedrastores.com',
    domain: 'sedrastores.com',
    image: 'public/work/01-sedra-store-live',
    size: 'xl',
    live: true,
    year: '2026',
    en: {
      title: 'Sedra Store',
      category: 'E-commerce · Order system · Telegram bot',
      tagline: 'Arabic online store for prayer mats',
      built:
        'A complete Arabic online store for prayer mats and Islamic home pieces: product catalogue, cart, a checkout that prices shipping per governorate, an admin dashboard with analytics, and a Telegram bot that delivers every order the second it is placed.',
      features: [
        'Arabic RTL storefront, designed mobile-first',
        'Order form with governorate-based shipping',
        'Admin dashboard: visitors, funnel, conversion, best sellers, top governorates',
        'Telegram order bot: product photo, customer data, totals, payment, timestamp',
        'Order confirmation and customer contact over WhatsApp',
      ],
      tech: ['Storefront', 'Order system', 'Shipping logic', 'Admin dashboard', 'Telegram Bot API'],
    },
    ar: {
      title: 'سدرة ستور',
      category: 'متجر إلكتروني · نظام طلبات · بوت تيليجرام',
      tagline: 'متجر إلكتروني عربي لسجادات الصلاة',
      built:
        'متجر إلكتروني عربي متكامل لسجادات الصلاة ومستلزمات البيت الإسلامي: كتالوج منتجات، سلة، صفحة طلب تحسب الشحن حسب المحافظة، لوحة تحكم وإحصائيات، وبوت تيليجرام يوصّل كل طلب لحظة إرساله.',
      features: [
        'واجهة عربية RTL مصممة للموبايل أولًا',
        'نموذج طلب بحساب الشحن حسب المحافظة',
        'لوحة تحكم: الزوار، مسار الشراء، التحويل، الأكثر مبيعًا، أعلى المحافظات',
        'بوت تيليجرام: صورة المنتج، بيانات العميل، الإجمالي، طريقة الدفع، الوقت',
        'تأكيد الطلب والتواصل مع العميل عبر واتساب',
      ],
      tech: ['واجهة المتجر', 'نظام الطلبات', 'منطق الشحن', 'لوحة التحكم', 'Telegram Bot API'],
    },
  },
  {
    id: 'sedra-stores-concept',
    index: '02',
    url: 'https://youdefharby407-blip.github.io/Sedra-Store/',
    domain: 'youdefharby407-blip.github.io/Sedra-Store',
    image: 'public/work/02-sedra-stores-concept',
    size: 'lg',
    year: '2026',
    en: {
      title: 'Sedra Stores — Luxury Concept',
      category: 'Luxury concept storefront',
      tagline: 'A premium direction for the Sedra brand',
      built:
        'A luxury concept for the Sedra brand: a dark editorial storefront with gold accents, a full-bleed hero, collections and product pages, a cart and a brand story — positioning prayer essentials as a premium gift.',
      features: [
        'Cinematic full-bleed hero',
        'Collections and product pages',
        'Cart with live item count',
        'Brand story and contact flow',
        'Responsive across phone, tablet and desktop',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    ar: {
      title: 'سدرة ستورز — نسخة فاخرة',
      category: 'تصميم فاخر لمتجر',
      tagline: 'اتجاه فاخر لعلامة سدرة',
      built:
        'تصميم فاخر لعلامة سدرة: واجهة داكنة بطابع تحريري ولمسات ذهبية، هيرو بعرض كامل، مجموعات وصفحات منتجات، سلة تسوق وقصة للعلامة — تقديم مستلزمات الصلاة كهدية فاخرة.',
      features: [
        'هيرو سينمائي بعرض كامل',
        'مجموعات وصفحات منتجات',
        'سلة تسوق بعدّاد مباشر',
        'قصة العلامة ومسار التواصل',
        'تصميم متجاوب على الموبايل والتابلت والكمبيوتر',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
  },
  {
    id: 'yours-beauty',
    index: '03',
    url: 'https://yousefharby.github.io/yours/',
    domain: 'yousefharby.github.io/yours',
    image: 'public/work/03-yours-beauty',
    size: 'lg',
    year: '2026',
    en: {
      title: 'YOURS Beauty Treatment',
      category: 'Bilingual beauty store',
      tagline: 'Luxury hair-care, in Arabic and English',
      built:
        'A bilingual (AR/EN) storefront for a luxury hair-care brand: a cinematic hero, a product catalogue with prices, an order form with free-shipping logic, a trust bar and a floating WhatsApp button.',
      features: [
        'Instant Arabic / English switch with RTL layout',
        'Product catalogue with prices in EGP',
        'Order form with free-shipping threshold',
        'Trust bar: authenticity, returns, support',
        'Floating WhatsApp button',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    ar: {
      title: 'يورز — بيوتي تريتمنت',
      category: 'متجر تجميل ثنائي اللغة',
      tagline: 'عناية فاخرة بالشعر بالعربي والإنجليزي',
      built:
        'متجر ثنائي اللغة (عربي/إنجليزي) لعلامة فاخرة للعناية بالشعر: هيرو سينمائي، كتالوج منتجات بالأسعار، نموذج طلب مع شحن مجاني، شريط ثقة وزر واتساب عائم.',
      features: [
        'تبديل فوري بين العربي والإنجليزي مع واجهة RTL',
        'كتالوج منتجات بالأسعار بالجنيه المصري',
        'نموذج طلب مع حد للشحن المجاني',
        'شريط ثقة: أصلي، استرجاع، دعم',
        'زر واتساب عائم',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
  },
  {
    id: 'om-nour',
    index: '04',
    url: 'https://youdefharby407-blip.github.io/Om-nour/',
    domain: 'youdefharby407-blip.github.io/Om-nour',
    image: 'public/work/04-om-nour',
    size: 'lg',
    year: '2026',
    en: {
      title: 'Om Nour — Luxury Herbs',
      category: 'Storefront + order bot',
      tagline: 'Luxury herbs and natural essence',
      built:
        'A storefront for a luxury herbs and natural essence brand, paired with a Telegram bot that turns every order into a structured message: customer, address, items, total, payment method and time.',
      features: [
        'Brand hero, story and "why us" sections',
        'Collections and shop pages',
        'Cart with live item count',
        'Admin entry point',
        'Telegram order bot with hashtags and timestamp',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Telegram Bot API'],
    },
    ar: {
      title: 'أم نور — أعشاب فاخرة',
      category: 'متجر + بوت طلبات',
      tagline: 'أعشاب فاخرة وخلاصات طبيعية',
      built:
        'متجر لعلامة أعشاب فاخرة وخلاصات طبيعية، مع بوت تيليجرام يحوّل كل طلب إلى رسالة منظمة: العميل، العنوان، المنتجات، الإجمالي، طريقة الدفع والوقت.',
      features: [
        'هيرو وقصة العلامة وقسم لماذا نحن',
        'صفحات المجموعات والمتجر',
        'سلة تسوق بعدّاد مباشر',
        'مدخل لوحة التحكم',
        'بوت طلبات تيليجرام بالهاشتاج والوقت',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Telegram Bot API'],
    },
  },
  {
    id: '27-juniors',
    index: '05',
    url: 'https://yousefharby.github.io/Zmls/',
    domain: 'yousefharby.github.io/Zmls',
    image: 'public/work/05-27-juniors',
    size: 'lg',
    year: '2026',
    en: {
      title: '27 Juniors',
      category: 'School community site',
      tagline: 'A class site that keeps everyone together',
      built:
        'A class community site for 27 Juniors: bilingual pages for students, teachers and a gallery, a join form and an admin area — one place for a whole class to keep its memories.',
      features: [
        'Arabic / English switch',
        'Students and teachers directories',
        'Photo gallery',
        'Join form and admin area',
        'Mobile-first layout',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    ar: {
      title: '27 Juniors',
      category: 'موقع مجتمع مدرسي',
      tagline: 'موقع لفصل دراسي يجمع الجميع',
      built:
        'موقع لمجتمع فصل 27 Juniors: صفحات ثنائية اللغة للطلاب والمدرسين ومعرض الصور، نموذج انضمام ولوحة تحكم — مكان واحد يحفظ ذكريات الفصل.',
      features: [
        'تبديل بين العربي والإنجليزي',
        'أدلة للطلاب والمدرسين',
        'معرض صور',
        'نموذج انضمام ولوحة تحكم',
        'تصميم للموبايل أولًا',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
  },
  {
    id: 'yousef-x-venom',
    index: '06',
    url: 'https://youdefharby407-blip.github.io/Yousef-X-Venom/',
    domain: 'youdefharby407-blip.github.io/Yousef-X-Venom',
    image: 'public/work/06-yousef-x-venom',
    size: 'lg',
    year: '2026',
    en: {
      title: 'Yousef × Venom',
      category: 'Creative experience',
      tagline: 'An alter-ego experiment',
      built:
        'A creative alter-ego experience: an interactive poster with a hover-reveal effect, a character page and a portfolio / experience / contact flow — an experiment in cinematic web design.',
      features: [
        'Hover-reveal poster interaction',
        'Full-height poster hero',
        'Character page',
        'Portfolio, experience and contact sections',
        'Custom motion and transitions',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    ar: {
      title: 'يوسف × فينوم',
      category: 'تجربة تفاعلية إبداعية',
      tagline: 'تجربة لشخصية بديلة',
      built:
        'تجربة تفاعلية لشخصية بديلة: بوستر يتفاعل مع حركة الماوس، صفحة شخصية ومسار للأعمال والخبرات والتواصل — تجربة في التصميم السينمائي للويب.',
      features: [
        'تفاعل البوستر مع حركة الماوس',
        'هيرو بعرض كامل للبوستر',
        'صفحة الشخصية',
        'أقسام الأعمال والخبرات والتواصل',
        'حركات وانتقالات مخصصة',
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
  },
  {
    id: 'portfolio-v1',
    index: '07',
    url: 'https://youdefharby407-blip.github.io/My-Portfolio/',
    domain: 'youdefharby407-blip.github.io/My-Portfolio',
    image: 'public/work/07-portfolio-v1',
    size: 'sm',
    archive: true,
    year: '2026',
    en: {
      title: 'Portfolio v1',
      category: 'Archive · First portfolio',
      tagline: 'Where it started',
      built:
        'The first version of my portfolio: a gold-on-black editorial layout with a serif wordmark and sections for work, gallery, skills and contact.',
      features: ['Editorial layout', 'Work and gallery', 'Skills', 'Contact'],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    ar: {
      title: 'بورتفوليو v1',
      category: 'أرشيف · أول بورتفوليو',
      tagline: 'من هنا بدأت',
      built:
        'النسخة الأولى من بورتفوليو: تصميم تحريري بالذهبي على الأسود مع اسم بخط serif وأقسام للأعمال والمعرض والمهارات والتواصل.',
      features: ['تصميم تحريري', 'أعمال ومعرض', 'مهارات', 'تواصل'],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
  },
  {
    id: 'portfolio-v3',
    index: '08',
    url: 'https://youdefharby407-blip.github.io/My-Protifolio-3/',
    domain: 'youdefharby407-blip.github.io/My-Protifolio-3',
    image: 'public/work/08-portfolio-v3',
    size: 'sm',
    archive: true,
    year: '2026',
    en: {
      title: 'Portfolio v3',
      category: 'Archive · Third iteration',
      tagline: 'Neon type, developer focus',
      built:
        'The third iteration: neon gradient typography, a kinetic hero headline and a darker, developer-focused layout.',
      features: ['Kinetic hero type', 'Gradient typography', 'Projects and skills', 'Contact'],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    ar: {
      title: 'بورتفوليو v3',
      category: 'أرشيف · النسخة الثالثة',
      tagline: 'تايبوجرافي نيون وتركيز على المطور',
      built:
        'النسخة الثالثة: تايبوجرافي نيون بتدرجات لونية، عنوان رئيسي متحرك وتصميم داكن يركز على المطور.',
      features: ['عنوان رئيسي متحرك', 'تايبوجرافي بتدرجات', 'مشاريع ومهارات', 'تواصل'],
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
  },
];

/* The Sedra Store dashboard figures (9.5K+ visitors, 180+ orders, 330+ checkout-form
   opens, 1.9% conversion) and the contact links live in index.html — the markup is the
   single source of truth for them. */

/** Marquee between the hero and the work section. */
export const MARQUEE = {
  en: [
    'Full-stack development',
    'E-commerce',
    'Media buying',
    'Graphic design',
    'Telegram bots',
    'Branding',
    'Order automation',
  ],
  ar: [
    'تطوير مواقع',
    'متاجر إلكترونية',
    'إعلانات ممولة',
    'تصميم جرافيك',
    'بوتات تيليجرام',
    'براندينج',
    'أتمتة الطلبات',
  ],
};
