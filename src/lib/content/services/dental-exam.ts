import type { LongFormContent } from "./types";

/**
 * Long-form content for the Dental Exam service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const dentalExamContent: LongFormContent = {
  summary: {
    en: "A dental exam is a full check of your teeth, gums, bite and mouth. It's how we catch decay, gum disease and other problems early, when they're simpler to treat. Most people need one every 6 months, and a visit usually takes about 30 to 45 minutes.",
    ar: "فحص الأسنان فحص شامل لأسنانك ولثتك وعضتك وفمك. ومن خلاله نكتشف التسوس وأمراض اللثة والمشكلات الأخرى مبكراً، حين يكون علاجها أبسط. يحتاج معظم الناس إليه كل ٦ أشهر، وتستغرق الزيارة عادةً نحو ٣٠ إلى ٤٥ دقيقة.",
  },
  facts: [
    {
      label: { en: "How often", ar: "عدد المرات" },
      value: { en: "Usually every 6 months", ar: "عادةً كل ٦ أشهر" },
    },
    {
      label: { en: "Visit length", ar: "مدة الزيارة" },
      value: { en: "About 30 to 45 minutes", ar: "نحو ٣٠ إلى ٤٥ دقيقة" },
    },
    {
      label: { en: "X-rays", ar: "الأشعة" },
      value: { en: "Digital, only when needed", ar: "رقمية، عند الحاجة فقط" },
    },
    {
      label: { en: "Includes", ar: "يشمل" },
      value: { en: "Teeth, gums, bite and soft tissue check", ar: "فحص الأسنان واللثة والعضّة والأنسجة الرخوة" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What a dental exam is",
        ar: "ما هو فحص الأسنان",
      },
      body: {
        en: `A dental exam, or check-up, is a careful look at your whole mouth. Most dental problems start small and painless. A tiny cavity between two teeth or the early stage of gum disease rarely hurts, so you can't rely on pain to tell you something's wrong.

Regular exams let us spot these problems while they're still simple. A small filling today is far easier than a root canal or extraction later.

An exam isn't only about teeth. We also check your gums, your bite, your jaw joints and the soft tissues of your mouth, including your tongue, cheeks and the floor of your mouth. Changes in these areas can be early signs of other health issues, so they're worth looking at.

At Zaytoon, our dentists take the time to explain what they see. You'll leave knowing whether anything needs treatment, and what you can do at home to keep things healthy.`,
        ar: `فحص الأسنان، أو الفحص الدوري، نظرة دقيقة على فمك بالكامل. تبدأ معظم مشكلات الأسنان صغيرة وغير مؤلمة. فالتسوس الصغير بين سنين أو المرحلة المبكرة من أمراض اللثة نادراً ما يسبب ألماً، لذا لا يمكنك الاعتماد على الألم لتعرف أن هناك مشكلة.

تتيح لنا الفحوصات المنتظمة اكتشاف هذه المشكلات وهي ما زالت بسيطة. فالحشوة الصغيرة اليوم أسهل بكثير من علاج العصب أو الخلع لاحقاً.

الفحص لا يقتصر على الأسنان. فنحن نفحص أيضاً لثتك وعضتك ومفاصل فكك والأنسجة الرخوة في فمك، بما فيها اللسان والخدان وقاع الفم. فالتغيرات في هذه المناطق قد تكون علامات مبكرة لمشكلات صحية أخرى، ولذلك تستحق الفحص.

في زيتون يأخذ أطباؤنا وقتهم لشرح ما يرونه. وستغادر وأنت تعرف ما إذا كان أي شيء يحتاج إلى علاج، وما يمكنك فعله في المنزل للحفاظ على صحة فمك.`,
      },
    },
    {
      heading: {
        en: "What we check, and signs to mention",
        ar: "ما الذي نفحصه، والعلامات التي يجب ذكرها",
      },
      body: {
        en: `At a full exam, we look at:

- **Teeth:** decay, cracks, worn areas and the condition of fillings and crowns
- **Gums:** bleeding, swelling, recession and the depth of the space between gums and teeth
- **Bite:** how your teeth meet, and signs of grinding or clenching
- **Jaw joints:** clicking, pain or limited opening
- **Soft tissues:** your tongue, cheeks, lips, palate and throat, for any unusual patches or lumps
- **Existing dental work:** implants, bridges, dentures and retainers
- **Wisdom teeth:** their position and whether they're causing problems

Tell us if you've noticed:

- Pain or sensitivity to hot, cold or sweet
- Bleeding gums when brushing
- Bad breath or a bad taste that doesn't go away
- A sore, lump or patch in your mouth that hasn't healed in two weeks
- Clicking or pain in your jaw
- Waking with headaches or a sore jaw, which can be signs of grinding
- Changes in your health or medicines

Some medicines and conditions affect your mouth, so it helps us to know about them.`,
        ar: `في الفحص الشامل نفحص:

- **الأسنان:** التسوس والشروخ والمناطق المتآكلة وحالة الحشوات والتيجان
- **اللثة:** النزيف والانتفاخ والانحسار وعمق المسافة بين اللثة والأسنان
- **العضّة:** طريقة التقاء أسنانك، وعلامات الصرير أو الضغط على الأسنان
- **مفاصل الفك:** الطقطقة أو الألم أو محدودية فتح الفم
- **الأنسجة الرخوة:** اللسان والخدان والشفتان وسقف الفم والحلق، بحثاً عن أي بقع أو كتل غير طبيعية
- **العلاجات الحالية:** الزرعات والجسور وأطقم الأسنان والمثبتات
- **أضراس العقل:** موضعها وما إذا كانت تسبب مشكلات

أخبرنا إذا لاحظت:

- ألماً أو حساسية تجاه الساخن أو البارد أو الحلو
- نزيف اللثة عند تنظيف الأسنان
- رائحة أو طعماً سيئاً في الفم لا يزول
- قرحة أو كتلة أو بقعة في فمك لم تلتئم خلال أسبوعين
- طقطقة أو ألماً في فكك
- الاستيقاظ مع صداع أو ألم في الفك، وهي علامات قد تدل على الصرير
- تغيرات في صحتك أو أدويتك

بعض الأدوية والحالات الصحية تؤثر على الفم، لذا يفيدنا أن نعرف عنها.`,
      },
    },
    {
      heading: {
        en: "Who needs exams, and how often",
        ar: "من يحتاج إلى الفحص، وكم مرة",
      },
      body: {
        en: `Everyone benefits from regular dental exams, from toddlers to older adults, even people with no natural teeth.

**Children:** from their first birthday, usually every 6 months. Early visits help children get comfortable and let us catch problems in growing teeth. See [pediatric dentistry](/services/pediatric-dentistry).

**Teens:** every 6 months, with extra attention to cleaning around braces, wisdom teeth and sports mouthguards.

**Adults with healthy mouths:** usually every 6 months. Some people with very low risk may be fine with longer gaps, and we'll tell you if that applies.

**People at higher risk:** more frequent visits may help if you have gum disease, a lot of fillings, a dry mouth, diabetes, or you smoke.

**During pregnancy:** hormone changes can affect your gums. A check-up during pregnancy is safe and helpful.

**People with dentures:** you still need check-ups, usually yearly, to check your gums, the fit of your denture and the soft tissues of your mouth. See [dentures](/services/dentures).

We'll recommend an interval based on your own mouth and risk, rather than a one-size-fits-all rule.`,
        ar: `يستفيد الجميع من فحوصات الأسنان المنتظمة، من الأطفال الصغار إلى كبار السن، وحتى من ليست لديهم أسنان طبيعية.

**الأطفال:** من عيد ميلادهم الأول، عادةً كل ٦ أشهر. تساعد الزيارات المبكرة الأطفال على الاعتياد، وتتيح لنا اكتشاف المشكلات في الأسنان النامية. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry).

**المراهقون:** كل ٦ أشهر، مع اهتمام إضافي بالتنظيف حول التقويم وأضراس العقل وواقيات الفم الرياضية.

**البالغون أصحاب الأفواه السليمة:** عادةً كل ٦ أشهر. وقد يكفي بعض الأشخاص منخفضي الخطورة فترات أطول، وسنخبرك إن كان ذلك ينطبق عليك.

**الأكثر عرضة للمشكلات:** قد تفيد الزيارات الأكثر تكراراً إذا كنت تعاني من أمراض اللثة، أو لديك حشوات كثيرة، أو جفاف في الفم، أو السكري، أو كنت مدخناً.

**أثناء الحمل:** قد تؤثر التغيرات الهرمونية على اللثة، والفحص أثناء الحمل آمن ومفيد.

**من يرتدون أطقم الأسنان:** ما زلت تحتاج إلى الفحص، عادةً سنوياً، للتحقق من لثتك وملاءمة طقمك والأنسجة الرخوة في فمك. اطلع على [أطقم الأسنان](/services/dentures).

سنوصي بالفترة المناسبة بناءً على حالة فمك ودرجة الخطورة لديك، وليس وفق قاعدة واحدة للجميع.`,
      },
    },
    {
      heading: {
        en: "What can be part of your visit",
        ar: "ما الذي قد تشمله زيارتك",
      },
      body: {
        en: `Depending on your needs, an exam visit can include:

**Full exam:** the check of teeth, gums, bite and soft tissues described above.

**Digital X-rays:** small [digital X-rays](/technology/digital-x-rays) show decay between teeth, under fillings and below the gum, plus the bone around your teeth. We only take them when they're needed, and digital X-rays use a lower dose than older film.

**Gum measurements:** we gently measure the space around your teeth to check gum health.

**Clean:** many people combine their exam with a [scale and polish](/services/teeth-scaling-polishing).

**Fluoride or sealants:** especially for children and adults at higher risk of decay. See [dental sealants and fluoride](/services/dental-sealants-fluoride).

**3D scan:** in some cases, a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner) gives a detailed record of your teeth, useful for tracking wear or planning treatment.

**Advice:** brushing, cleaning between teeth, diet and habits like grinding or smoking.

If we find anything that needs treatment, we'll explain the options and costs, and you can decide when to go ahead.`,
        ar: `بحسب احتياجاتك، قد تشمل زيارة الفحص:

**الفحص الشامل:** فحص الأسنان واللثة والعضّة والأنسجة الرخوة كما ذكرنا.

**الأشعة الرقمية:** تُظهر [صور الأشعة الرقمية](/technology/digital-x-rays) الصغيرة التسوس بين الأسنان وتحت الحشوات وتحت اللثة، والعظم حول أسنانك. ولا نلتقطها إلا عند الحاجة، والأشعة الرقمية تستخدم جرعة أقل من الأفلام القديمة.

**قياسات اللثة:** نقيس بلطف المسافة حول أسنانك للتحقق من صحة اللثة.

**التنظيف:** يجمع كثيرون بين الفحص و[تنظيف الجير والتلميع](/services/teeth-scaling-polishing).

**الفلورايد أو السدادات:** خاصة للأطفال والبالغين الأكثر عرضة للتسوس. اطلع على [سدادات الأسنان والفلورايد](/services/dental-sealants-fluoride).

**المسح ثلاثي الأبعاد:** في بعض الحالات يقدم مسح بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) سجلاً مفصلاً لأسنانك، يفيد في متابعة التآكل أو التخطيط للعلاج.

**النصائح:** حول التنظيف بالفرشاة وما بين الأسنان والنظام الغذائي وعادات مثل الصرير أو التدخين.

إذا وجدنا أي شيء يحتاج إلى علاج، فسنشرح لك الخيارات والتكلفة، وتقرر أنت متى تمضي فيه.`,
      },
    },
    {
      heading: {
        en: "How an exam works at Zaytoon",
        ar: "خطوات الفحص في زيتون",
      },
      body: {
        en: `Here's what a typical visit looks like:

- **Your history:** we ask about your health, any medicines and anything you've noticed in your mouth. On your first visit, this takes a little longer.
- **Exam:** we check your teeth, gums, bite, jaw and soft tissues, using a small mirror and light.
- **X-rays if needed:** usually every year or two for adults, depending on your risk, and more often if we're investigating a problem.
- **Gum check:** quick measurements around the teeth where needed.
- **Talk it through:** we show you what we've found, using X-rays or photos on screen, and explain what's healthy and what needs attention.
- **Your plan:** if treatment is needed, we explain the options, how urgent each one is and the cost. Nothing is done without your agreement.
- **Next visit:** we agree on when you should come back.

The exam itself usually takes 30 to 45 minutes. If you're combining it with a clean, allow about an hour.

If you're nervous about the dentist, tell us when you book. We'll take things at your pace and explain everything before we do it.`,
        ar: `هكذا تبدو الزيارة المعتادة:

- **تاريخك الصحي:** نسألك عن صحتك وأي أدوية تتناولها وأي شيء لاحظته في فمك. ويستغرق ذلك وقتاً أطول قليلاً في زيارتك الأولى.
- **الفحص:** نفحص أسنانك ولثتك وعضتك وفكك والأنسجة الرخوة، باستخدام مرآة صغيرة وإضاءة.
- **الأشعة عند الحاجة:** عادةً كل سنة أو سنتين للبالغين حسب درجة الخطورة، وأكثر من ذلك إذا كنا نبحث في مشكلة معينة.
- **فحص اللثة:** قياسات سريعة حول الأسنان عند الحاجة.
- **الشرح:** نريك ما وجدناه باستخدام صور الأشعة أو الصور على الشاشة، ونوضح ما هو سليم وما يحتاج إلى اهتمام.
- **خطتك:** إذا احتجت إلى علاج، نشرح الخيارات ومدى إلحاح كل منها والتكلفة. ولا نقوم بأي شيء دون موافقتك.
- **الزيارة التالية:** نتفق على موعد عودتك.

يستغرق الفحص نفسه عادةً من ٣٠ إلى ٤٥ دقيقة. وإذا كنت ستجمعه مع التنظيف، فخصص نحو ساعة.

إذا كنت قلقاً من طبيب الأسنان، فأخبرنا عند الحجز. سنسير وفق وتيرتك ونشرح كل شيء قبل القيام به.`,
      },
    },
    {
      heading: {
        en: "Between visits, and why patients choose Zaytoon",
        ar: "بين الزيارات، ولماذا يختارنا المرضى",
      },
      body: {
        en: `What you do every day matters more than any single visit. A few habits keep your mouth healthy between exams:

- Brush twice a day for two minutes with a fluoride toothpaste
- Clean between your teeth once a day with floss or interdental brushes
- Spit out after brushing, but don't rinse, so the fluoride keeps working
- Keep sugary snacks and drinks to mealtimes
- Drink water between meals
- If you smoke, try to stop. It affects your gums, healing and your risk of mouth cancer
- Wear a mouthguard for contact sports, and a [night guard](/services/night-guards) if you grind

Don't wait for your next check-up if something changes. Pain, swelling, a broken tooth or a sore that won't heal are all reasons to call us sooner.

Patients choose Zaytoon for check-ups because we explain what we see in plain language and never push treatment you don't need. We'd rather keep your mouth healthy than fix problems later.

Due a check-up? Book your dental exam and we'll make sure everything's on track.`,
        ar: `ما تفعله كل يوم أهم من أي زيارة منفردة. بعض العادات تحافظ على صحة فمك بين الفحوصات:

- نظّف أسنانك مرتين يومياً لمدة دقيقتين بمعجون يحتوي على الفلورايد
- نظّف ما بين أسنانك مرة يومياً بالخيط أو فرشاة ما بين الأسنان
- ابصق بعد التنظيف دون أن تتمضمض، حتى يستمر الفلورايد في عمله
- اجعل الوجبات الخفيفة والمشروبات السكرية مع الوجبات الرئيسية
- اشرب الماء بين الوجبات
- إذا كنت تدخن، فحاول التوقف، فالتدخين يؤثر على لثتك وعلى الشفاء ويزيد خطر سرطان الفم
- ارتدِ واقي الفم في الرياضات التي فيها احتكاك، و[واقي الأسنان الليلي](/services/night-guards) إذا كنت تصر على أسنانك

لا تنتظر موعد فحصك التالي إذا تغير شيء. الألم أو التورم أو السن المكسورة أو القرحة التي لا تلتئم كلها أسباب للاتصال بنا في وقت أقرب.

يختار المرضى زيتون للفحوصات لأننا نشرح ما نراه بلغة بسيطة، ولا نضغط عليك أبداً لعلاج لا تحتاجه. فنحن نفضّل الحفاظ على صحة فمك على علاج المشكلات لاحقاً.

حان موعد فحصك؟ احجز فحص الأسنان وسنتأكد من أن كل شيء على ما يرام.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "How often should I have a dental exam?", ar: "كم مرة يجب أن أخضع لفحص الأسنان؟" },
      answer: {
        en: "Most people benefit from an exam every 6 months. Some people need them more often, and some less. We'll recommend an interval based on your own risk.",
        ar: "يستفيد معظم الناس من الفحص كل ٦ أشهر. يحتاج بعضهم إليه أكثر، وبعضهم أقل، وسنوصي بالفترة المناسبة بناءً على درجة الخطورة لديك.",
      },
    },
    {
      question: { en: "Do I need X-rays every time?", ar: "هل أحتاج إلى أشعة في كل مرة؟" },
      answer: {
        en: "No. We only take X-rays when they're needed, usually every year or two for adults with healthy teeth. Digital X-rays use a low dose.",
        ar: "لا. لا نلتقط الأشعة إلا عند الحاجة، عادةً كل سنة أو سنتين للبالغين أصحاب الأسنان السليمة. والأشعة الرقمية تستخدم جرعة منخفضة.",
      },
    },
    {
      question: { en: "Why do I need a check-up if nothing hurts?", ar: "لماذا أحتاج إلى فحص إذا لم يكن هناك ألم؟" },
      answer: {
        en: "Most dental problems don't hurt until they're advanced. Catching them early usually means simpler treatment.",
        ar: "معظم مشكلات الأسنان لا تسبب ألماً حتى تتقدم. واكتشافها مبكراً يعني عادةً علاجاً أبسط.",
      },
    },
    {
      question: { en: "Is a check-up safe during pregnancy?", ar: "هل الفحص آمن أثناء الحمل؟" },
      answer: {
        en: "Yes. Check-ups and cleans are safe and helpful during pregnancy. Let us know you're pregnant so we can plan any X-rays or treatment carefully.",
        ar: "نعم. الفحص والتنظيف آمنان ومفيدان أثناء الحمل. أخبرينا بحملك حتى نخطط لأي أشعة أو علاج بعناية.",
      },
    },
    {
      question: { en: "How much does a dental exam cost?", ar: "كم تكلفة فحص الأسنان؟" },
      answer: {
        en: "Contact our reception team for the current price. If you need X-rays or other treatment, we'll explain the cost before going ahead.",
        ar: "تواصل مع فريق الاستقبال لمعرفة السعر الحالي. وإذا احتجت إلى أشعة أو علاج آخر، فسنوضح لك التكلفة قبل المضي فيه.",
      },
    },
  ],
};
