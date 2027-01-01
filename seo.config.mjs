// seo.config.mjs — المصدر الوحيد لكل بيانات الـ SEO في موقع بنيان.
// أي صفحة جديدة تتضاف هنا، وبعدها تشغّل:  node build-seo.mjs
// ملاحظة: القيم اللي عليها placeholder: true لازم تتغير قبل النشر (هاتف، عنوان، دومين، إيميل).

export const site = {
  // TODO: غيّر الدومين الحقيقي قبل النشر — بيستخدم في canonical و og:url والـ sitemap
  url: 'https://bunyan.sa',
  name: 'بنيان',
  nameEn: 'Bunyan',
  tagline: 'BUILD · DEVELOP · GROW',
  locale: 'ar_SA',
  lang: 'ar',
  dir: 'rtl',
  logo: '/assets/brand/mark.png',
  ogImage: '/assets/img/og-cover.jpg',
  themeColor: '#0B3122',
  // قيم مؤقتة — تتحول من العميل قبل النشر
  contact: {
    telephone: '+201552681044',   // رقم التواصل (واتساب) الذي أرسله العميل
    email: '',       // placeholder:true — مثال مؤقت في الصفحة: hello@bunyan.sa
    address: '',     // placeholder:true — مثال مؤقت في الصفحة: الرياض
    city: '',        // placeholder:true
    country: 'SA'
  },
  social: {
    // TODO: روابط التواصل الحقيقية
    sameAs: []
  }
};

export const pages = {
  'index.html': {
    title: 'شركة برمجة وتطوير تطبيقات وأنظمة في السعودية | بنيان',
    description: 'بنيان شركة برمجة سعودية تبني تطبيقات الجوال وأنظمة الويب والمتاجر الإلكترونية، من التحليل والتصميم إلى الإطلاق والدعم بعد التسليم. اطلب عرض سعر مكتوب بالريال السعودي.',
    path: '/',
    type: 'website',
    priority: '1.0',
    changefreq: 'weekly',
    schema: ['Organization', 'LocalBusiness', 'WebSite']
  },
  'services.html': {
    title: 'خدماتنا — تطوير تطبيقات وأنظمة ومواقع ومتاجر | بنيان',
    description: 'ست خدمات من بنيان: تطبيقات الأندرويد والآيفون، أنظمة الويب، المواقع والمتاجر، الذكاء الاصطناعي والأتمتة، تصميم الواجهات والهوية، والتسويق والنمو — بنطاق عمل مكتوب وسعر بالريال السعودي.',
    path: '/services.html',
    type: 'website',
    priority: '0.9',
    changefreq: 'monthly',
    crumb: 'خدماتنا',
    items: {
      name: 'خدمات بنيان',
      list: ['تطبيقات الأندرويد والآيفون', 'تطوير تطبيقات الويب والأنظمة', 'تطوير المواقع والمتاجر', 'الذكاء الاصطناعي والأتمتة', 'تصميم الواجهات وهوية العلامة', 'التسويق الإلكتروني والنمو']
    },
    schema: ['Organization', 'LocalBusiness', 'BreadcrumbList', 'ItemList']
  },
  'about.html': {
    title: 'من نحن — شركة برمجة سعودية تبني منتجات رقمية | بنيان',
    description: 'بنيان شركة برمجية سعودية تبني تطبيقات الجوال وأنظمة الويب والمتاجر. منهجية عمل مكتوبة، ملكية كاملة للكود، وتسليم على مراحل موثقة من التحليل إلى ما بعد الإطلاق.',
    path: '/about.html',
    type: 'website',
    priority: '0.7',
    changefreq: 'monthly',
    crumb: 'من نحن',
    schema: ['Organization', 'LocalBusiness', 'BreadcrumbList']
  },
  'blog.html': {
    title: 'المدونة — مقالات عن بناء التطبيقات والأنظمة والمتاجر | بنيان',
    description: 'مقالات عملية من بنيان عن تكلفة بناء التطبيقات، واختيار التقنية بين Flutter وReact Native، ومتى تحتاج نظامًا مخصصًا، وتهيئة المتاجر لمحركات البحث.',
    path: '/blog.html',
    type: 'website',
    priority: '0.7',
    changefreq: 'weekly',
    crumb: 'المدونة',
    schema: ['Organization', 'LocalBusiness', 'BreadcrumbList']
  },
  'blog-taklifat-tatbiq.html': {
    title: 'كم تكلفة بناء تطبيق جوال؟ العوامل التي تحدد السعر | بنيان',
    description: 'العوامل التي تحدد تكلفة بناء تطبيق جوال: الشاشات والتكاملات ولوحة الإدارة والمنصات والنشر والدعم، وكيف تقرأ عرض السعر قبل أن توقّع.',
    path: '/blog-taklifat-tatbiq.html',
    type: 'article',
    priority: '0.6',
    changefreq: 'yearly',
    crumb: 'كم تكلفة بناء تطبيق جوال؟',
    schema: ['Organization', 'BreadcrumbList', 'Article']
  },
  'blog-flutter-vs-react-native.html': {
    title: 'Flutter أم React Native: كيف تختار لتطبيقك؟ | بنيان',
    description: 'مقارنة عملية بين Flutter وReact Native: الواجهة والتحكم، القرب من النظام، خبرة الفريق، ومتى تختار كل تقنية لمشروعك.',
    path: '/blog-flutter-vs-react-native.html',
    type: 'article',
    priority: '0.6',
    changefreq: 'yearly',
    crumb: 'Flutter أم React Native',
    schema: ['Organization', 'BreadcrumbList', 'Article']
  },
  'blog-mata-tahtaj-nizam.html': {
    title: 'متى تحتاج نظامًا مخصصًا بدل الملفات؟ | بنيان',
    description: 'علامات تدل على أن شركتك تجاوزت مرحلة الملفات وجداول البيانات، وما يقدمه النظام المخصص فعلًا، وكيف تبدأ بأصغر جزء مفيد.',
    path: '/blog-mata-tahtaj-nizam.html',
    type: 'article',
    priority: '0.6',
    changefreq: 'yearly',
    crumb: 'متى تحتاج نظامًا مخصصًا؟',
    schema: ['Organization', 'BreadcrumbList', 'Article']
  },
  'blog-tahyiia-motor-bahth.html': {
    title: 'كيف تجهّز متجرك الإلكتروني لمحركات البحث؟ | بنيان',
    description: 'خطوات عملية لتهيئة المتجر الإلكتروني لمحركات البحث: صفحات المنتجات، سرعة الجوال، بنية التصنيفات، البيانات المنظمة، والقياس.',
    path: '/blog-tahyiia-motor-bahth.html',
    type: 'article',
    priority: '0.6',
    changefreq: 'yearly',
    crumb: 'تهيئة المتجر لمحركات البحث',
    schema: ['Organization', 'BreadcrumbList', 'Article']
  },
  'contact.html': {
    title: 'تواصل معنا — اطلب عرض سعر لمشروعك | بنيان',
    description: 'أخبرنا عن مشروعك: تطبيق جوال أو نظام أو متجر إلكتروني. اكتب الفكرة في سطرين ونرد بتصور مبدئي عن الخدمة المناسبة ونطاق العمل والخطوة التالية.',
    path: '/contact.html',
    type: 'website',
    priority: '0.8',
    changefreq: 'monthly',
    crumb: 'تواصل معنا',
    schema: ['Organization', 'LocalBusiness', 'BreadcrumbList']
  },
  'faq.html': {
    title: 'الأسئلة الشائعة — التكلفة والمدة والملكية | بنيان',
    description: 'أجوبة مباشرة عن أكثر ما يسأل عنه العملاء: مدة التنفيذ، طريقة تحديد السعر، ملكية الكود، الدعم بعد الإطلاق، الدفع على مراحل، وتعديل نطاق العمل.',
    path: '/faq.html',
    type: 'website',
    priority: '0.7',
    changefreq: 'monthly',
    crumb: 'الأسئلة الشائعة',
    schema: ['Organization', 'LocalBusiness', 'BreadcrumbList']
  },
  'works.html': {
    title: 'أعمالنا — نماذج مشاريع تطبيقات وأنظمة ومتاجر | بنيان',
    description: 'نماذج من أنواع المشاريع التي تنفذها بنيان: تطبيقات الجوال، أنظمة ولوحات التحكم، المتاجر الإلكترونية، الأتمتة، التصميم، والظهور في محركات البحث. اطلب مشروعك بنطاق عمل مكتوب.',
    path: '/works.html',
    type: 'website',
    priority: '0.8',
    changefreq: 'monthly',
    crumb: 'أعمالنا',
    items: {
      name: 'نماذج أعمال بنيان',
      list: ['تطبيق جوال متعدد الخدمات', 'لوحة تحكم لإدارة العمليات', 'متجر إلكتروني متكامل', 'أتمتة سير عمل داخلي', 'نظام تصميم وهوية بصرية', 'ظهور في محركات البحث']
    },
    schema: ['Organization', 'LocalBusiness', 'BreadcrumbList', 'ItemList']
  }
};

