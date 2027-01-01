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
    telephone: '',   // placeholder:true — مثال مؤقت في الصفحة: +966 55 000 1234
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
  if (p.schema.includes('BreadcrumbList')) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site.url + '/' },
        { '@type': 'ListItem', position: 2, name: 'خدماتنا', item: url }
      ]
    });
  }
  if (p.schema.includes('ItemList')) {
    graph.push({
      '@type': 'ItemList',
      name: 'خدمات بنيان',
      itemListElement: [
        'تطبيقات الأندرويد والآيفون',
        'تطوير تطبيقات الويب والأنظمة',
        'تطوير المواقع والمتاجر',
        'الذكاء الاصطناعي والأتمتة',
        'تصميم الواجهات وهوية العلامة',
        'التسويق الإلكتروني والنمو'
      ].map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: site.url + '/services.html' }))
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
