import type { Lang } from '@/lib/i18n'

export const business = {
  name: 'Dar Zitoun',
  nameAr: 'دار الزيتون',
  founded: 1928,
  city: 'Sidi Bou Saïd',
  /* Fictional contact details: example TLD e-mail, placeholder phone. */
  email: 'no-reply@darzitoun.example',
  phone: '+21600000000',
  phoneDisplay: '+216 00 000 000',
  whatsappNumber: '21600000000',
  whatsappMessage: {
    fr: 'Bonjour Dar Zitoun, je souhaite commander une caisse de la récolte 2026.',
    ar: 'مرحبا دار الزيتون، أريد طلب صندوق من موسم 2026.',
  },
  address: {
    fr: '12, rue des Oliviers, Sidi Bou Saïd, Tunisie',
    ar: '12، نهج الزيتون، سيدي بوسعيد، تونس',
  },
} as const

export function whatsappLink(lang: Lang): string {
  const text = encodeURIComponent(business.whatsappMessage[lang])
  return `https://wa.me/${business.whatsappNumber}?text=${text}`
}

type Bilingual = Record<Lang, string>

export type Service = {
  slug: string
  title: Bilingual
  short: Bilingual
  description: Bilingual
  price: string
  unit: Bilingual
  image: string
  bullets: Array<Bilingual>
}

