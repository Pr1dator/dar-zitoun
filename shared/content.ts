import type { Locale } from './contact.js'

/**
 * Curated editorial content. The seed script writes it to MongoDB and the
 * API falls back to it when no database is configured, so the demo never
 * shows an empty page. Every brand, person and quote below is fictional.
 */

export type Testimonial = {
  slug: string
  author: string
  role: Record<Locale, string>
  quote: Record<Locale, string>
  rating: number
  order: number
}

export type FaqItem = {
  slug: string
  question: Record<Locale, string>
  answer: Record<Locale, string>
  order: number
}

export const testimonialsSeed: Testimonial[] = [
  {
    slug: 'el-manara',
    author: 'Salma Ben Amor',
    role: { fr: 'Cheffe, restaurant El Manara — La Marsa', ar: 'شيفة، مطعم المنارة — المرسى' },
    quote: {
      fr: "Nous servons l'huile de Dar Zitoun depuis deux ans. Le goût est stable d'une récolte à l'autre, ce qui compte pour une carte qui ne change pas. La livraison arrive le mardi, sans faute.",
      ar: 'نقدّم زيت دار الزيتون منذ سنتين. طعمه ثابت من موسم إلى آخر، وهذا مهم لقائمة لا تتغير. التوصيل يصل الثلاثاء دون تأخير.',
    },
    rating: 5,
    order: 1,
  },
  {
    slug: 'farine-et-fleur',
    author: 'Hela Sassi',
    role: { fr: 'Fondatrice, Farine & Fleur — Tunis', ar: 'مؤسسة، فارين وفلور — تونس' },
    quote: {
      fr: "J'ai commandé 40 coffrets pour nos clients fidèles en décembre. Emballage impeccable, étiquettes en arabe et en français. Trois clients m'ont rappelée pour demander la référence.",
      ar: 'طلبت 40 علبة هدايا لعملائنا الأوفياء في ديسمبر. التغليف ممتاز والبطاقات بالعربية والفرنسية. ثلاثة عملاء اتصلوا بي لطلب نفس المنتج.',
    },
    rating: 5,
    order: 2,
  },
  {
    slug: 'dar-nakhla',
    author: 'Mehdi Trabelsi',
    role: { fr: 'Gérant, Dar Nakhla — Tozeur', ar: 'مدير، دار نخلة — توزر' },
    quote: {
      fr: "Le harissa maison a remplacé notre fournisseur précédent en une semaine. Les clients de la maison d'hôtes en repartent avec un pot, c'est devenu notre souvenir le plus vendu.",
      ar: 'الهريسة المنزلية عوّضت مورّدنا السابق في أسبوع. ضيوف دار الضيافة يعودون بعلبة، أصبحت أكثر تذكار يُباع عندنا.',
    },
    rating: 5,
    order: 3,
  },
  {
    slug: 'comptoir-bleu',
    author: 'Ines Gharbi',
    role: { fr: 'Épicerie fine Le Comptoir Bleu — Hammamet', ar: 'متجر الأغذية الفاخرة الكونتوار الأزرق — الحمامات' },
    quote: {
      fr: "Ce qui a décidé la commande, c'est la fiche technique: origine, variété, acidité, date de récolte. Peu de producteurs tunisiens la fournissent. Les ventes suivent.",
      ar: 'ما حسم الطلب هو البطاقة التقنية: المصدر والصنف والحموضة وتاريخ الجني. قلّة من المنتجين التونسيين يوفّرونها. المبيعات تؤكد الاختيار.',
    },
    rating: 4,
    order: 4,
  },
  {
    slug: 'chez-slim',
    author: 'Yassine Msaddak',
    role: { fr: 'Table d\u2019hôtes Chez Slim — Sidi Bou Saïd', ar: 'مائدة الشيف سليم — سيدي بوسعيد' },
    quote: {
      fr: "Nous avons reçu un échantillon avant de signer, puis une visite de la presse. Rien n'a été caché. C'est rare, et c'est pour cela que nous restons.",
      ar: 'استلمنا عيّنة قبل التعاقد، ثم دعوة لزيارة المعصرة. لم يُخفَ عنّا شيء. هذا نادر، ولهذا نبقى معهم.',
    },
    rating: 5,
    order: 5,
  },
  {
    slug: 'souk-design',
    author: 'Nour El Abed',
    role: { fr: 'Designer packaging indépendante — Sousse', ar: 'مصممة تغليف مستقلة — سوسة' },
    quote: {
      fr: "J'ai travaillé sur leur gamme d'été. Les délais de validation étaient courts et les retours précis, ce qui est très agréable sur un projet de packaging.",
      ar: 'عملت على تشكيلة الصيف. مدة المصادقة كانت قصيرة والملاحظات دقيقة، وهذا مريح جدا في مشروع تغليف.',
    },
    rating: 5,
    order: 6,
  },
]

