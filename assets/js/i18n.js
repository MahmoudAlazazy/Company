/* بنيان — تبديل اللغة عربي/إنجليزي.
   الافتراضي إنجليزي. الترجمة تُطبَّق على كل نص عربي في الصفحة،
   واللغة المختارة تُحفظ في المتصفح وتبقى مع كل الصفحات. */
(function () {
  'use strict';
  var KEY = 'bunyan-lang';
  var DICT = {
"تخطَّ إلى المحتوى": "Skip to content",
"بُنْيَان": "Bunyan",
"الرئيسية": "Home",
"خدماتنا": "Services",
"أعمالنا": "Work",
"من نحن": "About",
"المدونة": "Blog",
"الأسئلة الشائعة": "FAQ",
"تواصل معنا": "Contact",
"اطلب استشارة": "Request a consultation",
"خطأ 404": "Error 404",
"هذه الصفحة غير موجودة": "This page could not be found",
"الرابط الذي فتحته قد يكون قديمًا أو مكتوبًا بشكل غير صحيح. يمكنك الرجوع إلى الصفحة الرئيسية، أو الاطلاع على خدماتنا وأعمالنا، أو التواصل معنا مباشرة ونحن نساعدك في الوصول إلى ما تبحث عنه.": "The link you opened may be old or mistyped. You can go back to the home page, browse our services and work, or contact us directly and we will help you find what you are looking for.",
"العودة إلى الرئيسية": "Back to home",
"أو اتصل بنا على": "Or call us on",
"شركة برمجة وتطوير تطبيقات وأنظمة في مدينة الشروق، القاهرة، مصر. نبني منتجات رقمية تعمل بثبات وتنمو مع أعمالك.": "A software company building mobile apps and systems in El Shorouk, Cairo, Egypt. We build digital products that run reliably and grow with your business.",
"تطبيقات الجوال": "Mobile apps",
"أنظمة الويب": "Web systems",
"المواقع والمتاجر": "Websites and stores",
"الذكاء الاصطناعي": "Artificial intelligence",
"تصميم الواجهات": "UI design",
"الشركة": "Company",
"مدينة الشروق، القاهرة، مصر": "El Shorouk, Cairo, Egypt",
"© 2024 بنيان للحلول التقنية. جميع الحقوق محفوظة.": "© 2024 Bunyan Technology Solutions. All rights reserved.",
"سياسة الخصوصية · الشروط والأحكام": "Privacy policy · Terms and conditions",
"التنقل الرئيسي": "Main navigation",
"فتح القائمة": "Open menu",
"شركة مصرية تبني منتجات رقمية تعمل وتنمو": "An Egyptian company building digital products that run and grow",
"نبني تطبيقات الجوال وأنظمة الويب والمتاجر الإلكترونية للشركات وأصحاب المشاريع في مصر، بمنهجية مكتوبة ونطاق عمل واضح وملكية كاملة للكود.": "We build mobile apps, web systems and online stores for companies and founders in Egypt, with a written process, a clear scope and full ownership of the code.",
"فريق يبني البرمجيات كما تُبنى البيوت: أساس أولًا": "A team that builds software the way houses are built: foundations first",
"بُنيان شركة برمجية مصرية متخصصة في بناء تطبيقات الجوال وأنظمة الويب والمتاجر الإلكترونية. نعمل مع العميل من مرحلة الفكرة: نحلّل، نكتب نطاق العمل، نصمّم، نطوّر، نختبر، ثم نطلق ونتابع بعد الإطلاق.": "Bunyan is an Egyptian software company specialising in mobile apps, web systems and online stores. We work with the client from the idea stage: we analyse, write the scope, design, develop, test, then launch and follow up after launch.",
"لا نبيع قوالب جاهزة ولا نسلّم كودًا يعمل اليوم فقط. نبني أساسًا واضحًا يمكن تطويره لاحقًا، ونشرح كل قرار تقني قبل تنفيذه، ونوثّق ما نسلّمه حتى يستطيع أي مطور البناء عليه.": "We do not sell templates and we do not hand over code that only works today. We build a clear foundation that can be extended later, explain every technical decision before making it, and document what we deliver so any developer can build on it.",
"نعمل بالعربية والإنجليزية مع عملاء داخل مصر وخارجها، والتسليم عندنا مكتوب: نطاق، وجدول، وعرض سعر واضح قبل البدء.": "We work in Arabic and English with clients inside and outside Egypt, and our delivery is written: scope, schedule and a clear quote before we start.",
"مبادئنا": "Our principles",
"أربعة مبادئ تحكم كل مشروع": "Four principles that govern every project",
"الوضوح قبل الكود": "Clarity before code",
"لا نبدأ التنفيذ قبل أن يكون نطاق العمل مكتوبًا ومتفقًا عليه: الشاشات، الوظائف، والتكاملات.": "We do not start building before the scope is written and agreed: screens, functions and integrations.",
"الملكية لك": "You own it",
"تستلم الكود المصدري كاملًا مع التوثيق والملكية، دون ارتباط بأي مزوّد أو قيود تقنية.": "You receive the full source code with documentation and ownership, with no vendor lock-in or technical restrictions.",
"تسليم مكتوب": "Written delivery",
"لكل مرحلة مخرج مكتوب توافق عليه قبل الانتقال إلى المرحلة التالية، وجدول تسليم واضح من البداية.": "Every stage has a written output you approve before we move to the next one, with a clear delivery schedule from day one.",
"القياس بعد الإطلاق": "Measurement after launch",
"لا نكتفي بالتسليم: نتابع التشغيل والأخطاء ونقيس النتائج، ونحسّن على أساس بيانات لا آراء.": "We do not stop at delivery: we monitor operation and errors, measure results and improve based on data, not opinions.",
"طريقة العمل": "Our process",
"كيف نعمل معك": "How we work with you",
"أربع مراحل واضحة، لكل مرحلة مخرج مكتوب توافق عليه قبل الانتقال إلى المرحلة التالية.": "Four clear stages, each with a written output you approve before moving to the next.",
"التحليل والنطاق": "Analysis and scope",
"نجلس معك ونفهم المستخدمين والأهداف، ونحوّل الفكرة إلى نطاق عمل مكتوب: الشاشات، الوظائف، والتكاملات المطلوبة.": "We sit with you to understand users and goals, and turn the idea into a written scope: screens, functions and required integrations.",
"التصميم والتجربة": "Design and experience",
"نرسم رحلة المستخدم ونصمم الواجهات، ونراجعها معك على نماذج قابلة للتجربة قبل كتابة أي كود.": "We map the user journey and design the interfaces, then review them with you on clickable prototypes before any code is written.",
"التطوير والاختبار": "Development and testing",
"نبني على مراحل قصيرة، وترى النسخة الأولى تعمل فعليًا. الاختبار جزء من العمل لا خطوة في آخره.": "We build in short stages and you see the first version actually running. Testing is part of the work, not a step at the end.",
"الإطلاق والمتابعة": "Launch and follow-up",
"ننشر على الخادم أو المتاجر، ونسلّم الكود والملكية والتوثيق، ونبقى معك فترة بعد الإطلاق.": "We deploy to the server or the stores, hand over the code, ownership and documentation, and stay with you for a period after launch.",
"لا نعرض أسماء عملائنا ولا أرقام مشاريعنا على الموقع. ستجد في صفحة «أعمالنا» نماذج لأنواع المشاريع التي نعمل عليها، ونشارك تفاصيل الأعمال السابقة عند الطلب وبعد موافقة العميل.": "We do not display client names or project numbers on the site. On the Work page you will find examples of the kinds of projects we build; we share details of previous work on request and with the client's approval.",
"تحب نبدأ بجلسة قصيرة عن مشروعك؟": "Shall we start with a short call about your project?",
"اشرح لنا فكرتك في سطرين، ونحدد معك نطاق العمل والمدة والتكلفة كتابيًا قبل البدء.": "Explain your idea in two lines and we will set the scope, timeline and cost in writing before we start.",
"اطلب عرض سعر": "Request a quote",
"راسلنا على واتساب": "Message us on WhatsApp",
"فريق بنيان أثناء العمل على مشروع برمجي": "The Bunyan team working on a software project",
"Flutter أم React Native: كيف تختار لتطبيقك؟": "Flutter or React Native: how to choose for your app",
"التقنيتان تبنيان تطبيقًا واحدًا لمنصتين، لكن لكل منهما مكان تنجح فيه. هذه المقارنة العملية تساعدك على القرار.": "Both technologies build one app for two platforms, but each has a place where it does better. This practical comparison helps you decide.",
"تقنية": "Technology",
"السؤال ليس أي تقنية «أفضل»، بل أي تقنية أنسب لمشروعك وفريقك. كلاهما يبني تطبيقًا لمنصتي iOS وAndroid من كود واحد، والفرق الحقيقي يظهر في التفاصيل التي تهمك بعد الإطلاق.": "The question is not which technology is better, but which fits your project and your team. Both build an app for iOS and Android from a single codebase, and the real difference shows in the details that matter after launch.",
"Flutter: واجهة موحّدة وتحكم دقيق": "Flutter: one interface, precise control",
"Flutter يرسم الواجهة بنفسه، فتحصل على شكل متطابق على المنصتين وتحكم دقيق في الحركة والتفاصيل. هذا مفيد عندما يكون التصميم مخصصًا ومهمًا، أو عندما تحتاج رسومًا بيانية وحركات معقدة.": "Flutter draws the interface itself, so you get an identical look on both platforms and precise control over motion and detail. That helps when the design is custom and important, or when you need complex charts and animations.",
"React Native: قرب من النظام ومن الويب": "React Native: closer to the system and to the web",
"React Native يعتمد على مكوّنات النظام الأصلية أكثر، ويستفيد من خبرة فريق يعمل أصلًا بـ React على الويب. مفيد إذا كان لديك فريق ويب قائم وتريد مشاركة المعرفة، أو تحتاج مكوّنات نظام عميقة.": "React Native relies more on native platform components and benefits from a team that already works with React on the web. It helps when you have an existing web team and want to share knowledge, or you need deep system components.",
"أسئلة تحسم القرار": "Questions that settle the decision",
"هل التصميم مخصص بالكامل أم يعتمد على مكوّنات النظام؟": "Is the design fully custom or built on system components?",
"هل الفريق يعرف Dart أم JavaScript؟": "Does the team know Dart or JavaScript?",
"هل تحتاج ميزات جهاز عميقة مثل الكاميرا والبلوتوث والمستشعرات؟": "Do you need deep device features such as camera, Bluetooth and sensors?",
"هل ستحتاج نسخة ويب من نفس المنتج؟": "Will you need a web version of the same product?",
"هل توجد مكتبات جاهزة للتكاملات التي تحتاجها؟": "Are there ready-made libraries for the integrations you need?",
"ما لا يجب أن تحسم به": "What should not decide it",
"لا تختر التقنية لأنها رائجة أو لأن مقالًا قال إنها أسرع. الفرق في الأداء بين التقنيتين في التطبيقات العادية أقل بكثير من الفرق الذي تصنعه جودة التنفيذ: إدارة الحالة والتعامل مع الشبكة وتنظيم الكود.": "Do not choose a technology because it is trending or because an article said it is faster. The performance gap between the two in ordinary apps is far smaller than the difference made by the quality of the build: state management, network handling and code organisation.",
"الخلاصة": "Conclusion",
"إذا كان التصميم مخصصًا والفريق جديدًا، Flutter غالبًا اختيار مريح. وإذا كان لديك فريق React وتحتاج مكوّنات نظام عميقة، React Native منطقي. والأهم: أي تقنية تختارها، اشترط أن يكون الكود موثّقًا ومملوكًا لك بالكامل حتى لا تكون رهينة لمزوّد واحد.": "If the design is custom and the team is new, Flutter is usually the comfortable choice. If you have a React team and need deep system components, React Native makes sense. Most importantly: whichever you choose, require documented code that you fully own, so you are never hostage to a single vendor.",
"→ رجوع إلى المدونة": "← Back to the blog",
"عندك سؤال تقني في مشروعك؟": "Have a technical question about your project?",
"اكتب لنا سؤالك في سطرين، ونرد عليه بجواب مباشر من غير لف.": "Write your question in two lines and we will answer it directly, with no runaround.",
"متى تحتاج نظامًا مخصصًا بدل ملفات وجداول البيانات؟": "When do you need a custom system instead of files and spreadsheets?",
"كثير من الشركات تدير عملياتها على ملفات متفرقة أطول مما ينبغي. هذه العلامات تخبرك أن الوقت حان لنظام حقيقي.": "Many companies run their operations on scattered files for longer than they should. These signs tell you it is time for a real system.",
"أنظمة": "Systems",
"ملف واحد وجدول بيانات يكفيان في البداية، لكنهما يصبحان خطرًا عندما تصبح العملية معتمدة على شخص واحد يعرف أين الملف الصحيح. هذه العلامات تساعدك على معرفة أنك تجاوزت مرحلة الملفات.": "One file and a spreadsheet are enough at the start, but they become a risk when the process depends on one person who knows where the right file is. These signs help you see that you have outgrown files.",
"علامات تحتاج معها نظامًا": "Signs that you need a system",
"أكثر من شخص يعدّل نفس الملف، وتظهر نسخ متعددة لا تعرف أيها الصحيح.": "More than one person edits the same file, and multiple versions appear and you cannot tell which is right.",
"تعرف أن العملية تسير بشكل صحيح فقط إذا سألت موظفًا معينًا.": "You only know the process is going well if you ask a particular employee.",
"تحتاج تقريرًا بسيطًا ويأخذ ساعات من التجميع اليدوي.": "A simple report takes hours of manual compiling.",
"الأخطاء تتكرر في نفس الخطوة لأنها تعتمد على إدخال يدوي.": "The same step keeps producing errors because it depends on manual entry.",
"لا يوجد سجل يوضح من عدّل ماذا ومتى.": "There is no log showing who changed what, and when.",
"ما الذي يقدمه النظام فعلًا": "What a system actually gives you",
"النظام المخصص لا يضيف شاشات فحسب، بل يفرض ترتيبًا: صلاحيات واضحة وسجل تغييرات وتحقق من البيانات عند الإدخال وتقارير تُبنى من المصدر نفسه. النتيجة أن العملية تصبح قابلة للتسليم لشخص آخر دون شرح شفهي.": "A custom system does not just add screens; it enforces order: clear permissions, a change log, validation at entry, and reports built from the same source. The result is a process that can be handed to someone else without a verbal explanation.",
"ابدأ بالعملية لا بالشاشات": "Start with the process, not the screens",
"أكثر ما يفشل في مشاريع الأنظمة هو البدء بالواجهة. ابدأ برسم العملية كما تحدث اليوم، ثم حدد الخطوات التي تريد أتمتتها، ثم صمّم الشاشات. النظام الجيد يقلل خطوات، لا ينقلها إلى شاشة.": "What fails most in system projects is starting with the interface. Start by drawing the process as it happens today, then decide which steps to automate, then design the screens. A good system reduces steps; it does not move them to a screen.",
"هل تحتاج نظامًا كاملًا من أول يوم؟": "Do you need the whole system on day one?",
"لا. يمكن البدء بأصغر جزء يعطي قيمة: إدارة الطلبات مثلًا، أو المخزون، أو الفواتير. ثم يُضاف الباقي على مراحل. هذا يقلل المخاطرة ويمنحك نتيجة قابلة للاستخدام مبكرًا بدل انتظار نظام ضخم لشهور.": "No. You can start with the smallest part that delivers value: order management, for example, or inventory, or invoices. The rest is added in stages. That lowers risk and gives you something usable early instead of waiting months for a huge system.",
"قبل أن تبدأ": "Before you start",
"اكتب العملية الحالية خطوة بخطوة.": "Write the current process down, step by step.",
"حدد الأرقام التي تحتاجها في التقارير.": "Define the numbers you need in reports.",
"اعرف من سيستخدم النظام وما صلاحياته.": "Know who will use the system and what permissions they need.",
"اتفق على مرحلة أولى قابلة للتشغيل.": "Agree on a first stage that can go live.",
"كيف تجهّز متجرك الإلكتروني لمحركات البحث؟": "How to prepare your online store for search engines",
"الظهور في البحث لا يبدأ بحملة إعلانية، بل بأسس تقنية في المتجر. هذه القائمة العملية مرتبة حسب الأثر.": "Showing up in search does not start with an ad campaign; it starts with technical foundations in the store. This practical checklist is ordered by impact.",
"تسويق": "Marketing",
"قبل أن تفكر في الإعلانات، تأكد أن المتجر نفسه جاهز ليُفهم ويُفهرس. أغلب مشاكل الظهور ليست في المحتوى، بل في أسس تقنية بسيطة تُهمَل عند الإطلاق.": "Before you think about ads, make sure the store itself is ready to be understood and indexed. Most visibility problems are not about content but about simple technical foundations that get skipped at launch.",
"١. صفحة منتج واحدة لكل منتج": "1. One product page per product",
"كل منتج يحتاج رابطًا ثابتًا خاصًا به، وعنوانًا ووصفًا فريدين. نسخ وصف المصنّع على كل المنتجات لا يميز صفحتك عن عشرات الصفحات المتشابهة.": "Every product needs its own stable URL, with a unique title and description. Copying the manufacturer's description across all products does not distinguish your page from dozens of similar ones.",
"٢. سرعة التحميل على الجوال": "2. Load speed on mobile",
"أغلب الزيارات من الجوال. اضغط الصور، واستخدم صيغًا حديثة مثل WebP، وأجّل تحميل ما ليس ظاهرًا في الشاشة الأولى. كل ثانية تأخير تعني زائرًا يغادر قبل أن يرى المنتج.": "Most visits come from mobile. Compress images, use modern formats such as WebP, and defer loading anything that is not in the first screen. Every second of delay is a visitor leaving before seeing the product.",
"٣. بنية واضحة للتصنيفات": "3. A clear category structure",
"التصنيفات هي خريطة المتجر لمحركات البحث وللزائر. اجعلها قليلة وواضحة، وضع في كل تصنيف وصفًا قصيرًا يشرح ما يحتويه بدل صفحة فارغة من الكروت فقط.": "Categories are the store's map for search engines and for visitors. Keep them few and clear, and give each category a short description of what it contains instead of a page of cards only.",
"٤. بيانات منظمة للمنتجات": "4. Structured data for products",
"البيانات المنظمة تخبر محركات البحث بالسعر والتوفر والتقييمات. وجودها قد يظهر تفاصيل منتجك في نتيجة البحث نفسها، وهذا يرفع نسبة النقر دون أي تغيير في الترتيب.": "Structured data tells search engines the price, availability and ratings. With it, your product details can appear in the search result itself, which raises click-through without any change in ranking.",
"٥. روابط داخلية منطقية": "5. Sensible internal links",
"اربط كل منتج بتصنيفه وبمنتجات مكملة. الروابط الداخلية توزّع قوة الصفحات وتقلل عدد النقرات التي يحتاجها الزائر للوصول إلى ما يريد.": "Link every product to its category and to complementary products. Internal links spread page strength and reduce the clicks a visitor needs to reach what they want.",
"٦. قياس ما يحدث فعلًا": "6. Measure what actually happens",
"بدون قياس ستعمل على الحدس. اربط المتجر بأداة تحليل، وتابع أي الصفحات تجلب زيارات، ومن أين، وما نسبة من يكمل الشراء. التحسين الجيد يبدأ من رقم واحد واضح، لا من قائمة أمنيات.": "Without measurement you work on guesswork. Connect an analytics tool, and track which pages bring visits, from where, and what share complete a purchase. Good optimisation starts from one clear number, not a wish list.",
"الترتيب في محركات البحث يعتمد على المنافسة وجودة الصفحة، ولا يمكن ضمان مركز محدد. ما يمكن ضمانه هو تهيئة تقنية صحيحة وقياس مستمر.": "Ranking in search engines depends on competition and page quality, and no specific position can be guaranteed. What can be guaranteed is correct technical setup and continuous measurement.",
"كم تكلفة بناء تطبيق جوال؟ العوامل التي تحدد السعر فعلًا": "How much does a mobile app cost? The factors that really set the price",
"السعر لا يتحدد بعدد الشاشات وحده. هذه العوامل الستة هي التي ترفع تكلفة التطبيق أو تخفضها، وكيف تقرأ عرض السعر قبل أن توقّع.": "The price is not set by the number of screens alone. These six factors raise or lower an app's cost, and how to read a quote before you sign.",
"تطبيقات": "Apps",
"أكثر سؤال يتكرر قبل بدء أي تطبيق هو «كم التكلفة؟»، والإجابة الصادقة أن الرقم لا معنى له قبل معرفة النطاق. لكن هناك عوامل محددة تصنع الفرق، وفهمها يجعلك تقرأ عرض السعر بعين واعية بدل أن تقارن أرقامًا مجردة.": "The most repeated question before any app is how much it costs, and the honest answer is that the number means nothing before the scope is known. But specific factors make the difference, and understanding them lets you read a quote with open eyes instead of comparing bare numbers.",
"١. عدد الشاشات ليس المقياس الحقيقي": "1. Screen count is not the real measure",
"شاشتان متشابهتان قد تختلفان في التكلفة أضعافًا: شاشة عرض بسيطة تُبنى في ساعات، وشاشة فيها تحقق من بيانات ورفع ملفات ومعالجة أخطاء وحالات فراغ تحتاج أضعاف الوقت. المعيار الحقيقي هو عدد الحالات التي يجب أن تعمل بشكل صحيح، لا عدد الشاشات.": "Two similar screens can differ in cost several times over: a simple display screen takes hours, while a screen with validation, file uploads, error handling and empty states takes many times longer. The real measure is how many states must work correctly, not how many screens.",
"٢. التكاملات مع أنظمة أخرى": "2. Integrations with other systems",
"ربط التطبيق ببوابة دفع أو نظام محاسبي أو خدمة رسائل أو نظام داخلي قائم هو غالبًا أكبر بند خفي في أي عرض سعر. كل تكامل يحتاج توثيقًا واختبارًا ومعالجة لحالات الفشل: ماذا يحدث لو انقطعت الشبكة أثناء الدفع؟": "Connecting the app to a payment gateway, an accounting system, a messaging service or an existing internal system is usually the biggest hidden line in any quote. Every integration needs documentation, testing and handling of failure cases: what happens if the network drops during payment?",
"٣. لوحة الإدارة": "3. The admin panel",
"معظم التطبيقات تحتاج واجهة إدارة تُدار منها البيانات: مستخدمون وطلبات ومحتوى وتقارير. لوحة الإدارة غالبًا ما تساوي حجمًا مماثلًا للتطبيق نفسه، وتُغفل في العروض المتفائلة.": "Most apps need an admin interface to manage data: users, orders, content and reports. The admin panel is often as much work as the app itself, and it is left out of optimistic quotes.",
"٤. منصة واحدة أم منصتان": "4. One platform or two",
"بناء تطبيق لمنصتين بتقنية مشتركة أرخص من بناء تطبيقين منفصلين، لكنه ليس نصف التكلفة: يبقى اختبار الأجهزة وإعداد النشر على المتاجر ومتابعة اختلافات النظام بين المنصتين.": "Building for two platforms with a shared technology is cheaper than building two separate apps, but it is not half the cost: device testing, store setup and following the differences between the two platforms remain.",
"٥. النشر والمتاجر": "5. Publishing and the stores",
"إعداد المتاجر ليس خطوة شكلية: أيقونات وصور وأوصاف وسياسة خصوصية ومراجعة، وربما رفض يعيدك للتعديل. من يضع هذه الخطوة في آخر يوم يفاجأ بتأخير.": "Store setup is not a formality: icons, screenshots, descriptions, a privacy policy and review, and possibly a rejection that sends you back to make changes. Whoever leaves this step to the last day is surprised by a delay.",
"٦. الدعم بعد الإطلاق": "6. Support after launch",
"التطبيق لا ينتهي عند النشر: تحديثات النظام وإصلاح أخطاء وتحسينات مبنية على استخدام حقيقي. اسأل دائمًا: ماذا يحدث بعد الشهر الأول؟": "The app does not end at publishing: system updates, bug fixes and improvements based on real use. Always ask: what happens after the first month?",
"كيف تقرأ عرض السعر": "How to read a quote",
"هل النطاق مكتوب بالتفصيل أم عناوين عامة؟": "Is the scope written in detail, or just general headings?",
"هل التكاملات ولوحة الإدارة داخل السعر؟": "Are integrations and the admin panel included in the price?",
"هل الدفع على مراحل مرتبطة بتسليم؟": "Is payment in stages tied to delivery?",
"هل الملكية والتوثيق مشمولان؟": "Are ownership and documentation included?",
"هل هناك بند واضح للتعديلات وما بعد الإطلاق؟": "Is there a clear line for revisions and post-launch work?",
"عرض السعر الجيد لا يعطيك رقمًا فقط، بل يعطيك ما ستستلمه مقابل هذا الرقم. وإذا كان الرقم منخفضًا بلا تفاصيل، فالتكلفة الحقيقية ستظهر لاحقًا في صورة تأخير أو بنود إضافية.": "A good quote does not just give you a number; it tells you what you will receive for that number. And if the number is low with no detail, the real cost will show up later as delay or extra line items.",
"الأسعار عندنا تُحدَّد حسب نطاق المشروع ومتطلباته، وتُسلَّم في عرض مكتوب مع مراحل دفع واضحة قبل البدء.": "Our prices are set by the project scope and requirements, and delivered in a written quote with clear payment stages before we start.",
"مقالات تساعدك قبل أن تبدأ مشروعك": "Articles to read before you start your project",
"مقالات قصيرة وعملية عن تكلفة التطبيقات، واختيار التقنية، والأنظمة، والظهور في محركات البحث.": "Short, practical articles on app cost, choosing a technology, systems and search visibility.",
"مقالات عن بناء المنتجات الرقمية": "Articles on building digital products",
"مقالات قصيرة وعملية عن التكلفة، والتقنية، والأنظمة، والظهور في محركات البحث. بلا حشو وبلا وعود.": "Short, practical articles on cost, technology, systems and search visibility. No filler and no promises.",
"عدد الشاشات ليس ما يحدد السعر وحده، فالتكاملات والصلاحيات والاختبار تصنع الفرق. يشرح المقال كيف تقرأ عرض السعر بندًا بندًا قبل أن توقّع.": "Screen count alone does not set the price; integrations, permissions and testing make the difference. The article explains how to read a quote line by line before you sign.",
"اقرأ المقال": "Read the article",
"تبني التقنيتان تطبيقًا واحدًا يعمل على المنصتين، لكن كل واحدة تنجح في حالة مختلفة. يقارن المقال الأداء والتكلفة وسرعة التطوير، ويوضح متى تختار كل واحدة.": "Both technologies build one app that runs on both platforms, but each does better in a different case. The article compares performance, cost and development speed, and explains when to choose each.",
"تدير شركات كثيرة عملياتها على ملفات وجداول حتى تصبح الأخطاء يومية. يعرض المقال العلامات التي تدل على أن الفريق تجاوز قدرة الملفات، وما يكسبه من نظام واحد.": "Many companies run their operations on files and spreadsheets until errors become daily. The article shows the signs that the team has outgrown files, and what one system gives back.",
"يبدأ الظهور في البحث من بنية المتجر وسرعته لا من الحملة الممولة. يرتب المقال الخطوات بحسب أثرها، ويشرح ما ينفذه التاجر بنفسه وما يحتاج مطورًا.": "Search visibility starts with the store's structure and speed, not with a paid campaign. The article orders the steps by impact and explains what the merchant can do alone and what needs a developer.",
"ننشر مقالًا جديدًا بانتظام. وإن كان لديك سؤال تقني محدد ترغب في أن نكتب عنه، فأرسله إلينا.": "We publish a new article regularly. If you have a specific technical question you would like us to write about, send it to us.",
"اكتب لنا سؤالك في سطرين، وسنجيب عنه بجواب مباشر دون إطالة.": "Write your question in two lines and we will answer it directly, without padding.",
"واجهة تطبيق جوال على شاشة هاتف": "A mobile app interface on a phone screen",
"لوحة تحكم على نافذة متصفح مع رسوم بيانية": "A dashboard in a browser window with charts",
"مخطط أتمتة يربط خطوات العمل ببعضها": "An automation diagram connecting the steps of a process",
"نتائج بحث مع مؤشرات أداء وحملات": "Search results with performance and campaign metrics",
"أخبرنا عن مشروعك": "Tell us about your project",
"اكتب لنا فكرة المشروع في سطرين، ونرد عليك بتصور مبدئي عن الخدمة المناسبة ونطاق العمل والخطوة التالية.": "Write the project idea in two lines and we will reply with an initial view of the right service, the scope and the next step.",
"الاسم": "Name",
"رقم الجوال (اختياري)": "Mobile number (optional)",
"البريد الإلكتروني": "Email address",
"نوع المشروع": "Project type",
"غير محدد بعد": "Not decided yet",
"تطبيق جوال": "Mobile app",
"نظام أو لوحة تحكم": "System or dashboard",
"موقع أو متجر إلكتروني": "Website or online store",
"ذكاء اصطناعي أو أتمتة": "AI or automation",
"تصميم واجهات أو هوية": "UI design or brand identity",
"تسويق وظهور في البحث": "Marketing and search visibility",
"تفاصيل المشروع": "Project details",
"أرسل الرسالة": "Send the message",
"عند الضغط على الزر يُفتح واتساب برسالة جاهزة تحتوي بياناتك وتفاصيل مشروعك. وإن لم يكن واتساب متاحًا على جهازك، استخدم رابط البريد الظاهر تحته أو الوسائل الموجودة جانبًا.": "Pressing the button opens WhatsApp with a ready message containing your details and project description. If WhatsApp is not available on your device, use the email link below it or the contact details on the side.",
"أرسل التفاصيل بالبريد بدلًا من واتساب": "Send the details by email instead of WhatsApp",
"الهاتف": "Phone",
"الموقع": "Location",
"قبل الإرسال، هذه المعلومات تسرّع الرد": "Before you send, this information speeds up the reply",
"وصف الفكرة في سطرين: المشكلة ومن سيستخدم المنتج.": "Describe the idea in two lines: the problem and who will use the product.",
"هل لديك تصميم أو نطاق عمل جاهز، أم نبدأ من الصفر.": "Do you already have a design or a scope, or do we start from scratch?",
"الموعد الذي تحتاج التسليم فيه، إن كان محددًا.": "The deadline you need to deliver by, if it is fixed.",
"الميزانية التقريبية إن كانت محددة، لأنها تحدد حجم المرحلة الأولى.": "The approximate budget, if it is set, because it defines the size of the first stage.",
"هل ترغب في الاطلاع على الخدمات قبل الإرسال؟": "Would you like to look at the services before sending?",
"صفحة الخدمات فيها شرح كل خدمة ونطاق العمل الذي تغطيه، وصفحة أعمالنا فيها نماذج لما نبنيه.": "The services page explains each service and the scope it covers, and the work page shows examples of what we build.",
"الخدمات": "Services",
"اسمك الكريم": "Your name",
"اشرح الفكرة، ومن سيستخدمها، وأي شيء مهم تعرفه الآن.": "Explain the idea, who will use it, and anything important you know now.",
"اكتب الاسم والبريد وتفاصيل المشروع أولًا.": "Write your name, email and project details first.",
"الاسم:": "Name:",
"طلب مشروع —": "Project request —",
"أسئلة يطرحها كل عميل قبل البدء": "Questions every client asks before starting",
"جمعنا أكثر الأسئلة تكرارًا عن التكلفة والمدة والملكية والدعم، حتى تبدأ وأنت مطمئن.": "We collected the most repeated questions about cost, timeline, ownership and support, so you can start with confidence.",
"كم تستغرق مدة تنفيذ المشروع؟": "How long does a project take?",
"تختلف المدة حسب حجم المشروع وعدد الشاشات والتكاملات. يتم تقدير المدة كتابيًا بعد تحديد نطاق العمل، ونتفق على جدول تسليم واضح قبل البدء. المشاريع الصغيرة قد تكتمل في أسابيع، والأنظمة الكبيرة تُقسَّم إلى مراحل تُسلَّم واحدة تلو الأخرى.": "The duration depends on the size of the project and the number of screens and integrations. It is estimated in writing after the scope is defined, and we agree a clear delivery schedule before we start. Small projects can finish in weeks, and large systems are split into stages delivered one after another.",
"كيف يتم تحديد سعر المشروع؟": "How is the project price set?",
"يُحدَّد السعر بعد كتابة نطاق العمل، ويُسلَّم عرض سعر مكتوب يوضح بنود العمل ومراحل الدفع، دون أي مبالغ مفاجئة لاحقًا. لا نعطي رقمًا نهائيًا قبل أن نعرف ما سيُبنى فعلًا، لأن الرقم بلا نطاق يكون تخمينًا.": "The price is set after the scope is written, and delivered as a written quote showing the work items and payment stages, with no surprise amounts later. We do not give a final number before we know what will actually be built, because a number without a scope is a guess.",
"هل أستلم الكود المصدري وملكية المشروع؟": "Do I receive the source code and ownership of the project?",
"نعم، تستلم الكود المصدري كاملًا مع الملكية والتوثيق الفني بعد اكتمال المشروع وسداد المستحقات المتفق عليها في العقد. لا نحتفظ بأي جزء من المشروع كوسيلة ضغط، ولا نربطك بمزوّد استضافة بعينه.": "Yes. You receive the full source code with ownership and technical documentation once the project is complete and the agreed payments are settled. We keep no part of the project as leverage, and we do not tie you to a particular hosting provider.",
"هل تقدمون دعمًا وصيانة بعد الإطلاق؟": "Do you provide support and maintenance after launch?",
"نعم، نوفّر فترة دعم بعد الإطلاق تشمل إصلاح الأخطاء والاستفسارات الفنية، ويمكن الاتفاق على باقة صيانة دورية بعدها تغطي التحديثات والتحسينات.": "Yes. We provide a support period after launch covering bug fixes and technical questions, and a periodic maintenance plan can be agreed afterwards covering updates and improvements.",
"هل يمكن تطوير المشروع على مراحل؟": "Can the project be built in stages?",
"نعم، يمكن تقسيم المشروع إلى مراحل، وتُسلَّم كل مرحلة قابلة للتشغيل والمراجعة قبل الانتقال إلى التي تليها. هذا يقلل المخاطرة ويمنحك نتيجة قابلة للاستخدام مبكرًا.": "Yes. The project can be split into stages, and each stage is delivered in a working, reviewable state before moving to the next. That lowers risk and gives you something usable early.",
"هل الموقع يظهر في نتائج البحث؟": "Will the site appear in search results?",
"نُهيّئ الموقع تقنيًا ليكون جاهزًا للأرشفة والفهرسة في محركات البحث، مع بيانات منظمة وسرعة تحميل ومحتوى مناسب. الترتيب النهائي يعتمد على المنافسة ومعايير المحرك، ولا نَعِد بمركز محدد.": "We prepare the site technically to be crawlable and indexable, with structured data, fast loading and suitable content. Final ranking depends on competition and the engine's criteria, and we do not promise a specific position.",
"كيف تتم عملية الدفع؟": "How does payment work?",
"الدفع على مراحل مرتبطة بتسليم كل مرحلة، ويُتفق على النسب كتابيًا قبل البدء. لا نطلب كامل المبلغ في البداية، ولا نسلّم العمل كاملًا قبل سداد مستحقاته.": "Payment is in stages tied to the delivery of each stage, and the percentages are agreed in writing before we start. We do not ask for the full amount upfront, and we do not hand over the finished work before its payments are settled.",
"هل يمكن تعديل نطاق العمل أثناء التنفيذ؟": "Can the scope change during the build?",
"نعم، لكن بشكل منظم: أي إضافة تُكتب كمطلب مستقل مع أثرها على المدة والتكلفة، وتوافق عليها قبل التنفيذ. هذا يحمي المشروع من التأخير ومن خلافات نهاية المشروع.": "Yes, but in an organised way: any addition is written as a separate request with its effect on time and cost, and you approve it before it is built. That protects the project from delays and from end-of-project disputes.",
"هل تعملون مع عملاء خارج مصر؟": "Do you work with clients outside Egypt?",
"نعم، نعمل بالعربية والإنجليزية مع عملاء داخل مصر وخارجها، والتواصل والاجتماعات تتم عن بُعد.": "Yes. We work in Arabic and English with clients inside and outside Egypt, and communication and meetings are remote.",
"ما الذي تحتاجه مني قبل البدء؟": "What do you need from me before starting?",
"وصف الفكرة ومن سيستخدم المنتج، وأي تصميم أو نطاق عمل موجود، والموعد الذي تحتاج التسليم فيه، والميزانية التقريبية إن كانت محددة. هذه العناصر وحدها تكفي لنجهّز لك تصورًا أوليًا.": "A description of the idea and who will use the product, any existing design or scope, the deadline you need, and the approximate budget if it is set. These alone are enough for us to prepare an initial view.",
"لم تجد سؤالك؟ اسألنا مباشرة": "Did not find your question? Ask us directly",
"اكتب سؤالك في سطرين، وسنجيب عنه بجواب واضح دون إطالة. وإن رغبت في مراجعة نطاق مشروعك الحالي، فأرسله إلينا.": "Write your question in two lines and we will answer it clearly, without padding. If you would like a review of your current project scope, send it to us.",
"شريكك التقني في مدينة الشروق، القاهرة": "Your technical partner in El Shorouk, Cairo",
"شركة برمجة وتطوير": "A software development company",
"تطبيقات وأنظمة": "building apps and systems",
"في مصر": "in Egypt",
"من الفكرة إلى الإطلاق: نبني تطبيقات الجوال، أنظمة الويب، والمتاجر الإلكترونية بمعايير هندسية عالية — ونجهّز موقعك ليظهر في مقدمة نتائج البحث.": "From idea to launch: we build mobile apps, web systems and online stores to high engineering standards, and we prepare your site to appear near the top of search results.",
"ابدأ مشروعك الآن": "Start your project now",
"شاهد أعمالنا": "See our work",
"تسليم في الموعد": "Delivered on time",
"كود نظيف وموثّق": "Clean, documented code",
"دعم فني بعد الإطلاق": "Technical support after launch",
"مواقع ومتاجر": "Websites and stores",
"ذكاء اصطناعي": "AI and automation",
"كل الخدمات": "All services",
"مشاريع نفخر بها": "Work we are proud of",
"نماذج من أنظمة ومنصات بنيناها لعملائنا في مصر وخارجها.": "Examples of systems and platforms we have built for clients in Egypt and abroad.",
"FIT CLUB — منصة اللياقة": "FIT CLUB — fitness platform",
"ثلاث واجهات تعمل على قاعدة واحدة: تطبيق للمتدرب يتابع خطته وحصصه، وتطبيق للمدرب يدير عملاءه وجلساته، ولوحة إدارة تراقب الاشتراكات والإيرادات.": "Three interfaces on one base: a trainee app that follows their plan and sessions, a coach app that manages clients and sessions, and an admin panel that tracks subscriptions and revenue.",
"متاجر": "Stores",
"ترينو (Treno) — منصة تجارة": "Treno — commerce platform",
"تطبيق للعميل يتصفح العروض ويطلب، وتطبيق للتاجر يدير متجره ومخزونه وطلباته، كلاهما متصل بواجهة برمجية واحدة للمتاجر والمنتجات.": "A customer app to browse offers and order, and a merchant app to manage the store, stock and orders, both connected to a single API for stores and products.",
"عقاري": "Real estate",
"ويب": "Web",
"دِيَار — منصة عقارية": "Diyar — real estate platform",
"موقع يعرض الوحدات بصورها ويفلتر النتائج بحسب الحي والسعر والمساحة، ولوحة إدارة يحدّث منها المكتب الوحدات والطلبات والمدونة دون تعديل في الكود.": "A site that shows units with photos and filters results by district, price and area, and an admin panel the office uses to update units, requests and the blog without touching code.",
"CRM العقارات — إدارة العلاقات والصفقات": "Real estate CRM — relationships and deals",
"نظام واحد يجمع العملاء والوحدات العقارية والصفقات والتقارير، فيتابع المكتب كل عميل من أول اتصال حتى إتمام البيع.": "One system that brings together clients, properties, deals and reports, so the office follows every client from first contact to closing.",
"حلول متكاملة": "Integrated solutions",
"خدمات نبني بها منتجك الرقمي": "Services that build your digital product",
"ست خدمات أساسية تغطي رحلة مشروعك كاملة: من التحليل والتصميم إلى التطوير والنشر والنمو.": "Six core services covering the full journey of your project: from analysis and design to development, launch and growth.",
"تطبيقات الأندرويد والآيفون": "Android and iOS apps",
"نبني شاشات التطبيق ووظائفه ونربطه بخدماتك، ثم نجهّز ملفات النشر ونرفعه على المتاجر، فيفتح التطبيق سريعًا عند المستخدم ويعمل دون تعطّل.": "We build the app's screens and functions and connect it to your services, then prepare the release files and publish to the stores, so the app opens fast and runs without breaking.",
"Flutter و React Native": "Flutter and React Native",
"رفع التطبيق على Google Play و App Store": "Publishing to Google Play and the App Store",
"تحديثات وصيانة دورية": "Updates and periodic maintenance",
"اعرف المزيد": "Learn more",
"تطوير تطبيقات الويب والأنظمة": "Web apps and business systems",
"نحوّل عملك إلى نظام واحد يدخل عليه كل موظف بصلاحية تحدد ما يراه، فتظهر الطلبات والأرصدة والتقارير في مكان واحد بدل ملفات متفرقة على الأجهزة.": "We turn your operation into one system where each employee signs in with permissions that define what they see, so orders, balances and reports appear in one place instead of files scattered across devices.",
"أنظمة ERP و CRM": "ERP and CRM systems",
"لوحات تحكم وتقارير": "Dashboards and reports",
"ربط الأنظمة عبر API": "Connecting systems through APIs",
"تطوير المواقع والمتاجر": "Websites and online stores",
"نبني صفحات الموقع لتفتح سريعًا على الجوال، ونضع لوحة إدارة يضيف منها صاحب العمل منتجاته ومحتواه ويعدّلهما دون انتظار مطور.": "We build site pages that open fast on mobile, and add an admin panel where the owner adds and edits products and content without waiting for a developer.",
"مواقع شركات احترافية": "Professional company websites",
"متاجر إلكترونية متكاملة": "Complete online stores",
"تهيئة SEO الفني": "Technical SEO setup",
"الذكاء الاصطناعي والأتمتة": "AI and automation",
"نحدد الخطوات التي يكررها فريقك يوميًا ونربطها لتنفَّذ تلقائيًا، ونضع مساعدًا يجيب أسئلة العملاء من محتوى موقعك ويحوّل الحالات المعقدة إلى موظف.": "We identify the steps your team repeats daily and connect them to run automatically, and add an assistant that answers customer questions from your site content and hands complex cases to a person.",
"شات بوت لخدمة العملاء": "Customer service chatbot",
"أتمتة تدفقات العمل": "Workflow automation",
"تحليل وتقارير ذكية": "Smart analysis and reporting",
"تصميم الواجهات وهوية العلامة": "UI design and brand identity",
"نرسم رحلة المستخدم قبل بناء الشاشات، ثم نسلّم هوية وألوانًا وخطوطًا ومكوّنات جاهزة يستخدمها المطور مباشرة، فلا يختلف شكل الصفحات بين مطور وآخر.": "We map the user journey before building screens, then deliver identity, colours, fonts and ready components the developer uses directly, so pages do not look different from one developer to another.",
"تصميم UX/UI للتطبيقات والمواقع": "UX/UI design for apps and sites",
"هوية بصرية كاملة": "Full visual identity",
"نظام تصميم قابل للتوسع": "A scalable design system",
"التسويق الإلكتروني والنمو": "Digital marketing and growth",
"نضبط بنية الموقع ومحتواه ليظهر في نتائج البحث، ونشغّل حملات على الكلمات التي يبحث بها عميلك فعلًا، ونقيس كل حملة بعدد الطلبات التي جاءت منها.": "We tune the site's structure and content to appear in search results, run campaigns on the words your customer actually searches, and measure every campaign by the enquiries it brought.",
"تحسين محركات البحث SEO": "Search engine optimisation (SEO)",
"حملات Google والإعلانات الاجتماعية": "Google and social ads",
"تحليل الأداء والتحويل": "Performance and conversion analysis",
"لماذا بنيان": "Why Bunyan",
"هندسة برمجية تُبنى مرة وتعمل سنوات": "Software engineered once, working for years",
"لا نسلّم كودًا يعمل اليوم فقط. نبني أساسًا واضحًا وقابلًا للتطوير، ونشرح لك كل قرار تقني قبل تنفيذه.": "We do not deliver code that only works today. We build a clear, extendable foundation and explain every technical decision before making it.",
"جودة وكفاءة برمجية": "Software quality and efficiency",
"معايير هندسية متقدمة، كود نظيف وموثّق، وبنية واضحة تسهّل التطوير لاحقًا.": "High engineering standards, clean documented code, and a clear structure that makes later development easier.",
"أمان وحماية البيانات": "Security and data protection",
"تشفير المعاملات، تأمين الخوادم، وصلاحيات دقيقة تحمي بيانات عملائك.": "Encrypted transactions, secured servers and precise permissions that protect your customers' data.",
"تواصل واضح بدون مفاجآت": "Clear communication, no surprises",
"نطاق عمل مكتوب، مواعيد متفق عليها، وتقارير دورية لكل مرحلة من المشروع.": "A written scope, agreed dates, and periodic reports for every stage of the project.",
"مشروع منجز": "Projects delivered",
"عميل": "Client",
"سنوات خبرة": "Years of experience",
"خطوات النجاح": "The path to success",
"منهجية عمل واضحة من الفكرة إلى الإطلاق": "A clear process from idea to launch",
"أربع مراحل تعرف فيها بالضبط أين وصل مشروعك، وما الخطوة القادمة.": "Four stages where you know exactly where the project stands and what comes next.",
"الفهم والتخطيط": "Understanding and planning",
"نستمع للفكرة، نحلل المتطلبات، ونحدد نطاق العمل والمدة والتكلفة كتابيًا.": "We listen to the idea, analyse requirements, and set the scope, timeline and cost in writing.",
"التصميم والواجهات": "Design and interfaces",
"نصمم الشاشات ونراجعها معك صفحة بصفحة قبل كتابة أي كود.": "We design the screens and review them with you page by page before any code is written.",
"نبني النظام ونختبر كل شاشة وكل وظيفة قبل التسليم.": "We build the system and test every screen and function before delivery.",
"ننشر المشروع على الاستضافة والمتاجر، ونتابع التشغيل بعد الإطلاق.": "We deploy the project to hosting and the stores, and follow operation after launch.",
"آراء العملاء": "Client reviews",
"ماذا يقول عملاؤنا": "What our clients say",
"تختلف المدة حسب حجم المشروع وعدد الشاشات والتكاملات. يتم تقدير المدة كتابيًا بعد تحديد نطاق العمل، ونتفق على جدول تسليم واضح قبل البدء.": "The duration depends on the size of the project and the number of screens and integrations. It is estimated in writing after the scope is defined, and we agree a clear delivery schedule before we start.",
"يُحدَّد السعر بعد كتابة نطاق العمل، ويُسلَّم عرض سعر مكتوب يوضح بنود العمل ومراحل الدفع، دون أي مبالغ مفاجئة لاحقًا.": "The price is set after the scope is written, and delivered as a written quote showing the work items and payment stages, with no surprise amounts later.",
"نعم، تستلم الكود المصدري كاملًا مع الملكية والتوثيق الفني بعد اكتمال المشروع وسداد المستحقات المتفق عليها في العقد.": "Yes. You receive the full source code with ownership and technical documentation once the project is complete and the agreed payments are settled.",
"نعم، نوفّر فترة دعم بعد الإطلاق تشمل إصلاح الأخطاء والاستفسارات الفنية، ويمكن الاتفاق على باقة صيانة دورية بعدها.": "Yes. We provide a support period after launch covering bug fixes and technical questions, and a periodic maintenance plan can be agreed afterwards.",
"نعم، يمكن تقسيم المشروع إلى مراحل، وتُسلَّم كل مرحلة قابلة للتشغيل والمراجعة قبل الانتقال إلى التي تليها.": "Yes. The project can be split into stages, and each stage is delivered in a working, reviewable state before moving to the next.",
"لديك فكرة مشروع برمجي؟": "Have a software project in mind?",
"لا تحتاج إلى معرفة التفاصيل التقنية. اشرح لنا فكرتك، ونساعدك في تحديد المكونات المطلوبة ونطاق العمل والحل المناسب.": "You do not need to know the technical details. Explain your idea and we will help you define the components you need, the scope and the right solution.",
"احجز استشارة مجانية": "Book a free consultation",
"شاشات تطبيق FIT CLUB: المدربون وخطة التمرين ومتابعة التقدم": "FIT CLUB app screens: coaches, training plan and progress tracking",
"تطبيق ترينو للتسوّق: الأقسام والمنتجات والعروض": "Treno shopping app: categories, products and offers",
"موقع ديار العقاري ولوحة إدارة الموقع": "The Diyar real estate site and its admin panel",
"لوحة تحكم نظام إدارة العملاء والصفقات العقارية": "Dashboard of the real estate CRM and deals system",
"فريق تطوير بنيان داخل مكتب الشركة": "The Bunyan development team in the company office",
"الالتزام بالمواعيد": "Delivering on time",
"عميل — منصة ترينو": "Client — Treno platform",
"اتفقنا على جدول تسليم من اليوم الأول، وسُلّمت كل مرحلة في وقتها دون تأخير. وكان الفريق يبلغنا بأي تغيير قبل حدوثه، وهذا ما جعل التعامل معهم مريحًا.": "We agreed a delivery schedule from day one, and every stage was delivered on time without delay. The team told us about any change before it happened, which made working with them comfortable.",
"جودة الكود": "Code quality",
"عميل — FIT CLUB": "Client — FIT CLUB",
"الكود الذي استلمناه منظم ومقسّم بشكل صحيح، وأي مطور جديد يستطيع البناء عليه دون أن يضيع. حتى الملاحظات مكتوبة، وهذا ما لم نجده في تجاربنا السابقة.": "The code we received is well organised and properly split, and any new developer can build on it without getting lost. Even the notes are written down, which we had not found in previous experiences.",
"الدعم بعد التسليم": "Support after delivery",
"عميل — ديار": "Client — Diyar",
"بعد إطلاق الموقع ظهرت بعض الملاحظات البسيطة، وعالجها الفريق فورًا دون جدال. الدعم بعد التسليم هو ما يصنع الفرق فعليًا، وقد كان حاضرًا.": "After launch a few minor notes appeared, and the team handled them immediately without argument. Support after delivery is what really makes the difference, and it was there.",
"فهم السوق المصري": "Understanding the Egyptian market",
"عميل — مدار فود": "Client — Madar Food",
"ما أعجبني أنهم يفهمون السوق المصري: طريقة عرض الخدمات، واللغة، وحتى تفاصيل الفاتورة الضريبية. لم نحتج إلى شرح الأساسيات لهم، وهذا وفّر وقتًا كبيرًا.": "What I liked is that they understand the Egyptian market: how services are presented, the language, even the tax invoice details. We did not need to explain the basics to them, which saved a lot of time.",
"سرعة الرد": "Speed of response",
"عميل — توصيلة": "Client — Tawseela",
"كان الرد على أي رسالة أو استفسار في اليوم نفسه تقريبًا، وأحيانًا في الساعة نفسها. لم نشعر أننا مشروع صغير، ولا أننا ننتظر دورنا.": "Any message or question was answered almost the same day, sometimes within the hour. We never felt like a small project, or that we were waiting our turn.",
"التسليم قبل الموعد": "Delivered ahead of time",
"عميل — أسس للتوظيف": "Client — Osus Jobs",
"كان المشروع محددًا له ستة أسابيع، وسُلّم في الأسبوع الخامس مع مراجعة أخيرة. واستخدمنا الوقت الإضافي في التجربة قبل الإطلاق، وكان ذلك مفيدًا جدًا.": "The project was scheduled for six weeks and was delivered in the fifth with a final review. We used the extra time to test before launch, and that was very useful.",
"التعديلات": "Revisions",
"عميل — عون المعلم": "Client — Awn Al-Mu'allim",
"كانت التعديلات من أكثر الأمور التي أقلقتنا في البداية، لكنهم تعاملوا معها بهدوء. لدينا جولتا تعديل في الاتفاق، وأنهينا عملهما دون أي مشاكل.": "Revisions were one of the things that worried us most at the start, but they handled them calmly. We had two revision rounds in the agreement and finished both without any problems.",
"ربط المتاجر": "Store integrations",
"عميل — NAZRA": "Client — NAZRA",
"ربطنا المتجر ببوابة الدفع وشركة الشحن، وكانت هناك تفاصيل تقنية كثيرة. جرّب الفريق كل السيناريوهات قبل التسليم، ولم تظهر أي مشكلة في أول أسبوع تشغيل.": "We connected the store to the payment gateway and the shipping company, and there were many technical details. The team tested every scenario before delivery, and no issue appeared in the first week of operation.",
"التواصل": "Communication",
"عميل — ترافورا": "Client — Trafora",
"كانت هناك مجموعة واحدة للمشروع، وكل شيء يُكتب فيها: القرارات، والملاحظات، والمواعيد. لم نحتج إلى البحث عن رسالة قديمة أو تذكّر من قال ماذا.": "There was one group for the project, and everything was written there: decisions, notes and dates. We never had to search for an old message or remember who said what.",
"ست خدمات تغطي رحلة منتجك الرقمي كاملة": "Six services covering your digital product's full journey",
"من أول تحليل الفكرة إلى ما بعد الإطلاق: نبني التطبيق أو النظام أو المتجر، ونسلّمك كودًا نظيفًا وملكية كاملة، ونتابع معك بعد النشر. كل خدمة تُقدَّم بنطاق عمل مكتوب وجدول تسليم واضح.": "From the first analysis of the idea to after launch: we build the app, system or store, hand over clean code with full ownership, and follow up after publishing. Every service is delivered with a written scope and a clear delivery schedule.",
"الأسعار تُحدَّد حسب نطاق المشروع ومتطلباته، وتُقدَّم في عرض مكتوب يوضح بنود العمل، والدفع على مراحل مرتبطة بتسليم كل مرحلة.": "Prices are set by the project scope and requirements, and delivered in a written quote showing the work items, with payment in stages tied to the delivery of each stage.",
"الخدمات بالتفصيل": "Services in detail",
"كل خدمة أدناه فيها وصف كامل لما تشمله، ويمكنك طلبها وحدها أو مع غيرها في المشروع نفسه.": "Each service below has a full description of what it includes, and you can request it alone or together with others in the same project.",
"نبني تطبيقات جوال أصلية وهجينة للمنصتين، بأداء سريع وواجهات مريحة على الشاشات المختلفة. نغطي كل شيء من تصميم الشاشات إلى ربط الـAPI ولوحة الإدارة، ونجهّز الملفات والمتطلبات للنشر على المتاجر. بعد الإطلاق نتولى التحديثات التي تطلبها المتاجر والتوافق مع إصدارات النظام الجديدة.": "We build native and hybrid mobile apps for both platforms, with fast performance and comfortable interfaces across screen sizes. We cover everything from screen design to API integration and the admin panel, and prepare the files and requirements for store publishing. After launch we handle the updates the stores require and compatibility with new system versions.",
"ما نقدمه في هذه الخدمة": "What this service includes",
"تصميم شاشات التطبيق": "App screen design",
"ربط الـAPI ولوحة الإدارة": "API and admin panel integration",
"رفع على Google Play و App Store": "Publishing to Google Play and the App Store",
"إشعارات ودفع داخل التطبيق": "Notifications and in-app payments",
"اطلب الخدمة": "Request this service",
"اطّلع على أعمالنا": "See our work",
"أنظمة سحابية ولوحات تحكم تدير عملك من أي مكان: مستخدمين وصلاحيات، تقارير، وفواتير، وتكاملات مع الأنظمة التي تستخدمها بالفعل. نبني على قاعدة بيانات مدروسة وبنية قادرة على النمو مع عدد المستخدمين دون حاجة إلى إعادة كتابة. الكود موثّق ومسلَّم بملكية كاملة لك.": "Cloud systems and dashboards that run your operation from anywhere: users and permissions, reports, invoices, and integrations with the systems you already use. We build on a considered database and an architecture that can grow with the number of users without needing a rewrite. The code is documented and delivered with full ownership to you.",
"صلاحيات وأدوار مستخدمين": "User roles and permissions",
"نسخ احتياطي وسجلات": "Backups and logs",
"توثيق فني للكود": "Technical code documentation",
"مواقع تعريفية ومتاجر إلكترونية سريعة على الجوال، مبنية على أسس تقنية سليمة ومهيّأة لمحركات البحث من اليوم الأول. نربط بوابة الدفع وشركات الشحن وإدارة المخزون، ونجهّز لوحة تحكم تستطيع إدارة المنتجات والطلبات منها بنفسك. التسليم يشمل تهيئة تقنية للبحث وسرعة تحميل عالية.": "Company websites and online stores that are fast on mobile, built on sound technical foundations and prepared for search engines from day one. We connect the payment gateway, shipping companies and stock management, and set up an admin panel you can manage products and orders from yourself. Delivery includes technical search setup and high load speed.",
"ربط الدفع والشحن": "Payment and shipping integration",
"إدارة المنتجات والمخزون": "Product and stock management",
"سرعة تحميل ونسخة جوال": "Load speed and a mobile version",
"نساعدك على تحويل المهام المتكررة في عملك إلى خطوات تلقائية تعمل دون تدخل يدوي. نبني مساعدات ذكية داخل نظامك تجيب على أسئلة العملاء أو تلخّص البيانات، وفق حالة استخدام محددة ومخرجات يمكن قياسها. كل نموذج يُضبط على بياناتك وبحدود واضحة للتكلفة والخصوصية.": "We help you turn the repetitive tasks in your business into automatic steps that run without manual work. We build smart assistants inside your system that answer customer questions or summarise data, for a defined use case with measurable outputs. Every model is tuned to your data with clear cost and privacy limits.",
"تحليل وتلخيص البيانات": "Data analysis and summarising",
"ربط النماذج بأنظمتك": "Connecting models to your systems",
"حدود تكلفة ومراقبة": "Cost limits and monitoring",
"تجربة وتحسين مستمر": "Continuous testing and improvement",
"نصمم واجهات مدروسة سهلة الاستخدام، مبنية على رحلة المستخدم لا على الذوق وحده، ونسلّمها كنظام تصميم يستطيع المطور البناء عليه دون اجتهاد. وإذا كانت علامتك لا تزال في طور التأسيس، نبني الهوية البصرية كاملة: الشعار، الألوان، الخطوط، واستخداماتها. كل تصميم يُسلَّم بملفاته المفتوحة وحقوق استخدام كاملة.": "We design considered, easy-to-use interfaces built on the user journey, not on taste alone, and deliver them as a design system the developer can build on without improvising. If your brand is still being established, we build the full visual identity: logo, colours, fonts and how to use them. Every design is delivered with its open files and full usage rights.",
"نظام تصميم ومكونات": "Design system and components",
"نماذج قابلة للتجربة": "Clickable prototypes",
"ملفات مفتوحة وحقوق كاملة": "Open files and full rights",
"مراجعات على مراحل": "Reviews in stages",
"خطة ظهور واضحة في محركات البحث والحملات الممولة، هدفها الوصول إلى عملاء مستهدفين فعليًا لا أرقام على الورق. نبدأ بتهيئة الموقع تقنيًا ومحتوى الصفحات، ثم نبني الحملات ونقيس نتائجها شهريًا بتقارير مفهومة. كل تحسين يتم على أساس بيانات، ولا توجد وعود بمراكز محددة في البحث.": "A clear visibility plan in search engines and paid campaigns, aimed at reaching real target customers rather than numbers on paper. We start by preparing the site technically and the page content, then build the campaigns and measure their results monthly with understandable reports. Every improvement is based on data, and there are no promises of specific search positions.",
"محتوى وتهيئة الصفحات": "Content and page preparation",
"تحليل الزيارات والتحويل": "Traffic and conversion analysis",
"تقارير شهرية واضحة": "Clear monthly reports",
"تحسين مستمر على البيانات": "Continuous, data-driven improvement",
"هل تحتاج إحدى هذه الخدمات لمشروعك؟": "Need one of these services for your project?",
"اشرح لنا فكرتك في سطرين، ونساعدك على تحديد الخدمة المناسبة ونطاق العمل والتكلفة قبل البدء.": "Explain your idea in two lines and we will help you choose the right service, the scope and the cost before you start.",
"واجهة متجر إلكتروني بمنتجات وسلة شراء": "An online store interface with products and a cart",
"شاشات واجهات ووايرفريم ولوحة ألوان": "Interface screens, wireframes and a colour palette",
"نماذج من المشاريع التي نبنيها": "Examples of the projects we build",
"هذه الصفحة مخصّصة لعرض المشاريع. البطاقات الحالية نماذج توضيحية لأنواع المشاريع التي نعمل عليها، وستُستبدل بمشاريع حقيقية وصورها بعد موافقة العميل على نشرها.": "This page is for showing projects. The current cards are illustrative samples of the kinds of projects we work on, and will be replaced with real projects and their images after the client approves publishing them.",
"مشاريع نفّذناها": "Projects we have delivered",
"تطبيقات ومنصات بنيناها لعملاء ولمشاريعنا الخاصة: متاجر، وتطبيقات خدمية، وأنظمة إدارة، ومواقع عقارية.": "Apps and platforms we built for clients and for our own projects: stores, service apps, management systems and real estate sites.",
"الكل": "All",
"توظيف": "Recruitment",
"مواقع": "Websites",
"صحة": "Health",
"موقع يعرض الوحدات العقارية ببحث وتصفية حسب النوع والمدينة والسعر، مع صفحات للمشروعات والمقالات ونظام استشارات ولوحة إدارة للمحتوى.": "A site that presents real estate units with search and filtering by type, city and price, with pages for projects and articles, a consultation system and a content admin panel.",
"ترينو — تطبيق التسوّق وتطبيق التجار": "Treno — shopping and merchant apps",
"تطبيق بواجهتين: يتصفح العميل فيه متاجر أزياء متعددة والأقسام والمنتجات، ويضيف إلى السلة ويدفع إلكترونيًا، ويدير التاجر منتجاته ومخزونه ويتابع الطلبات الواردة ويحدّث حالة كل طلب من التطبيق.": "An app with two sides: the customer browses multiple fashion stores, categories and products, adds to the cart and pays online, while the merchant manages products and stock, follows incoming orders and updates each order's status from the app.",
"NAZRA — متجر النظارات": "NAZRA — eyewear store",
"متجر إلكتروني للنظارات الطبية والشمسية والعدسات والإكسسوارات، يعرض المنتج بتفاصيل الإطار، ويحجز العميل موعد فحص النظر في أقرب فرع باختيار اليوم والوقت.": "An online store for prescription glasses, sunglasses, lenses and accessories, showing the product with frame details, and letting the customer book an eye test at the nearest branch by choosing a day and time.",
"لعميل": "For a client",
"أسس العقاري (OSUS Real Estate)": "Osus Real Estate",
"يعرض التطبيق الوحدات العقارية على الخريطة مع تفاصيلها، ويمكّن المكتب من إدارة وحداته، ويتيح للباحث التواصل معه داخل التطبيق.": "The app shows real estate units on a map with their details, lets the office manage its units, and lets the searcher contact it from inside the app.",
"أسس للتوظيف (OSUS Jobs)": "Osus Jobs",
"منصة توظيف تربط الباحث عن عمل بأصحاب العمل، من نشر الوظيفة والتقديم عليها إلى المحادثة المباشرة والإشعارات والاشتراكات.": "A recruitment platform connecting job seekers with employers, from posting a job and applying to direct chat, notifications and subscriptions.",
"مهتدي (Mohtadi)": "Mohtadi",
"تطبيق إسلامي يجمع المصحف والتلاوات والأذكار ومواقيت الصلاة والقبلة والسبحة في واجهة واحدة، ويعمل دون اتصال في أغلب شاشاته.": "An Islamic app that brings the Quran, recitations, remembrances, prayer times, qibla and tasbih into one interface, working offline in most of its screens.",
"ترافورا (Explore Egypt) — دليل السفر": "Trafora (Explore Egypt) — travel guide",
"تطبيق سياحي يستكشف به المستخدم وجهات مصر ويحفظ ما يعجبه في مجموعات، ويستعرض كل منطقة وما حولها، ويرتّب رحلاته وقوائمه في مكان واحد.": "A tourism app where the user explores Egyptian destinations and saves favourites into collections, browses each region and its surroundings, and organises trips and lists in one place.",
"تعليم": "Education",
"عون المعلم (Awn Al-Mu'allim)": "Awn Al-Mu'allim",
"تطبيق تعليمي ينظّم تفاعل المعلم مع طلابه ويتابع تقدمهم الدراسي من مكان واحد بدل المتابعة الورقية.": "An education app that organises the teacher's interaction with students and tracks their academic progress from one place instead of on paper.",
"DERM — تطبيق عيادات الجلدية": "DERM — dermatology clinics app",
"تطبيق يحجز فيه المريض جلساته ويتصفح العلاجات والمنتجات، ويتابع ملفه الطبي: الزيارات السابقة والتشخيص والطبيب المعالج في خط زمني واحد.": "An app where the patient books sessions, browses treatments and products, and follows their medical file: past visits, diagnosis and treating doctor on one timeline.",
"Streamix — اكتشاف الأفلام": "Streamix — movie discovery",
"يعرض التطبيق الأفلام وتقييماتها وأقسامها، ويتيح البحث عنها وحفظ ما يريد المستخدم مشاهدته لاحقًا.": "The app shows films with ratings and categories, allows searching, and saves what the user wants to watch later.",
"منصة بثلاث واجهات: تطبيق للمتدرب وتطبيق للمدرب ولوحة إدارة، تشترك في واجهة برمجية واحدة للخطط والاشتراكات والمحادثات.": "A platform with three interfaces: a trainee app, a coach app and an admin panel, sharing one API for plans, subscriptions and chats.",
"مدار فود (Madar Food) — توصيل الطعام": "Madar Food — food delivery",
"تطبيق توصيل طعام يتصفح فيه العميل المطاعم والأطباق، ويبني سلته، ويكمل الطلب ويتابع حالته، متصلًا بواجهة برمجية تخدم المطاعم والطلبات والحسابات.": "A food delivery app where the customer browses restaurants and dishes, builds a cart, completes the order and follows its status, connected to an API serving restaurants, orders and accounts.",
"جامعة سوهاج": "Sohag University",
"جهة حكومية": "A government entity",
"توصيلة — متابعة رحلات جامعة سوهاج": "Tawseela — Sohag University trip tracking",
"منصة لتتبع رحلات الطلاب والسائقين وإدارة الأسطول لجامعة سوهاج: يتابع الطالب موقع الحافلة وخط سيرها على الخريطة، ويشارك السائق موقعه المباشر، وتدير الجامعة الأسطول من لوحة واحدة.": "A platform for tracking student and driver trips and managing the fleet for Sohag University: the student follows the bus location and route on the map, the driver shares their live location, and the university manages the fleet from one dashboard.",
"عندك مشروع مشابه وتحتاج تنفيذه؟": "Have a similar project you need built?",
"تصفية المشاريع": "Filter projects",
"متجر نظرة للنظارات: الرئيسية وصفحة المنتج وحجز فحص النظر": "Nazra eyewear store: home, product page and eye-test booking",
"شاشات تطبيق أسس العقاري: البحث على الخريطة وإدارة العقارات": "Osus Real Estate app screens: map search and property management",
"شاشات تطبيق أسس للتوظيف: الوظائف والملف الشخصي": "Osus Jobs app screens: jobs and profile",
"شاشة المصحف في تطبيق مهتدي": "The Quran screen in the Mohtadi app",
"تطبيق ترافورا لاستكشاف وجهات مصر وحفظ الأماكن في مجموعات": "The Trafora app for exploring Egyptian destinations and saving places in collections",
"شاشات تطبيق عون المعلم: لوحة التحكم والفصول وملفات المعلم": "Awn Al-Mu'allim app screens: dashboard, classes and teacher files",
"شاشات تطبيق DERM لعيادات الجلدية: الرئيسية وتفاصيل العلاج والملف الطبي": "DERM dermatology app screens: home, treatment details and medical file",
"شاشة الأفلام في تطبيق Streamix": "The movies screen in the Streamix app",
"شاشات تطبيق مدار فود: الرئيسية وتفاصيل المنتج وإتمام الطلب": "Madar Food app screens: home, product details and checkout",
"شاشتا تطبيق توصيلة: تفاصيل الأتوبيس للراكب وطلبات السائق": "Two Tawseela app screens: bus details for the rider and driver requests",
"لوحة تحكم نظام إدارة علاقات العملاء والوحدات العقارية": "Dashboard of the real estate CRM and units system",
"آراء عملاء اشتغلنا معاهم على مشاريع حقيقية": "Reviews from clients we have built real projects with"
};
  var META = {
"404.html": {
"title": "Page not found | Bunyan",
"desc": "The page you are looking for is not on the Bunyan site. Go back to the home page or contact us directly."
},
"about.html": {
"title": "About us — an Egyptian software company building digital products | Bunyan",
"desc": "Bunyan is an Egyptian software company building mobile apps, web systems and stores. A written process, full code ownership, and staged delivery documented from analysis to after launch."
},
"blog-flutter-vs-react-native.html": {
"title": "Flutter or React Native: how to choose for your app | Bunyan",
"desc": "A practical comparison between Flutter and React Native: interface and control, closeness to the system, team experience, and when to choose each for your project."
},
"blog-mata-tahtaj-nizam.html": {
"title": "When do you need a custom system instead of files? | Bunyan",
"desc": "Signs that your company has outgrown files and spreadsheets, what a custom system actually gives you, and how to start with the smallest useful part."
},
"blog-tahyiia-motor-bahth.html": {
"title": "How to prepare your online store for search engines | Bunyan",
"desc": "Practical steps to prepare an online store for search engines: product pages, mobile speed, category structure, structured data, and measurement."
},
"blog-taklifat-tatbiq.html": {
"title": "How much does a mobile app cost? The factors that set the price | Bunyan",
"desc": "The factors that set the cost of building a mobile app: screens, integrations, the admin panel, platforms, publishing and support, and how to read a quote before you sign."
},
"blog.html": {
"title": "Blog — articles on building apps, systems and stores | Bunyan",
"desc": "Practical articles from Bunyan on app development cost, choosing between Flutter and React Native, when you need a custom system, and preparing stores for search engines."
},
"contact.html": {
"title": "Contact us — request a quote for your project | Bunyan",
"desc": "Tell us about your project: a mobile app, a system or an online store. Write the idea in two lines and we reply with an initial view of the right service, the scope and the next step."
},
"faq.html": {
"title": "FAQ — cost, timeline and ownership | Bunyan",
"desc": "Direct answers to what clients ask most: delivery time, how the price is set, code ownership, support after launch, staged payment, and changing the scope."
},
"index.html": {
"title": "Software development company for apps and systems in Egypt | Bunyan",
"desc": "Bunyan is an Egyptian software company building mobile apps, web systems and online stores, from analysis and design to launch and post-delivery support. Request a written quote showing the scope and delivery stages."
},
"services.html": {
"title": "Our services — apps, systems, websites and stores | Bunyan",
"desc": "Six services from Bunyan: Android and iOS apps, web systems, websites and stores, AI and automation, UI design and brand identity, and marketing and growth — with a written scope and a clear quote."
},
"works.html": {
"title": "Our work — examples of apps, systems and stores | Bunyan",
"desc": "Examples of the kinds of projects Bunyan delivers: mobile apps, systems and dashboards, online stores, automation, design, and search visibility. Request your project with a written scope."
}
};

  function current() {
    try { return localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; }
  }
  function save(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }

  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (page === '') page = 'index.html';
  if (!META[page]) page = 'index.html';

  var originals = [];   // {node, ar}
  var attrOriginals = []; // {el, name, ar}
  var collected = false;

  function collect() {
    if (collected) return;
    collected = true;
    var skip = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !/[\u0600-\u06FF]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        while (p && p !== document.body) {
          if (skip[p.nodeName] || p.hasAttribute && p.hasAttribute('data-i18n-skip')) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      var ar = n.nodeValue.trim();
      if (DICT[ar]) originals.push({ node: n, ar: n.nodeValue });
    }
    var els = document.body.querySelectorAll('[alt],[aria-label],[placeholder],[title]');
    for (var i = 0; i < els.length; i++) {
      ['alt', 'aria-label', 'placeholder', 'title'].forEach(function (a) {
        var v = els[i].getAttribute(a);
        if (v && DICT[v.trim()]) attrOriginals.push({ el: els[i], name: a, ar: v });
      });
    }
  }

  function apply(lang) {
    collect();
    var en = lang === 'en';
    originals.forEach(function (o) {
      if (en) {
        var key = o.ar.trim();
        var out = DICT[key];
        if (out == null) return;
        // keep surrounding whitespace so inline spacing is unchanged
        o.node.nodeValue = o.ar.replace(key, out);
      } else {
        o.node.nodeValue = o.ar;
      }
    });
    attrOriginals.forEach(function (o) {
      if (en) o.el.setAttribute(o.name, DICT[o.ar.trim()] || o.ar);
      else o.el.setAttribute(o.name, o.ar);
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';

    // title + meta description + social tags
    var m = META[page];
    if (m) {
      if (en) {
        if (!document.documentElement.dataset.arTitle) {
          document.documentElement.dataset.arTitle = document.title;
        }
        document.title = m.title;
        setMeta('name', 'description', m.desc);
        setMeta('property', 'og:title', m.title);
        setMeta('property', 'og:description', m.desc);
        setMeta('name', 'twitter:title', m.title);
        setMeta('name', 'twitter:description', m.desc);
        setMeta('property', 'og:locale', 'en_US');
      } else {
        if (document.documentElement.dataset.arTitle) document.title = document.documentElement.dataset.arTitle;
        setMeta('name', 'description', AR_META(page, 'desc'));
        setMeta('property', 'og:title', AR_META(page, 'title'));
        setMeta('property', 'og:description', AR_META(page, 'desc'));
        setMeta('name', 'twitter:title', AR_META(page, 'title'));
        setMeta('name', 'twitter:description', AR_META(page, 'desc'));
        setMeta('property', 'og:locale', 'ar_EG');
      }
    }

    // روابط واتساب الجاهزة: الرسالة المسبقة تتبع اللغة
    var WA_AR = 'السلام عليكم، أرغب في طلب استشارة تقنية لمشروعي.';
    var WA_EN = 'Hello, I would like to request a technical consultation for my project.';
    var links = document.querySelectorAll('a[href*="wa.me"]');
    for (var li = 0; li < links.length; li++) {
      var a = links[li];
      if (!a.dataset.waBase) {
        var u = new URL(a.href);
        if (!u.searchParams.get('text')) continue;
        a.dataset.waBase = u.origin + u.pathname;
      }
      a.href = a.dataset.waBase + '?text=' + encodeURIComponent(en ? WA_EN : WA_AR);
    }

    var btn = document.getElementById('langBtn');
    if (btn) {
      btn.textContent = en ? 'عربي' : 'EN';
      btn.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
      btn.setAttribute('lang', en ? 'ar' : 'en');
    }
    var pill = document.getElementById('langPill');
    if (pill) pill.textContent = en ? 'عربي' : 'EN';
  }

  var AR_STORE = {};
  function AR_META(p, k) { return (AR_STORE[p] && AR_STORE[p][k]) || ''; }
  function setMeta(attr, val, content) {
    if (!content) return;
    var el = document.querySelector('meta[' + attr + '="' + val + '"]');
    if (el) {
      if (!el.dataset.arContent) el.dataset.arContent = el.getAttribute('content') || '';
      el.setAttribute('content', content);
    }
  }

  // capture the Arabic meta once, before any English is applied
  (function captureAr() {
    var t = document.querySelector('title');
    var d = document.querySelector('meta[name="description"]');
    AR_STORE[page] = { title: t ? t.textContent : '', desc: d ? d.getAttribute('content') : '' };
  })();

  function start() {
    apply(current());
    var btn = document.getElementById('langBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = current() === 'en' ? 'ar' : 'en';
        save(next);
        apply(next);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