export const services: Service[] = [
  {
    slug: 'huile-vierge-extra',
    title: { fr: 'Huile d\u2019olive vierge extra', ar: 'زيت زيتون بكر ممتاز' },
    short: {
      fr: 'Une seule variété, Chemlali, pressée à froid sous 27 °C.',
      ar: 'صنف واحد، الشملالي، معصور على البارد تحت 27 درجة.',
    },
    description: {
      fr: "Notre bouteille principale. Olives Chemlali cueillies à la main sur les terrasses de Sidi Bou Saïd, pressées le jour même. Le goût est vert au départ, puis laisse une amande douce. Acidité 0,35 %, bouteille numérotée de 500 ml.",
      ar: 'قارورتنا الأساسية. زيتون شملالي مجني باليد من مصاطب سيدي بوسعيد، ويُعصر في نفس اليوم. الطعم أخضر في البداية ثم يترك لوزا حلوا. الحموضة 0.35 %، قارورة مرقّمة 500 مل.',
    },
    price: '32 DT',
    unit: { fr: 'la bouteille de 500 ml', ar: 'قارورة 500 مل' },
    image: '/images/bottle.jpg',
    bullets: [
      { fr: 'Récolte 2026, pression à froid', ar: 'موسم 2026، عصر على البارد' },
      { fr: 'Certifiée biologique', ar: 'معتمد عضوي' },
      { fr: 'Bouteille verre teinté, 500 ml', ar: 'قارورة زجاج ملون، 500 مل' },
    ],
  },
  {
    slug: 'harissa-maison',
    title: { fr: 'Harissa maison', ar: 'هريسة منزلية' },
    short: {
      fr: 'Piments séchés au soleil, ail, carvi. Sans conservateur.',
      ar: 'فلفل مجفف في الشمس، ثوم وكراوية. بدون مواد حافظة.',
    },
    description: {
      fr: "Piments rouges séchés sur les toits du village, écrasés à la meule, avec de l'ail frais, du carvi et un peu de notre huile. Le piquant reste modéré. Bocal de 200 g, à garder au frais après ouverture.",
      ar: 'فلفل أحمر مجفف على سطوح القرية، مطحون بالحجر، مع ثوم طازج وكراوية وقليل من زيتنا. الحرارة معتدلة. برطمان 200 غ، يُحفظ في البراد بعد الفتح.',
    },
    price: '9 DT',
    unit: { fr: 'le bocal de 200 g', ar: 'برطمان 200 غ' },
    image: '/images/harissa.jpg',
    bullets: [
      { fr: 'Sans additif ni conservateur', ar: 'بدون إضافات أو مواد حافظة' },
      { fr: 'Piments séchés au soleil', ar: 'فلفل مجفف في الشمس' },
      { fr: 'Bocal en verre refermable', ar: 'برطمان زجاج يُغلق' },
    ],
  },
  {
    slug: 'coffret-decouverte',
    title: { fr: 'Coffret découverte', ar: 'علبة الاكتشاف' },
    short: {
      fr: 'Huile 500 ml, harissa, olives et une cuillère en bois.',
      ar: 'زيت 500 مل، هريسة، زيتون وملعقة خشبية.',
    },
    description: {
      fr: "Trois produits et une cuillère en bois d'olivier, dans une boîte en carton recyclé imprimée en deux langues. C'est le cadeau que nos clients envoient à l'étranger. Carte manuscrite incluse si vous le demandez.",
      ar: 'ثلاثة منتجات وملعقة من خشب الزيتون، في علبة كرتون معاد تدويره مطبوعة بلغتين. هذا الهدية التي يرسلها عملاؤنا إلى الخارج. بطاقة مكتوبة باليد عند الطلب.',
    },
    price: '68 DT',
    unit: { fr: 'le coffret', ar: 'العلبة' },
    image: '/images/pantry-flatlay.jpg',
    bullets: [
      { fr: 'Boîte carton recyclé', ar: 'علبة كرتون معاد تدويره' },
      { fr: 'Étiquettes FR / AR', ar: 'بطاقات فرنسية وعربية' },
      { fr: 'Carte manuscrite offerte', ar: 'بطاقة يدوية مجانا' },
    ],
  },
  {
    slug: 'fourniture-restaurants',
    title: { fr: 'Fourniture restaurants', ar: 'توريد المطاعم' },
    short: {
      fr: 'Bidons de 5 L, fiches techniques, livraison hebdomadaire.',
      ar: 'عبوات 5 لتر، بطاقات تقنية وتوصيل أسبوعي.',
    },
    description: {
      fr: "Pour les restaurants, épiceries fines et maisons d'hôtes. Bidon de 5 L ou carton de 24 bouteilles, fiche technique avec date de récolte et acidité, échantillon gratuit avant la première commande. Livraison le mardi à Tunis, La Marsa et Sousse.",
      ar: 'للمطاعم ومتاجر الأغذية الفاخرة وبيوت الضيافة. عبوة 5 لتر أو صندوق 24 قارورة، بطاقة تقنية بتاريخ الجني والحموضة، وعيّنة مجانية قبل الطلب الأول. التوصيل الثلاثاء إلى تونس والمرسى وسوسة.',
    },
    price: 'sur devis',
    unit: { fr: 'à partir de 24 unités', ar: 'بداية من 24 وحدة' },
    image: '/images/press-hands.jpg',
    bullets: [
      { fr: 'Fiche technique fournie', ar: 'بطاقة تقنية مع كل طلب' },
      { fr: 'Étiquettes à votre nom', ar: 'بطاقات باسم مؤسستك' },
      { fr: 'Livraison hebdomadaire', ar: 'توصيل أسبوعي' },
    ],
  },
]

export const stats = [
  { value: '1 400', key: 'stat1' as const },
  { value: '4', key: 'stat2' as const },
  { value: '11', key: 'stat3' as const },
]

export type GalleryCategory = 'press' | 'grove' | 'product'

export type GalleryItem = {
  src: string
  category: GalleryCategory
  caption: Bilingual
  alt: Bilingual
}