// بيانات منظمة — من غير أي أرقام أو تقييمات أو بيانات مخترعة
export function jsonLd(pageKey) {
  const p = pages[pageKey];
  const url = site.url + p.path;
  const org = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': site.url + '/#organization',
    name: site.name,
    alternateName: site.nameEn,
    url: site.url + '/',
    logo: site.url + site.logo,
    image: site.url + site.ogImage,
    description: pages['index.html'].description,
    areaServed: { '@type': 'Country', name: 'Saudi Arabia', '@id': 'https://www.wikidata.org/wiki/Q851' },
    knowsLanguage: ['ar', 'en'],
    slogan: site.tagline
  };
  if (site.contact.telephone) org.telephone = site.contact.telephone;
  if (site.contact.email) org.email = site.contact.email;
  if (site.contact.address) {
    org.address = { '@type': 'PostalAddress', streetAddress: site.contact.address, addressLocality: site.contact.city, addressCountry: site.contact.country };
  }
  if (site.social.sameAs.length) org.sameAs = site.social.sameAs;

  const graph = [org];
  if (p.schema.includes('WebSite')) {
    graph.push({
      '@type': 'WebSite',
      '@id': site.url + '/#website',
      url: site.url + '/',
      name: site.name,
      inLanguage: 'ar',
      publisher: { '@id': site.url + '/#organization' }
    });
  }
  if (p.schema.includes('BreadcrumbList') && p.crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site.url + '/' },
        { '@type': 'ListItem', position: 2, name: p.crumb, item: url }
      ]
    });
  }
  if (p.schema.includes('ItemList') && p.items) {
    graph.push({
      '@type': 'ItemList',
      name: p.items.name,
      itemListElement: p.items.list.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: url }))
    });
  }
  if (p.schema.includes('Article')) {
    graph.push({
      '@type': 'Article',
      headline: p.title,
      description: p.description,
      inLanguage: 'ar',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@id': site.url + '/#organization' },
      publisher: { '@id': site.url + '/#organization' }
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
