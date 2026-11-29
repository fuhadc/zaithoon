import type { LongFormContent } from "./types";

/**
 * Long-form content for the Early Orthodontic Treatment service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const earlyOrthodonticTreatmentContent: LongFormContent = {
  summary: {
    en: "Early orthodontic treatment is a short first phase of treatment for children, usually between ages 7 and 10, while the jaws are still growing. It's used to correct certain problems that are easier to fix young, like a narrow upper jaw or a crossbite. Most children don't need it, and our orthodontist, Dr. Nishad Methar, will only recommend it when it will really help.",
    ar: "علاج التقويم المبكر مرحلة أولى قصيرة من العلاج للأطفال، عادةً بين عمر ٧ و١٠ سنوات، أثناء نمو الفكين. يُستخدم لتصحيح بعض المشكلات التي يسهل علاجها في الصغر، مثل ضيق الفك العلوي أو العضّة المتصالبة. معظم الأطفال لا يحتاجون إليه، ولن يوصي به أخصائي التقويم لدينا د. نشاد ميثار إلا عندما يكون مفيداً فعلاً.",
  },
  facts: [
    {
      label: { en: "First check", ar: "أول فحص" },
      value: { en: "Around age 7", ar: "في عمر ٧ سنوات تقريباً" },
    },
    {
      label: { en: "Usual age", ar: "العمر المعتاد للعلاج" },
      value: { en: "7 to 10 years", ar: "من ٧ إلى ١٠ سنوات" },
    },
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "Usually 6 to 18 months", ar: "عادةً من ٦ إلى ١٨ شهراً" },
    },
    {
      label: { en: "Led by", ar: "بإشراف" },
      value: { en: "Dr. Nishad Methar, Orthodontist", ar: "د. نشاد ميثار، أخصائي التقويم" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What early orthodontic treatment is",
        ar: "ما هو علاج التقويم المبكر",
      },
      body: {
        en: `Early orthodontic treatment, sometimes called Phase 1 or interceptive treatment, is a short course of orthodontics for children who still have a mix of baby and adult teeth. It usually happens between ages 7 and 10.

The idea is to use the fact that a child's jaws are still growing. Some problems, like a narrow upper jaw or a lower jaw that's being pushed to one side, are much easier to guide while growth is happening than to correct later.

Early treatment isn't the same as getting braces early. It's aimed at specific problems, and it's often done with simple appliances rather than a full set of braces. Many children who have it will still need a second phase of braces or aligners when their adult teeth are in, but that second phase is often shorter and simpler.

At Zaytoon, early treatment is planned and overseen by Dr. Nishad Methar, our orthodontist. We'll always explain why we recommend it, or why we'd rather wait. Learn more about our wider [orthodontics](/services/orthodontics) care.`,
        ar: `علاج التقويم المبكر، ويُسمى أحياناً المرحلة الأولى أو العلاج الاعتراضي، دورة قصيرة من التقويم للأطفال الذين ما زالت لديهم أسنان لبنية ودائمة معاً. ويتم عادةً بين عمر ٧ و١٠ سنوات.

الفكرة هي الاستفادة من استمرار نمو فكي الطفل. فبعض المشكلات، مثل ضيق الفك العلوي أو فك سفلي يندفع إلى جهة واحدة، يكون توجيهها أثناء النمو أسهل بكثير من تصحيحها لاحقاً.

العلاج المبكر ليس هو نفسه تركيب التقويم مبكراً. فهو يستهدف مشكلات محددة، ويتم غالباً بأجهزة بسيطة بدلاً من تقويم كامل. وكثير من الأطفال الذين يخضعون له سيحتاجون لاحقاً إلى مرحلة ثانية بالتقويم الثابت أو الشفاف بعد ظهور أسنانهم الدائمة، لكن هذه المرحلة تكون غالباً أقصر وأبسط.

في زيتون يخطط للعلاج المبكر ويشرف عليه د. نشاد ميثار، أخصائي التقويم لدينا. وسنشرح لك دائماً سبب توصيتنا به، أو سبب تفضيلنا للانتظار. تعرّف أكثر على رعاية [تقويم الأسنان](/services/orthodontics) لدينا.`,
      },
    },
    {
      heading: {
        en: "Problems it can help with",
        ar: "المشكلات التي يساعد في علاجها",
      },
      body: {
        en: `Early treatment is useful for a specific set of problems:

- **Crossbite:** upper teeth biting inside the lower teeth, which can push the jaw to one side as it grows
- **Narrow upper jaw:** often linked to crowding and crossbites, and easier to widen before the jaw bones fuse
- **Underbite:** where the lower jaw or teeth sit in front of the upper ones
- **Severe crowding:** when there's clearly not going to be enough space for adult teeth
- **Protruding front teeth:** which are more likely to be chipped in a fall
- **Open bite:** often linked to long-term thumb sucking or tongue habits
- **Early loss of baby teeth:** which can let other teeth drift into the gap

Signs worth getting checked:

- Baby teeth falling out very early or very late
- Difficulty chewing or biting
- Breathing through the mouth most of the time
- Thumb or finger sucking after age four or five
- Teeth that meet unevenly, or a jaw that shifts when your child closes
- Crowded or misplaced adult front teeth coming through
- Jaws that look like they're growing unevenly

None of these mean your child definitely needs treatment. They're reasons to have a look.`,
        ar: `يفيد العلاج المبكر في مجموعة محددة من المشكلات:

- **العضّة المتصالبة:** تُطبق الأسنان العلوية داخل السفلية، مما قد يدفع الفك إلى جهة واحدة أثناء نموه
- **ضيق الفك العلوي:** يرتبط غالباً بالتزاحم والعضّة المتصالبة، ويكون توسيعه أسهل قبل التحام عظام الفك
- **العضّة العكسية:** عندما يكون الفك السفلي أو أسنانه أمام العلوية
- **التزاحم الشديد:** عندما يتضح أن المساحة لن تكفي للأسنان الدائمة
- **بروز الأسنان الأمامية:** فهي أكثر عرضة للكسر عند السقوط
- **العضّة المفتوحة:** ترتبط غالباً بمص الإبهام لفترة طويلة أو عادات اللسان
- **فقدان الأسنان اللبنية مبكراً:** مما قد يسمح للأسنان الأخرى بالتحرك نحو الفراغ

علامات تستحق الفحص:

- سقوط الأسنان اللبنية مبكراً جداً أو متأخراً جداً
- صعوبة في المضغ أو القضم
- التنفس من الفم معظم الوقت
- مص الإبهام أو الأصابع بعد عمر أربع أو خمس سنوات
- أسنان تلتقي بشكل غير متساوٍ، أو فك ينحرف عندما يغلق طفلك فمه
- ظهور أسنان أمامية دائمة متزاحمة أو في غير مكانها
- فكان يبدو أنهما ينموان بشكل غير متساوٍ

لا يعني وجود أي من هذه العلامات أن طفلك يحتاج بالتأكيد إلى علاج، لكنها أسباب وجيهة للفحص.`,
      },
    },
    {
      heading: {
        en: "The right age, and who needs it",
        ar: "العمر المناسب، ومن يحتاج إليه",
      },
      body: {
        en: `We recommend every child has an orthodontic check around age 7. By then, the first adult molars and front teeth have usually come through, so we can see how the bite and jaws are developing.

After that check, most children fall into one of three groups:

**No treatment needed:** the most common outcome. We'll simply keep an eye on things at regular [dental exams](/services/dental-exam).

**Watch and wait:** there's something to keep an eye on, but no benefit to treating it yet. We'll check again in 6 to 12 months.

**Early treatment recommended:** there's a problem that's genuinely easier to fix now, and waiting would make it harder or more invasive later.

We don't recommend early treatment just because a child's teeth look a bit crooked. Crowding of the front teeth at age 8 often improves on its own as the jaws grow and more teeth come through. We'll only suggest treatment when the benefit is clear.

Children also need to be ready. Early treatment works best when your child is happy to wear an appliance and keep it clean, and when parents can help with things like turning an expander or checking wear time.`,
        ar: `ننصح بأن يخضع كل طفل لفحص تقويم في عمر ٧ سنوات تقريباً. في هذا العمر تكون الأضراس الدائمة الأولى والأسنان الأمامية قد ظهرت عادةً، فنستطيع رؤية تطور العضّة والفكين.

بعد هذا الفحص، يندرج معظم الأطفال في إحدى هذه المجموعات:

**لا حاجة إلى علاج:** النتيجة الأكثر شيوعاً، وسنكتفي بمتابعة الوضع في [فحوصات الأسنان](/services/dental-exam) الدورية.

**المتابعة والانتظار:** هناك أمر يستحق المتابعة، لكن لا فائدة من علاجه بعد. وسنعيد الفحص بعد ٦ إلى ١٢ شهراً.

**التوصية بالعلاج المبكر:** هناك مشكلة يسهل علاجها الآن فعلاً، والانتظار قد يجعلها أصعب أو يتطلب تدخلاً أكبر لاحقاً.

لا نوصي بالعلاج المبكر لمجرد أن أسنان الطفل تبدو معوجة قليلاً. فتزاحم الأسنان الأمامية في عمر ٨ سنوات يتحسن غالباً من تلقاء نفسه مع نمو الفكين وظهور مزيد من الأسنان. ولن نقترح العلاج إلا عندما تكون فائدته واضحة.

يجب أن يكون الطفل مستعداً أيضاً. ينجح العلاج المبكر أكثر عندما يتقبل طفلك ارتداء الجهاز والحفاظ على نظافته، وعندما يستطيع الوالدان المساعدة في أمور مثل تدوير جهاز التوسيع أو متابعة ساعات الارتداء.`,
      },
    },
    {
      heading: {
        en: "Treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `Early treatment is tailored to the problem. These are the most common approaches:

**Palatal expander:** a fixed appliance attached to the upper back teeth that gently widens a narrow upper jaw. A parent turns a small screw at home, as instructed, over a few weeks. It's often used to fix crossbites and make space.

**Space maintainer:** a small appliance that holds space open when a baby tooth is lost early, so the adult tooth has room to come through.

**Removable plates:** a custom plate with springs or screws to move a few teeth, such as correcting a single front tooth that's biting the wrong way.

**Partial braces:** brackets on a few front teeth for a short time, to correct a specific problem.

**Habit appliances:** to help a child stop thumb sucking or tongue thrusting when other approaches haven't worked.

**Functional appliances:** in some cases, to help guide the growth of the jaws and how they meet.

After early treatment, a retainer often holds the result until the rest of the adult teeth come in. A second phase with [metal braces](/services/metal-braces), [ceramic braces](/services/ceramic-braces) or [clear aligners](/services/clear-aligners) may follow later.`,
        ar: `يُصمم العلاج المبكر حسب المشكلة. وهذه أكثر الطرق شيوعاً:

**جهاز توسيع الفك:** جهاز ثابت يُثبّت على الأضراس العلوية الخلفية ويوسّع الفك العلوي الضيق بلطف. يدير أحد الوالدين برغياً صغيراً في المنزل حسب التعليمات على مدى بضعة أسابيع. ويُستخدم غالباً لتصحيح العضّة المتصالبة وتوفير المساحة.

**حافظ المسافة:** جهاز صغير يحفظ الفراغ عند فقدان سن لبنية مبكراً، حتى يجد السن الدائم مكاناً للظهور.

**الصفائح المتحركة:** صفيحة مخصصة بنوابض أو براغٍ لتحريك بضع أسنان، مثل تصحيح سن أمامية واحدة تُطبق بالاتجاه الخاطئ.

**التقويم الجزئي:** حاصرات على بضع أسنان أمامية لفترة قصيرة، لتصحيح مشكلة محددة.

**أجهزة العادات:** لمساعدة الطفل على التوقف عن مص الإبهام أو دفع اللسان عندما لا تنجح الطرق الأخرى.

**الأجهزة الوظيفية:** في بعض الحالات، للمساعدة في توجيه نمو الفكين وطريقة التقائهما.

بعد العلاج المبكر، غالباً ما يحافظ مثبّت على النتيجة حتى تظهر بقية الأسنان الدائمة. وقد تليه لاحقاً مرحلة ثانية بـ[التقويم المعدني](/services/metal-braces) أو [التقويم الخزفي](/services/ceramic-braces) أو [التقويم الشفاف](/services/clear-aligners).`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's what to expect:

- **Orthodontic check:** Dr. Nishad Methar looks at your child's teeth, bite, jaws and face, and asks about habits like thumb sucking or mouth breathing.
- **Records:** if treatment might help, we take a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner), photos and any X-rays needed. The scan means no messy impression trays for your child.
- **Your plan:** we explain what we've found, what treatment would involve, how long it should take and the cost. We'll also tell you what would happen if you waited.
- **Fitting:** appliances are fitted in a short visit, and we show you and your child how to look after them. For expanders, we teach you how to turn the screw.
- **Check-ups:** every 4 to 8 weeks, depending on the appliance.
- **Holding the result:** once the problem is corrected, a retainer or passive appliance holds things in place.
- **Monitoring:** we keep checking as the adult teeth come through, and plan any second phase when the time is right.

Most early treatment takes 6 to 18 months. Expanders often do their main work in a few weeks, then stay in place for several months while the new bone settles.`,
        ar: `هذا ما يمكنك توقعه:

- **فحص التقويم:** يفحص د. نشاد ميثار أسنان طفلك وعضته وفكيه ووجهه، ويسأل عن عادات مثل مص الإبهام أو التنفس من الفم.
- **السجلات:** إذا كان العلاج قد يفيد، نأخذ مسحاً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) وصوراً وأي أشعة لازمة. والمسح يعني عدم الحاجة إلى قوالب الطبعات المزعجة لطفلك.
- **خطتك:** نشرح ما وجدناه، وما يتضمنه العلاج، والمدة المتوقعة، والتكلفة. وسنخبرك أيضاً بما قد يحدث إذا انتظرت.
- **التركيب:** تُركّب الأجهزة في زيارة قصيرة، ونعلمك أنت وطفلك كيفية العناية بها. وبالنسبة لأجهزة التوسيع، نعلمك طريقة تدوير البرغي.
- **المراجعات:** كل ٤ إلى ٨ أسابيع، حسب نوع الجهاز.
- **تثبيت النتيجة:** بعد تصحيح المشكلة، يحافظ مثبّت أو جهاز ثابت على الوضع.
- **المتابعة:** نستمر في الفحص مع ظهور الأسنان الدائمة، ونخطط لأي مرحلة ثانية في الوقت المناسب.

يستغرق معظم العلاج المبكر من ٦ إلى ١٨ شهراً. وغالباً ما تؤدي أجهزة التوسيع عملها الأساسي في بضعة أسابيع، ثم تبقى في مكانها لعدة أشهر حتى يستقر العظم الجديد.`,
      },
    },
    {
      heading: {
        en: "Helping your child, and why families choose Zaytoon",
        ar: "مساعدة طفلك، ولماذا تختار العائلات زيتون",
      },
      body: {
        en: `Children usually adapt to appliances quickly. Speech may sound a little different for the first few days, and the teeth may feel tender. Soft food helps at first.

How you can help at home:

- **Keep it clean:** help your child brush around the appliance after meals and before bed
- **Follow the wear instructions:** removable appliances only work when they're in the mouth
- **Avoid hard and sticky food:** toffees, hard sweets and chewing gum can damage appliances
- **Turn the expander as shown:** and keep a simple chart if it helps
- **Protect it during sport:** a mouthguard may be needed for contact sports
- **Call us if something breaks or rubs:** we'll arrange a quick fix

Praise goes a long way. Many children feel proud of their appliance once they see it working.

Families choose Zaytoon because their child is assessed by an orthodontist, Dr. Nishad Methar, who will tell you honestly when treatment is worth doing and when it's better to wait. We'd rather do the right thing at the right time than treat early for the sake of it.

Is your child around 7, or have you noticed something about their bite? Book an orthodontic check and we'll take a look.`,
        ar: `يعتاد الأطفال على الأجهزة عادةً بسرعة. قد يختلف النطق قليلاً في الأيام الأولى، وقد يشعر الطفل بألم خفيف في أسنانه. وتساعد الأطعمة الطرية في البداية.

كيف تساعد في المنزل:

- **حافظ على النظافة:** ساعد طفلك على تنظيف أسنانه حول الجهاز بعد الوجبات وقبل النوم
- **اتبع تعليمات الارتداء:** لا تعمل الأجهزة المتحركة إلا عندما تكون في الفم
- **تجنب الأطعمة الصلبة واللزجة:** الحلوى اللزجة والصلبة والعلكة قد تتلف الأجهزة
- **دوّر جهاز التوسيع كما تعلمت:** واستخدم جدولاً بسيطاً إذا كان ذلك يساعد
- **احمِ الجهاز أثناء الرياضة:** قد يحتاج طفلك إلى واقي فم في الرياضات التي فيها احتكاك
- **اتصل بنا إذا انكسر شيء أو سبب احتكاكاً:** وسنرتب إصلاحاً سريعاً

للتشجيع أثر كبير، فكثير من الأطفال يشعرون بالفخر بجهازهم عندما يرون نتيجته.

تختار العائلات زيتون لأن طفلها يقيّمه أخصائي تقويم، د. نشاد ميثار، يخبرك بصراحة متى يستحق العلاج القيام به ومتى يكون الانتظار أفضل. فنحن نفضّل أن نفعل الشيء الصحيح في الوقت الصحيح على أن نعالج مبكراً دون داعٍ.

هل طفلك في عمر ٧ سنوات تقريباً، أو لاحظت شيئاً في عضته؟ احجز فحص التقويم وسنلقي نظرة.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does every child need early treatment?", ar: "هل يحتاج كل طفل إلى علاج مبكر؟" },
      answer: {
        en: "No. Most children don't. We recommend a check around age 7, and only suggest treatment when a problem is genuinely easier to fix while the jaws are growing.",
        ar: "لا، معظم الأطفال لا يحتاجون إليه. ننصح بالفحص في عمر ٧ سنوات تقريباً، ولا نقترح العلاج إلا عندما يكون تصحيح المشكلة أسهل فعلاً أثناء نمو الفكين.",
      },
    },
    {
      question: { en: "Will my child still need braces later?", ar: "هل سيحتاج طفلي إلى تقويم لاحقاً؟" },
      answer: {
        en: "Often, yes. Many children have a second phase once their adult teeth are in. Early treatment can make that phase shorter and simpler, or sometimes avoid the need for tooth removal.",
        ar: "غالباً نعم. يخضع كثير من الأطفال لمرحلة ثانية بعد ظهور أسنانهم الدائمة. وقد يجعل العلاج المبكر هذه المرحلة أقصر وأبسط، أو يجنبهم أحياناً الحاجة إلى خلع الأسنان.",
      },
    },
    {
      question: { en: "Does an expander hurt?", ar: "هل جهاز التوسيع مؤلم؟" },
      answer: {
        en: "Most children feel pressure in the teeth and cheeks for a few minutes after each turn. A gap may appear between the front teeth, which is normal and closes later.",
        ar: "يشعر معظم الأطفال بضغط في الأسنان والخدين لبضع دقائق بعد كل تدوير. وقد يظهر فراغ بين الأسنان الأمامية، وهذا طبيعي ويُغلق لاحقاً.",
      },
    },
    {
      question: { en: "Is age 7 too young for orthodontics?", ar: "هل عمر ٧ سنوات مبكر جداً على التقويم؟" },
      answer: {
        en: "It's not too young for a check. Most children won't start treatment at 7, but it's the best age to spot problems that benefit from early care.",
        ar: "ليس مبكراً على الفحص. معظم الأطفال لن يبدؤوا العلاج في عمر ٧ سنوات، لكنه أفضل عمر لاكتشاف المشكلات التي تستفيد من الرعاية المبكرة.",
      },
    },
    {
      question: { en: "How much does early treatment cost?", ar: "كم تكلفة العلاج المبكر؟" },
      answer: {
        en: "It depends on the appliance and how long it's needed. We'll give you a clear price with your child's treatment plan.",
        ar: "تعتمد التكلفة على نوع الجهاز ومدة الحاجة إليه. سنعطيك سعراً واضحاً مع خطة علاج طفلك.",
      },
    },
  ],
};