export const faqSeed: FaqItem[] = [
  {
    slug: 'livraison-tunisie',
    question: {
      fr: 'Livrez-vous partout en Tunisie ?',
      ar: 'هل توصّلون في كل تونس؟',
    },
    answer: {
      fr: "Oui. Tunis, La Marsa et Sousse en 24 à 48 h. Le reste du pays en 48 à 72 h par transporteur. La livraison est offerte à partir de 120 DT d'achat, sinon 8 DT.",
      ar: 'نعم. تونس والمرسى وسوسة في 24 إلى 48 ساعة. باقي الولايات في 48 إلى 72 ساعة عبر شركة نقل. التوصيل مجاني بداية من 120 دينار، وإلا 8 دنانير.',
    },
    order: 1,
  },
  {
    slug: 'huile-nouvelle',
    question: {
      fr: "Quand sort l'huile de la nouvelle récolte ?",
      ar: 'متى يصدر زيت الموسم الجديد؟',
    },
    answer: {
      fr: "La récolte commence fin octobre et l'huile est mise en bouteille à partir de mi-décembre. Les précommandes ouvrent en novembre, par liste d'attente.",
      ar: 'يبدأ الجني في نهاية أكتوبر ويُعبّأ الزيت من منتصف ديسمبر. الطلبات المسبقة تفتح في نوفمبر عبر قائمة انتظار.',
    },
    order: 2,
  },
  {
    slug: 'certification',
    question: {
      fr: 'Vos produits sont-ils certifiés bio ?',
      ar: 'هل منتجاتكم معتمدة عضوية؟',
    },
    answer: {
      fr: "L'huile d'olive est certifiée biologique par un organisme tunisien agréé. La harissa et les conserves sont fabriquées sans additif mais ne portent pas encore le label, faute de volume.",
      ar: 'زيت الزيتون معتمد عضوي من هيئة تونسية مرخّصة. الهريسة والمخللات تُصنع بدون إضافات لكنها لا تحمل العلامة بعد لقلة الكمية.',
    },
    order: 3,
  },
  {
    slug: 'gros',
    question: {
      fr: 'Travaillez-vous avec les restaurants et les boutiques ?',
      ar: 'هل تتعاملون مع المطاعم والمتاجر؟',
    },
    answer: {
      fr: "Oui, à partir de 24 bouteilles ou cartons par commande. Nous fournissons les fiches techniques, un échantillon gratuit et des étiquettes au nom de l'établissement si besoin.",
      ar: 'نعم، بداية من 24 قارورة أو علبة في الطلب. نوفّر البطاقات التقنية وعيّنة مجانية وبطاقات باسم المؤسسة عند الحاجة.',
    },
    order: 4,
  },
  {
    slug: 'conservation',
    question: {
      fr: "Comment conserver l'huile après ouverture ?",
      ar: 'كيف يُحفظ الزيت بعد الفتح؟',
    },
    answer: {
      fr: "À l'abri de la lumière et de la chaleur, bouchon fermé, loin du four. Une bouteille ouverte se consomme en trois à quatre mois. Ne la mettez pas au réfrigérateur.",
      ar: 'بعيدا عن الضوء والحرارة، مع إغلاق السدادة، وبعيدا عن الفرن. القارورة المفتوحة تُستهلك في ثلاثة إلى أربعة أشهر. لا تضعها في الثلاجة.',
    },
    order: 5,
  },
  {
    slug: 'retour',
    question: {
      fr: 'Que se passe-t-il si une bouteille arrive cassée ?',
      ar: 'ماذا يحدث إذا وصلت قارورة مكسورة؟',
    },
    answer: {
      fr: "Envoyez une photo sous 48 h par WhatsApp. Nous remplaçons le produit à la commande suivante, sans frais et sans renvoyer le colis abîmé.",
      ar: 'أرسل صورة في 48 ساعة عبر واتساب. نعوّض المنتج في الطلب القادم بدون مصاريف وبدون إرجاع الطرد التالف.',
    },
    order: 6,
  },
]