export const galleryItems: GalleryItem[] = [
  {
    src: '/images/hero-still-life.jpg',
    category: 'product',
    caption: { fr: 'La bouteille de la récolte 2026', ar: 'قارورة موسم 2026' },
    alt: {
      fr: "Bouteille d'huile d'olive ambrée sur un rebord en pierre, avec un bol bleu et une branche d'olivier",
      ar: 'قارورة زيت زيتون كهرمانية على حافة حجرية مع طاسة زرقاء وغصن زيتون',
    },
  },
  {
    src: '/images/pouring-oil.jpg',
    category: 'product',
    caption: { fr: "L'huile, servie à table", ar: 'الزيت على المائدة' },
    alt: {
      fr: 'Huile versée dans un bol bleu émaillé, fond de faïence tunisienne',
      ar: 'زيت يُسكب في طاسة زرقاء مزججة أمام خلفية من الزليج التونسي',
    },
  },
  {
    src: '/images/harissa.jpg',
    category: 'product',
    caption: { fr: 'Harissa, piments et carvi', ar: 'هريسة وفلفل وكراوية' },
    alt: {
      fr: 'Harissa dans un bol en terre cuite entourée de piments séchés et de carvi',
      ar: 'هريسة في طاسة فخارية حولها فلفل مجفف وكراوية',
    },
  },
  {
    src: '/images/pantry-flatlay.jpg',
    category: 'product',
    caption: { fr: 'La réserve de la maison', ar: 'مؤونة الدار' },
    alt: {
      fr: 'Bocaux d\u2019olives, dattes, miel et citrons confits sur un fond plâtré',
      ar: 'برطمانات زيتون وتمر وعسل وليمون مصبر على خلفية جصية',
    },
  },
  {
    src: '/images/press-hands.jpg',
    category: 'press',
    caption: { fr: 'La cueillette du matin', ar: 'جني الصباح' },
    alt: {
      fr: "Mains tenant un panier d'olives fraîches au-dessus d'une presse en pierre",
      ar: 'يدان تحملان سلة زيتون طازج فوق معصرة حجرية',
    },
  },
  {
    src: '/images/atelier.jpg',
    category: 'press',
    caption: { fr: 'La meule de 1928', ar: 'حجر 1928' },
    alt: {
      fr: 'Intérieur de la presse : meule en pierre, jarres en terre cuite et lumière chaude',
      ar: 'داخل المعصرة: حجر طحن وجرار فخارية وضوء دافئ',
    },
  },
  {
    src: '/images/grove-harvest.jpg',
    category: 'grove',
    caption: { fr: 'Les terrasses, fin octobre', ar: 'المصاطب في نهاية أكتوبر' },
    alt: {
      fr: 'Oliveraie en terrasses avec filets de récolte au sol',
      ar: 'بستان زيتون بمصاطب وشباك جني على الأرض',
    },
  },
  {
    src: '/images/bottle.jpg',
    category: 'product',
    caption: { fr: 'Verre teinté, bouteille numérotée', ar: 'زجاج ملون وقارورة مرقّمة' },
    alt: {
      fr: 'Bouteille de verre vert foncé sur une pierre, une branche d\u2019olivier posée à plat',
      ar: 'قارورة زجاج أخضر غامق على حجر مع غصن زيتون',
    },
  },
]

export const processSteps = [
  {
    title: { fr: 'Vous écrivez', ar: 'تكتب لنا' },
    body: {
      fr: 'Un message ou un appel WhatsApp. Nous confirmons la disponibilité le jour même.',
      ar: 'رسالة أو اتصال واتساب. نؤكد التوفر في نفس اليوم.',
    },
  },
  {
    title: { fr: 'Nous préparons', ar: 'نُعدّ الطلب' },
    body: {
      fr: 'Emballage en carton double cannelure, paille de papier, étiquette numérotée.',
      ar: 'تغليف بكرتون مزدوج وقش ورقي وبطاقة مرقّمة.',
    },
  },
  {
    title: { fr: 'Vous recevez', ar: 'تستلم' },
    body: {
      fr: '24 à 48 h à Tunis, 48 à 72 h ailleurs. Paiement à la livraison accepté.',
      ar: '24 إلى 48 ساعة في تونس، و48 إلى 72 ساعة في بقية الولايات. الدفع عند التسليم ممكن.',
    },
  },
]
