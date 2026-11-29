import type { LongFormContent } from "./types";

/**
 * Long-form content for the Dental Sealants & Fluoride service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const dentalSealantsFluorideContent: LongFormContent = {
  summary: {
    en: "Sealants and fluoride are two simple ways to protect teeth from decay. Sealants are a thin coating painted into the grooves of the back teeth, where decay often starts. Fluoride varnish strengthens enamel across all the teeth. Both are quick and painless, and need no drilling or injections.",
    ar: "السدادات والفلورايد طريقتان بسيطتان لحماية الأسنان من التسوس. السدادات طبقة رقيقة توضع في تجاويف الأضراس الخلفية حيث يبدأ التسوس غالباً، بينما يقوّي طلاء الفلورايد المينا في جميع الأسنان. كلاهما سريع ولا يسبب ألماً، ولا يحتاج إلى حفر أو حقن.",
  },
  facts: [
    {
      label: { en: "Time", ar: "المدة" },
      value: { en: "A few minutes per tooth", ar: "بضع دقائق لكل سن" },
    },
    {
      label: { en: "Best age for sealants", ar: "أفضل عمر للسدادات" },
      value: { en: "Soon after adult molars come through", ar: "بعد ظهور الأضراس الدائمة بفترة قصيرة" },
    },
    {
      label: { en: "Fluoride varnish", ar: "طلاء الفلورايد" },
      value: { en: "Usually every 3 to 6 months", ar: "عادةً كل ٣ إلى ٦ أشهر" },
    },
    {
      label: { en: "Needles or drilling", ar: "حقن أو حفر" },
      value: { en: "None", ar: "لا يوجد" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What sealants and fluoride are",
        ar: "ما هي السدادات والفلورايد",
      },
      body: {
        en: `**Fissure sealants** are a thin, tooth-coloured or clear coating painted onto the chewing surfaces of the back teeth. These surfaces have deep grooves, called fissures, that are often narrower than a single toothbrush bristle. Food and bacteria get trapped there, which is why so much decay in children starts on the back teeth. A sealant fills and covers those grooves, leaving a smooth surface that's easy to clean.

**Fluoride** is a natural mineral that makes tooth enamel stronger and more resistant to acid. It can also help repair very early decay before it turns into a cavity. Fluoride toothpaste gives you a daily dose. A professional fluoride varnish, painted on at the clinic, gives a higher concentration that stays on the teeth for a few hours and keeps working afterwards.

Used together, they protect teeth in two ways. Sealants block decay in the grooves, and fluoride strengthens the smooth surfaces and the spaces between teeth.

Both are quick and comfortable. For many children, they make a real difference to how many fillings they'll need growing up.`,
        ar: `**سدادات الشقوق** طبقة رقيقة بلون الأسنان أو شفافة توضع على أسطح المضغ في الأضراس الخلفية. تحتوي هذه الأسطح على تجاويف عميقة تُسمى الشقوق، وغالباً ما تكون أضيق من شعرة واحدة من شعيرات الفرشاة. يعلق فيها الطعام والبكتيريا، ولهذا يبدأ كثير من التسوس لدى الأطفال في الأضراس الخلفية. تملأ السدادة هذه التجاويف وتغطيها، فيبقى سطح ناعم يسهل تنظيفه.

**الفلورايد** معدن طبيعي يجعل مينا الأسنان أقوى وأكثر مقاومة للأحماض، ويمكن أن يساعد في إصلاح التسوس المبكر جداً قبل أن يتحول إلى تجويف. يمنحك معجون الأسنان بالفلورايد جرعة يومية، أما طلاء الفلورايد الاحترافي الذي يوضع في العيادة فيمنح تركيزاً أعلى يبقى على الأسنان لبضع ساعات ويستمر في العمل بعدها.

عند استخدامهما معاً، يحميان الأسنان بطريقتين: تمنع السدادات التسوس في التجاويف، ويقوّي الفلورايد الأسطح الملساء والمسافات بين الأسنان.

كلاهما سريع ومريح، ولدى كثير من الأطفال يصنعان فرقاً حقيقياً في عدد الحشوات التي سيحتاجونها أثناء نموهم.`,
      },
    },
    {
      heading: {
        en: "Why decay prevention matters",
        ar: "لماذا الوقاية من التسوس مهمة",
      },
      body: {
        en: `Tooth decay is one of the most common health problems in children and adults. Once a cavity forms, the tooth needs a filling, and every filling weakens the tooth a little. Over a lifetime, small fillings can turn into bigger ones, then crowns or root canals.

Preventing decay in the first place is the best way to avoid that cycle.

Signs that you or your child could benefit from extra protection:

- **Deep grooves on the back teeth:** visible as dark lines or stained pits
- **Early white spots:** chalky patches near the gum line, often the first sign of decay
- **Frequent snacking:** especially sugary or sticky foods and drinks
- **New fillings:** at recent check-ups
- **Dry mouth:** from medicines or health conditions, which reduces saliva's natural protection
- **Braces:** which make cleaning harder and raise the risk of white marks
- **Exposed roots:** from gum recession, which decay more easily than enamel

If any of these apply, ask about sealants or fluoride at your next [dental exam](/services/dental-exam).`,
        ar: `تسوس الأسنان من أكثر المشكلات الصحية شيوعاً لدى الأطفال والبالغين. وعندما يتكون تجويف تحتاج السن إلى حشوة، وكل حشوة تُضعف السن قليلاً. ومع مرور السنين قد تتحول الحشوات الصغيرة إلى أكبر، ثم إلى تيجان أو علاج للعصب.

منع التسوس من الأساس هو أفضل طريقة لتجنب هذه الدائرة.

علامات تدل على أنك أو طفلك قد تستفيدان من حماية إضافية:

- **تجاويف عميقة في الأضراس الخلفية:** تظهر كخطوط داكنة أو حفر مصطبغة
- **بقع بيضاء مبكرة:** بقع طباشيرية قرب خط اللثة، وغالباً ما تكون أول علامة على التسوس
- **كثرة الوجبات الخفيفة:** خاصة الأطعمة والمشروبات السكرية أو اللزجة
- **حشوات جديدة:** في الفحوصات الأخيرة
- **جفاف الفم:** بسبب الأدوية أو حالات صحية، مما يقلل الحماية الطبيعية للعاب
- **التقويم:** الذي يصعّب التنظيف ويزيد خطر البقع البيضاء
- **الجذور المكشوفة:** بسبب انحسار اللثة، وهي تتسوس أسهل من المينا

إذا انطبق أي من هذه عليك، فاسأل عن السدادات أو الفلورايد في [فحص الأسنان](/services/dental-exam) القادم.`,
      },
    },
    {
      heading: {
        en: "Who they're for, and the right age",
        ar: "لمن تناسب، والعمر المناسب",
      },
      body: {
        en: `**Sealants:**

- **Children around 6 to 7:** when the first adult molars come through. These teeth have to last a lifetime, and they're the most likely to decay in childhood.
- **Children around 11 to 13:** when the second adult molars come through.
- **Teens and adults:** sealants can also help adults with deep grooves and no decay, especially if they're prone to cavities.
- **Baby teeth:** occasionally sealed in children at high risk of decay.

Sealants work best when they're placed soon after the tooth comes through, before decay has a chance to start. They can only go on teeth without cavities. If a groove already has decay, it needs a small [tooth-colored filling](/services/tooth-colored-fillings) instead.

**Fluoride varnish:**

- **Children:** from when their first teeth appear, often every 3 to 6 months depending on their risk.
- **Teens with braces:** to help prevent white marks around brackets.
- **Adults at higher risk:** including people with dry mouth, exposed roots, frequent decay or [tooth sensitivity](/services/tooth-sensitivity-treatment).

We'll recommend what's useful based on your teeth and risk of decay, rather than a fixed rule. See [pediatric dentistry](/services/pediatric-dentistry) for more about children's care.`,
        ar: `**السدادات:**

- **الأطفال في عمر ٦ إلى ٧ سنوات تقريباً:** عند ظهور الأضراس الدائمة الأولى. يجب أن تدوم هذه الأضراس مدى الحياة، وهي الأكثر عرضة للتسوس في الطفولة.
- **الأطفال في عمر ١١ إلى ١٣ سنة تقريباً:** عند ظهور الأضراس الدائمة الثانية.
- **المراهقون والبالغون:** يمكن أن تفيد السدادات البالغين أيضاً إذا كانت لديهم تجاويف عميقة دون تسوس، خاصة إذا كانوا معرضين للتسوس.
- **الأسنان اللبنية:** تُوضع لها السدادات أحياناً لدى الأطفال الأكثر عرضة للتسوس.

تنجح السدادات أكثر عندما توضع بعد ظهور السن بفترة قصيرة، قبل أن تتاح للتسوس فرصة البدء. ولا يمكن وضعها إلا على أسنان خالية من التسوس. فإذا كان في التجويف تسوس، فيحتاج إلى [حشوة صغيرة بلون الأسنان](/services/tooth-colored-fillings) بدلاً من ذلك.

**طلاء الفلورايد:**

- **الأطفال:** منذ ظهور أسنانهم الأولى، غالباً كل ٣ إلى ٦ أشهر حسب درجة الخطورة.
- **المراهقون الذين يرتدون التقويم:** للمساعدة في منع البقع البيضاء حول الحاصرات.
- **البالغون الأكثر عرضة للتسوس:** بمن فيهم من يعانون من جفاف الفم أو الجذور المكشوفة أو التسوس المتكرر أو [حساسية الأسنان](/services/tooth-sensitivity-treatment).

سنوصي بما يفيدك بناءً على أسنانك ودرجة تعرضك للتسوس، وليس وفق قاعدة ثابتة. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry) لمعرفة المزيد عن رعاية الأطفال.`,
      },
    },
    {
      heading: {
        en: "Your prevention options",
        ar: "خيارات الوقاية",
      },
      body: {
        en: `**Resin sealants:** the most common type. A tooth-coloured or clear resin that bonds to the tooth and is hardened with a special light. Durable and long-lasting.

**Glass ionomer sealants:** a softer material that releases fluoride. Useful for teeth that are only partly through the gum, or when keeping the tooth completely dry is difficult, as with very young children. They may need replacing sooner.

**Fluoride varnish:** a sticky, quick-drying coating painted onto the teeth. It doesn't need trays and is safe for young children.

**High-fluoride toothpaste:** for adults and older teens at higher risk of decay, we may prescribe a stronger toothpaste to use at home.

**Fluoride mouthwash:** sometimes recommended for teens and adults, used at a different time from brushing.

**Diet and cleaning advice:** none of these work as well without good habits. We'll talk through snacks, drinks and brushing in a practical way.

We'll suggest the mix that fits you or your child, and explain what each one does.`,
        ar: `**السدادات الراتنجية:** النوع الأكثر شيوعاً. مادة راتنجية بلون الأسنان أو شفافة تلتصق بالسن وتتصلب بضوء خاص. متينة وتدوم طويلاً.

**سدادات الزجاج الأيونومري:** مادة أكثر ليونة تطلق الفلورايد. تفيد في الأسنان التي لم تظهر بالكامل من اللثة، أو عندما يصعب إبقاء السن جافة تماماً، كما هو الحال مع الأطفال الصغار جداً. وقد تحتاج إلى تغيير في وقت أقرب.

**طلاء الفلورايد:** طبقة لزجة سريعة الجفاف توضع على الأسنان. لا تحتاج إلى قوالب، وهي آمنة للأطفال الصغار.

**معجون أسنان عالي الفلورايد:** للبالغين والمراهقين الأكبر سناً الأكثر عرضة للتسوس، قد نصف معجوناً أقوى للاستخدام في المنزل.

**غسول الفم بالفلورايد:** يُوصى به أحياناً للمراهقين والبالغين، ويُستخدم في وقت مختلف عن وقت تنظيف الأسنان.

**نصائح حول الطعام والتنظيف:** لا تنجح أي من هذه الوسائل بالقدر نفسه دون عادات جيدة. وسنتحدث معك عن الوجبات الخفيفة والمشروبات والتنظيف بطريقة عملية.

سنقترح المزيج المناسب لك أو لطفلك، ونشرح فائدة كل منها.`,
      },
    },
    {
      heading: {
        en: "How it works at Zaytoon",
        ar: "الخطوات في زيتون",
      },
      body: {
        en: `**Sealants:**

- **Check:** we examine the tooth to make sure there's no decay. If needed, a [digital X-ray](/technology/digital-x-rays) helps confirm this.
- **Clean:** the grooves are cleaned and the tooth is kept dry with cotton rolls.
- **Prepare:** a mild solution is applied for a few seconds to help the sealant stick, then rinsed off.
- **Paint and set:** the sealant is painted into the grooves and hardened with a blue light.
- **Check the bite:** we make sure nothing feels high when your child bites down.

Each tooth takes only a few minutes. There's no drilling or injection, and children can eat normally straight away.

**Fluoride varnish:**

- **Dry the teeth:** a quick wipe with gauze or a gentle puff of air.
- **Paint it on:** the varnish is brushed onto the teeth in a minute or two. It sets quickly when it touches saliva.
- **Aftercare:** avoid hard or very hot food and drinks for a few hours, and don't brush until the evening, or the next morning if we say so.

Both can be done at a routine check-up or clean, so they don't usually need a separate visit.`,
        ar: `**السدادات:**

- **الفحص:** نفحص السن للتأكد من عدم وجود تسوس، وتساعد [الأشعة الرقمية](/technology/digital-x-rays) في تأكيد ذلك عند الحاجة.
- **التنظيف:** تُنظّف التجاويف وتُبقى السن جافة بلفائف القطن.
- **التحضير:** يوضع محلول خفيف لبضع ثوانٍ لمساعدة السدادة على الالتصاق، ثم يُشطف.
- **الوضع والتصليب:** توضع السدادة في التجاويف وتُصلّب بضوء أزرق.
- **فحص العضّة:** نتأكد من أن طفلك لا يشعر بأي ارتفاع عند الإطباق.

تستغرق كل سن بضع دقائق فقط. لا يوجد حفر أو حقن، ويستطيع الأطفال الأكل بشكل طبيعي مباشرة.

**طلاء الفلورايد:**

- **تجفيف الأسنان:** مسح سريع بالشاش أو نفخة هواء لطيفة.
- **وضع الطلاء:** يُدهن الطلاء على الأسنان خلال دقيقة أو دقيقتين، ويتصلب سريعاً عند ملامسة اللعاب.
- **بعد الطلاء:** تجنب الأطعمة الصلبة أو الساخنة جداً والمشروبات الساخنة لبضع ساعات، ولا تنظف الأسنان حتى المساء، أو حتى الصباح التالي إذا طلبنا ذلك.

يمكن إجراء الاثنين في الفحص الدوري أو جلسة التنظيف، فلا يحتاجان عادةً إلى زيارة منفصلة.`,
      },
    },
    {
      heading: {
        en: "Keeping teeth protected, and why Zaytoon",
        ar: "الحفاظ على حماية الأسنان، ولماذا زيتون",
      },
      body: {
        en: `Sealants can last for many years, but they can wear or chip, especially if your child chews ice or hard sweets. We check them at every [dental exam](/services/dental-exam) and top them up or replace them if needed. It's quick and painless.

Sealants and fluoride work best alongside good daily habits:

- Brush twice a day with fluoride toothpaste, especially last thing at night
- For children, use a smear of toothpaste under age three and a pea-sized amount from three
- Spit out after brushing, but don't rinse
- Help children brush until around age seven or eight
- Clean between the teeth, since sealants only protect the chewing surfaces
- Keep sweets and sugary drinks to mealtimes
- Come in for regular check-ups

Families choose Zaytoon for prevention because we'd rather stop decay than fill it. We explain each step to children in a friendly way, keep visits short, and only recommend what's useful for your child's teeth.

Is your child's first adult molar coming through, or are you prone to cavities? Book a check-up and ask us about sealants and fluoride.`,
        ar: `قد تدوم السدادات سنوات طويلة، لكنها قد تتآكل أو تتكسر، خاصة إذا كان طفلك يمضغ الثلج أو الحلوى الصلبة. نتحقق منها في كل [فحص للأسنان](/services/dental-exam)، ونجددها أو نستبدلها عند الحاجة. وهذا سريع ولا يسبب ألماً.

تنجح السدادات والفلورايد أكثر مع العادات اليومية الجيدة:

- نظّف أسنانك مرتين يومياً بمعجون يحتوي على الفلورايد، خاصة قبل النوم
- للأطفال، استخدم كمية صغيرة جداً من المعجون دون سن الثالثة، وكمية بحجم حبة البازلاء من عمر ثلاث سنوات
- ابصق بعد التنظيف دون أن تتمضمض
- ساعد الأطفال في التنظيف حتى عمر سبع أو ثماني سنوات تقريباً
- نظّف ما بين الأسنان، فالسدادات تحمي أسطح المضغ فقط
- اجعل الحلوى والمشروبات السكرية مع الوجبات الرئيسية
- التزم بالفحوصات الدورية

تختار العائلات زيتون للوقاية لأننا نفضّل منع التسوس على حشوه. نشرح كل خطوة للأطفال بطريقة ودية، ونحرص على أن تكون الزيارات قصيرة، ولا نوصي إلا بما يفيد أسنان طفلك.

هل بدأ ضرس طفلك الدائم الأول بالظهور، أو أنت معرض للتسوس؟ احجز فحصاً واسألنا عن السدادات والفلورايد.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Do sealants hurt?", ar: "هل وضع السدادات مؤلم؟" },
      answer: {
        en: "No. There's no drilling or injection. The tooth is cleaned, the sealant is painted on and hardened with a light, all in a few minutes.",
        ar: "لا. لا يوجد حفر ولا حقن. تُنظّف السن، وتوضع السدادة وتُصلّب بالضوء، وكل ذلك في بضع دقائق.",
      },
    },
    {
      question: { en: "How long do sealants last?", ar: "كم تدوم السدادات؟" },
      answer: {
        en: "They can last many years. We check them at each visit and repair or replace them if they wear or chip.",
        ar: "قد تدوم سنوات طويلة. نتحقق منها في كل زيارة، ونصلحها أو نستبدلها إذا تآكلت أو تكسرت.",
      },
    },
    {
      question: { en: "Is fluoride safe?", ar: "هل الفلورايد آمن؟" },
      answer: {
        en: "Yes, in the right amounts. The varnish we use is a small, measured dose. We'll also tell you how much toothpaste to use at home for each age.",
        ar: "نعم، بالكميات المناسبة. الطلاء الذي نستخدمه جرعة صغيرة ومحسوبة، وسنخبرك أيضاً بكمية المعجون المناسبة لكل عمر في المنزل.",
      },
    },
    {
      question: { en: "Can adults get sealants?", ar: "هل يمكن للبالغين وضع السدادات؟" },
      answer: {
        en: "Yes, if they have deep grooves without decay and are prone to cavities. We'll check whether they'd be useful for you.",
        ar: "نعم، إذا كانت لديهم تجاويف عميقة دون تسوس وكانوا معرضين للتسوس. وسنتحقق مما إذا كانت مفيدة لك.",
      },
    },
    {
      question: { en: "How much do sealants and fluoride cost?", ar: "كم تكلفة السدادات والفلورايد؟" },
      answer: {
        en: "It depends on how many teeth are treated. Ask our reception team, or we'll let you know at your check-up before we start.",
        ar: "تعتمد التكلفة على عدد الأسنان المعالجة. اسأل فريق الاستقبال، أو سنخبرك في الفحص قبل أن نبدأ.",
      },
    },
  ],
};
