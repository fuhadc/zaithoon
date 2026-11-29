import type { LongFormContent } from "./types";

/**
 * Long-form content for the Pediatric Dentistry service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const pediatricDentistryContent: LongFormContent = {
  summary: {
    en: "Pediatric dentistry is dental care for babies, children and young teens. We keep visits calm and friendly, and help your child build habits that protect their teeth for life. We recommend a first visit by your child's first birthday, or within six months of their first tooth.",
    ar: "طب أسنان الأطفال رعاية أسنان مخصصة للرضّع والأطفال والمراهقين الصغار. نحرص على أن تكون الزيارات هادئة وودية، ونساعد طفلك على بناء عادات تحمي أسنانه مدى الحياة. ننصح بأول زيارة قبل عيد ميلاد طفلك الأول، أو خلال ستة أشهر من ظهور أول سن.",
  },
  facts: [
    {
      label: { en: "First visit", ar: "أول زيارة" },
      value: { en: "By age 1", ar: "قبل عمر سنة" },
    },
    {
      label: { en: "Check-ups", ar: "الفحوصات" },
      value: { en: "Usually every 6 months", ar: "عادةً كل ٦ أشهر" },
    },
    {
      label: { en: "Visit length", ar: "مدة الزيارة" },
      value: { en: "About 30 to 60 minutes", ar: "نحو ٣٠ إلى ٦٠ دقيقة" },
    },
    {
      label: { en: "Includes", ar: "تشمل" },
      value: {
        en: "Check-ups, cleaning, fluoride, sealants, fillings",
        ar: "الفحص، التنظيف، الفلورايد، السدادات، الحشوات",
      },
    },
  ],
  sections: [
    {
      heading: {
        en: "Dental care made for children",
        ar: "رعاية أسنان مصممة للأطفال",
      },
      body: {
        en: `Children's teeth need a different kind of care from adults'. Baby teeth have thinner enamel, so decay can spread faster, and a child's mouth keeps changing as it grows. Their first few dental visits also shape how they feel about the dentist for a long time.

Baby teeth matter more than many parents expect. They help children chew and speak clearly, and they hold space for the adult teeth coming through underneath. A baby tooth lost early to decay can let the other teeth drift, which can lead to crowding later on.

At Zaytoon, our dentists see children from their first tooth through to their teens. We take things at your child's pace, and explain what we're doing in words they understand. We never rush a nervous child into treatment.

Parents are welcome in the room. For younger children, sitting on your lap is often the easiest way to start.`,
        ar: `تحتاج أسنان الأطفال إلى رعاية مختلفة عن أسنان البالغين. مينا الأسنان اللبنية أرق، لذا قد ينتشر التسوس فيها أسرع، كما أن فم الطفل يتغير باستمرار مع نموه. والزيارات الأولى لطبيب الأسنان تشكّل شعور الطفل تجاهه لفترة طويلة.

الأسنان اللبنية أهم مما يتوقعه كثير من الآباء. فهي تساعد الطفل على المضغ والنطق بوضوح، وتحفظ المساحة للأسنان الدائمة التي تنمو تحتها. وفقدان سن لبنية مبكراً بسبب التسوس قد يسمح للأسنان الأخرى بالتحرك، مما قد يؤدي إلى التزاحم لاحقاً.

في زيتون يرى أطباؤنا الأطفال منذ ظهور أول سن حتى سن المراهقة. نسير وفق وتيرة طفلك، ونشرح ما نفعله بكلمات يفهمها، ولا نستعجل الطفل القلق للعلاج أبداً.

يمكن للوالدين البقاء في الغرفة. وبالنسبة للأطفال الأصغر سناً، يكون الجلوس في حضن أحد الوالدين غالباً أسهل طريقة للبدء.`,
      },
    },
    {
      heading: {
        en: "Common problems, and signs to look for",
        ar: "المشكلات الشائعة، والعلامات التي يجب ملاحظتها",
      },
      body: {
        en: `These are the issues we see most often in children:

- **Tooth decay:** still the most common problem. It often starts between the back teeth or along the gum line, where brushing misses.
- **Bottle or night-feeding decay:** milk or juice left on the teeth overnight can cause decay on the upper front teeth in toddlers.
- **Thumb and dummy habits:** fine in the early years, but past around age four they can start to change how the teeth and jaws grow.
- **Bite and spacing problems:** crowding, crossbites or teeth coming in out of place.
- **Knocks and falls:** chipped or loosened front teeth are common as children become more active.
- **Sensitive or sore gums:** often during teething, or from not brushing near the gum line.

Signs to bring your child in:

- White, brown or dark spots on the teeth
- Your child complains of toothache or avoids chewing on one side
- Bleeding gums when brushing
- A baby tooth that has been knocked, changed colour or is loose too early
- Adult teeth coming in behind baby teeth that haven't fallen out

If your child has a facial swelling or a tooth knocked out, call us straight away. See [emergency dental care](/services/emergency-dental-care).`,
        ar: `هذه أكثر المشكلات التي نراها لدى الأطفال:

- **تسوس الأسنان:** ما زال المشكلة الأكثر شيوعاً، ويبدأ غالباً بين الأسنان الخلفية أو على طول خط اللثة، حيث لا تصل الفرشاة جيداً.
- **تسوس الرضاعة الليلية:** بقاء الحليب أو العصير على الأسنان طوال الليل قد يسبب تسوس الأسنان الأمامية العلوية لدى الأطفال الصغار.
- **مص الإبهام واللهاية:** لا بأس بهما في السنوات الأولى، لكن بعد عمر أربع سنوات تقريباً قد يبدآن في التأثير على نمو الأسنان والفكين.
- **مشكلات العضّة والمسافات:** تزاحم أو عضة متصالبة أو ظهور أسنان في غير مكانها.
- **الضربات والسقوط:** كسر الأسنان الأمامية أو تخلخلها شائع مع ازدياد نشاط الأطفال.
- **حساسية اللثة أو ألمها:** غالباً أثناء التسنين، أو بسبب عدم تنظيف الأسنان قرب اللثة.

علامات تستدعي إحضار طفلك:

- بقع بيضاء أو بنية أو داكنة على الأسنان
- يشتكي طفلك من ألم الأسنان أو يتجنب المضغ على جهة واحدة
- نزيف اللثة عند تنظيف الأسنان
- سن لبنية تعرضت لضربة، أو تغير لونها، أو تتخلخل مبكراً جداً
- ظهور أسنان دائمة خلف أسنان لبنية لم تسقط بعد

إذا كان لدى طفلك تورم في الوجه أو سقطت سنه بسبب إصابة، فاتصل بنا فوراً. اطلع على [علاج الأسنان الطارئ](/services/emergency-dental-care).`,
      },
    },
    {
      heading: {
        en: "The right age for each stage",
        ar: "العمر المناسب لكل مرحلة",
      },
      body: {
        en: `**Babies (first tooth to age 1):** the first visit is short and gentle. We look at your baby's mouth, check how the teeth are coming in and give you practical tips on brushing, feeding and teething.

**Toddlers (1 to 3):** regular check-ups help your child get used to the dentist before they ever need treatment. We look for early signs of decay and talk about habits like bottles at night.

**Young children (3 to 6):** most baby teeth are in. We focus on keeping them healthy with cleaning, fluoride and checking the spaces between the back teeth.

**School age (6 to 12):** adult teeth start coming through. The first adult molars appear around age six, and [dental sealants](/services/dental-sealants-fluoride) on these teeth are one of the best ways to protect them. Around age seven we also check how the bite is developing, and if needed, talk about [early orthodontic treatment](/services/early-orthodontic-treatment).

**Teens:** most adult teeth are in. We help with cleaning around braces if your child has them, sports mouthguards, and wisdom tooth checks later on.

Every child is different, and we'll suggest how often your child should come in based on their own risk of decay.`,
        ar: `**الرضّع (من أول سن حتى عمر سنة):** تكون الزيارة الأولى قصيرة ولطيفة. نفحص فم طفلك، ونتحقق من طريقة ظهور الأسنان، ونقدم لك نصائح عملية حول التنظيف والرضاعة والتسنين.

**الأطفال الصغار (من ١ إلى ٣ سنوات):** تساعد الفحوصات الدورية طفلك على الاعتياد على طبيب الأسنان قبل أن يحتاج إلى أي علاج. نبحث عن العلامات المبكرة للتسوس ونتحدث عن عادات مثل الرضاعة الليلية بالزجاجة.

**الأطفال من ٣ إلى ٦ سنوات:** تكون معظم الأسنان اللبنية قد ظهرت. نركز على الحفاظ عليها بالتنظيف والفلورايد وفحص المسافات بين الأسنان الخلفية.

**سن المدرسة (من ٦ إلى ١٢ سنة):** تبدأ الأسنان الدائمة بالظهور. تظهر الأضراس الدائمة الأولى في عمر ست سنوات تقريباً، و[سدادات الأسنان](/services/dental-sealants-fluoride) على هذه الأضراس من أفضل طرق حمايتها. وفي عمر سبع سنوات تقريباً نتحقق أيضاً من تطور العضّة، ونتحدث عند الحاجة عن [علاج التقويم المبكر](/services/early-orthodontic-treatment).

**المراهقون:** تكون معظم الأسنان الدائمة قد ظهرت. نساعد في التنظيف حول التقويم إذا كان طفلك يرتديه، وواقيات الفم الرياضية، وفحص أضراس العقل لاحقاً.

كل طفل مختلف، وسنقترح عدد مرات زيارة طفلك بناءً على درجة تعرضه للتسوس.`,
      },
    },
    {
      heading: {
        en: "Treatments we offer for children",
        ar: "العلاجات التي نقدمها للأطفال",
      },
      body: {
        en: `Most children's visits are about prevention, with treatment only when it's needed.

**Check-ups and cleaning:** a gentle look at the teeth and gums, a polish, and advice for you and your child.

**Fluoride:** a varnish painted onto the teeth to strengthen the enamel and help stop early decay from getting worse.

**Fissure sealants:** a thin protective coating over the grooves of the back teeth, where decay often starts. Quick and painless.

**Fillings:** we use [tooth-colored fillings](/services/tooth-colored-fillings) for small cavities, and numb the tooth gently when needed.

**Baby tooth nerve treatment and crowns:** for a baby tooth with deep decay, a small nerve treatment and a protective crown can keep it in place until it's ready to fall out naturally.

**Space maintainers:** if a baby tooth is lost early, a small appliance can hold the gap open for the adult tooth.

**Extractions:** only when a tooth can't be saved, or when a baby tooth is blocking an adult tooth.

**Mouthguards:** for children who play contact sports.

We'll always explain what we recommend and why, and talk you through options before starting.`,
        ar: `تتمحور معظم زيارات الأطفال حول الوقاية، ولا نلجأ إلى العلاج إلا عند الحاجة.

**الفحص والتنظيف:** نظرة لطيفة على الأسنان واللثة، وتلميع، ونصائح لك ولطفلك.

**الفلورايد:** طلاء يوضع على الأسنان لتقوية المينا والمساعدة في إيقاف التسوس المبكر قبل أن يتفاقم.

**سدادات الشقوق:** طبقة واقية رقيقة تغطي تجاويف الأضراس الخلفية، حيث يبدأ التسوس غالباً. سريعة ولا تسبب أي ألم.

**الحشوات:** نستخدم [الحشوات بلون الأسنان](/services/tooth-colored-fillings) للتجاويف الصغيرة، ونخدّر السن بلطف عند الحاجة.

**علاج عصب السن اللبنية وتيجانها:** للسن اللبنية المصابة بتسوس عميق، يمكن لعلاج بسيط للعصب وتاج واقٍ أن يحافظا عليها حتى تسقط طبيعياً.

**حافظات المسافة:** إذا فُقدت سن لبنية مبكراً، يمكن لجهاز صغير أن يحفظ الفراغ للسن الدائمة.

**الخلع:** فقط عندما لا يمكن إنقاذ السن، أو عندما تعيق سن لبنية ظهور سن دائمة.

**واقيات الفم:** للأطفال الذين يمارسون رياضات فيها احتكاك.

سنشرح لك دائماً ما نوصي به وسببه، ونراجع معك الخيارات قبل البدء.`,
      },
    },
    {
      heading: {
        en: "What a visit at Zaytoon looks like",
        ar: "كيف تبدو الزيارة في زيتون",
      },
      body: {
        en: `We keep children's visits relaxed and predictable. Here's what usually happens:

- **Hello first:** we take a few minutes to say hello and let your child look around. For first visits, we might just count teeth and let them ride up and down in the chair.
- **Tell, show, do:** before using any tool, we tell your child what it is, show them how it works, and then use it. No surprises.
- **Gentle check:** we look at the teeth, gums and bite. [Digital X-rays](/technology/digital-x-rays) are only taken when they're needed, using a low dose.
- **Clean and protect:** a polish, and fluoride or sealants if recommended.
- **Talk with you:** we go over what we found, show you any areas to focus on when brushing, and agree on the next visit.

If treatment is needed, we'll usually book it for a separate visit, so your child isn't overwhelmed. Morning appointments often work best for younger children, when they're fresh.

A visit typically takes 30 to 60 minutes. If your child is very anxious, tell us when you book, and we'll plan a gentler introduction.`,
        ar: `نحرص على أن تكون زيارات الأطفال مريحة ومتوقعة. هذا ما يحدث عادةً:

- **التعارف أولاً:** نأخذ بضع دقائق للترحيب بطفلك وتركه يستكشف المكان. وفي الزيارة الأولى قد نكتفي بعدّ أسنانه وتركه يصعد وينزل بالكرسي.
- **نخبره، نريه، ثم نفعل:** قبل استخدام أي أداة نخبر طفلك ما هي، ونريه كيف تعمل، ثم نستخدمها. لا مفاجآت.
- **فحص لطيف:** نفحص الأسنان واللثة والعضّة. ولا نلتقط [صور الأشعة الرقمية](/technology/digital-x-rays) إلا عند الحاجة، وبجرعة منخفضة.
- **التنظيف والحماية:** تلميع، ثم فلورايد أو سدادات إذا أوصينا بها.
- **الحديث معك:** نراجع ما وجدناه، ونريك المناطق التي تحتاج إلى اهتمام أكبر عند التنظيف، ونتفق على الزيارة التالية.

إذا احتاج طفلك إلى علاج، فنحجزه عادةً في زيارة منفصلة حتى لا يشعر بالضغط. وغالباً ما تناسب المواعيد الصباحية الأطفال الأصغر سناً، حين يكونون في كامل نشاطهم.

تستغرق الزيارة عادةً من ٣٠ إلى ٦٠ دقيقة. وإذا كان طفلك قلقاً جداً، فأخبرنا عند الحجز وسنخطط لبداية ألطف.`,
      },
    },
    {
      heading: {
        en: "Healthy habits at home, and why Zaytoon",
        ar: "عادات صحية في المنزل، ولماذا زيتون",
      },
      body: {
        en: `What happens at home matters most. A few habits make a big difference:

- **Start early:** wipe your baby's gums, and brush as soon as the first tooth appears
- **Use the right toothpaste:** a smear of fluoride toothpaste for under-threes, and a pea-sized amount from age three
- **Help with brushing:** most children need an adult to brush or check their teeth until around age seven or eight
- **Brush twice a day:** last thing at night is the most important time
- **Watch sugary snacks and drinks:** keep them to mealtimes, and give water between meals
- **No bottles in bed:** if your child needs a bottle to sleep, fill it with water
- **Make it fun:** a two-minute song or timer helps

Try not to pass on your own worries about the dentist. Words like "hurt" or "needle" can make children anxious before they arrive. Let us explain things in our own child-friendly way.

Families choose Zaytoon because we take our time with children. Visits are calm, parents are part of every step, and we focus on preventing problems so treatment stays the exception.

Ready for your child's first visit, or due a check-up? Book an appointment and we'll make it a good one.`,
        ar: `ما يحدث في المنزل هو الأهم. بعض العادات تصنع فرقاً كبيراً:

- **ابدأ مبكراً:** امسح لثة طفلك الرضيع، وابدأ التنظيف بالفرشاة فور ظهور أول سن
- **استخدم المعجون المناسب:** كمية صغيرة جداً من معجون بالفلورايد لمن هم دون الثالثة، وكمية بحجم حبة البازلاء من عمر ثلاث سنوات
- **ساعد في التنظيف:** يحتاج معظم الأطفال إلى شخص بالغ ينظف أسنانهم أو يتحقق منها حتى عمر سبع أو ثماني سنوات تقريباً
- **نظّف مرتين يومياً:** قبل النوم هو الوقت الأهم
- **انتبه للوجبات الخفيفة والمشروبات السكرية:** اجعلها مع الوجبات، وقدّم الماء بينها
- **لا زجاجات في السرير:** إذا كان طفلك يحتاج إلى زجاجة لينام، فاملأها بالماء
- **اجعلها ممتعة:** أغنية أو مؤقت لمدة دقيقتين يساعد كثيراً

حاول ألا تنقل مخاوفك من طبيب الأسنان إلى طفلك. كلمات مثل "ألم" أو "إبرة" قد تجعل الأطفال قلقين قبل وصولهم. دعنا نشرح الأمور بطريقتنا الملائمة للأطفال.

تختار العائلات زيتون لأننا نمنح الأطفال وقتهم. الزيارات هادئة، والوالدان جزء من كل خطوة، ونركز على الوقاية حتى يبقى العلاج استثناءً.

مستعد لأول زيارة لطفلك، أو حان موعد الفحص؟ احجز موعدك وسنجعلها تجربة جيدة.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "When should my child first see a dentist?", ar: "متى يجب أن يزور طفلي طبيب الأسنان لأول مرة؟" },
      answer: {
        en: "By their first birthday, or within six months of the first tooth appearing. Early visits are short and help your child get comfortable before any treatment is needed.",
        ar: "قبل عيد ميلاده الأول، أو خلال ستة أشهر من ظهور أول سن. تكون الزيارات المبكرة قصيرة، وتساعد طفلك على الاعتياد قبل أن يحتاج إلى أي علاج.",
      },
    },
    {
      question: { en: "Do baby teeth really need fillings?", ar: "هل تحتاج الأسنان اللبنية فعلاً إلى حشوات؟" },
      answer: {
        en: "Often, yes. Baby teeth hold space for adult teeth and some stay until age 11 or 12. Untreated decay can cause pain and infection, and can affect the adult tooth underneath.",
        ar: "غالباً نعم. تحفظ الأسنان اللبنية المساحة للأسنان الدائمة، ويبقى بعضها حتى عمر ١١ أو ١٢ سنة. والتسوس غير المعالج قد يسبب ألماً وعدوى، وقد يؤثر على السن الدائمة تحته.",
      },
    },
    {
      question: { en: "Can I stay with my child during the visit?", ar: "هل يمكنني البقاء مع طفلي أثناء الزيارة؟" },
      answer: {
        en: "Yes, parents are welcome. Younger children often sit on a parent's lap for their first few check-ups.",
        ar: "نعم، يمكن للوالدين البقاء. وغالباً ما يجلس الأطفال الأصغر سناً في حضن أحد الوالدين خلال فحوصاتهم الأولى.",
      },
    },
    {
      question: { en: "Is fluoride safe for children?", ar: "هل الفلورايد آمن للأطفال؟" },
      answer: {
        en: "Yes, in the right amounts. The fluoride varnish we use is a small, measured amount, and we'll tell you how much toothpaste to use at home for your child's age.",
        ar: "نعم، بالكميات المناسبة. طلاء الفلورايد الذي نستخدمه كمية صغيرة ومحسوبة، وسنخبرك بكمية المعجون المناسبة لعمر طفلك في المنزل.",
      },
    },
    {
      question: { en: "What if my child is scared of the dentist?", ar: "ماذا لو كان طفلي يخاف من طبيب الأسنان؟" },
      answer: {
        en: "Tell us when you book. We'll go slowly, explain everything first, and keep the first visit short. Many nervous children grow comfortable after a couple of easy visits.",
        ar: "أخبرنا عند الحجز. سنتمهل، ونشرح كل شيء أولاً، ونجعل الزيارة الأولى قصيرة. كثير من الأطفال القلقين يعتادون بعد زيارتين سهلتين.",
      },
    },
  ],
};
