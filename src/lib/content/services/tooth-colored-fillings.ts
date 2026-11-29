import type { LongFormContent } from "./types";

/**
 * Long-form content for the Tooth-Colored Fillings service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const toothColoredFillingsContent: LongFormContent = {
  summary: {
    en: "Tooth-colored fillings repair cavities and small breaks with a composite material that matches your natural teeth. They bond directly to the tooth, which helps support it and means less healthy tooth needs to be removed. Most fillings are done in a single visit of 30 to 60 minutes.",
    ar: "تُصلح الحشوات بلون الأسنان التسوس والكسور الصغيرة بمادة كومبوزيت تطابق أسنانك الطبيعية. تلتصق مباشرة بالسن، مما يساعد على دعمها ويعني إزالة جزء أقل من السن السليمة. وتتم معظم الحشوات في زيارة واحدة مدتها ٣٠ إلى ٦٠ دقيقة.",
  },
  facts: [
    {
      label: { en: "Visit length", ar: "مدة الزيارة" },
      value: { en: "About 30 to 60 minutes", ar: "نحو ٣٠ إلى ٦٠ دقيقة" },
    },
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 1", ar: "عادةً زيارة واحدة" },
    },
    {
      label: { en: "Material", ar: "المادة" },
      value: { en: "Composite resin", ar: "راتنج كومبوزيت" },
    },
    {
      label: { en: "Eat afterwards", ar: "الأكل بعد الحشوة" },
      value: { en: "Once numbness wears off", ar: "بعد زوال التخدير" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What tooth-colored fillings are",
        ar: "ما هي الحشوات بلون الأسنان",
      },
      body: {
        en: `When decay damages a tooth, it leaves a hole called a cavity. A filling removes the decay and seals the space, so the tooth can work normally again and bacteria can't get back in.

Tooth-colored fillings use composite resin, a mix of plastic and fine glass particles that comes in many shades. We match the shade to your tooth, so the filling blends in and is hard to spot, even on back teeth.

Composite also bonds to the tooth. That has two benefits. First, we usually need to remove less healthy tooth than with older silver fillings, which rely on undercuts to stay in place. Second, the bond helps hold the remaining tooth together.

At Zaytoon, our dentists use tooth-colored fillings for most cavities. We'll explain what we've found, how big the filling needs to be and whether another option, like a crown, would protect the tooth better.`,
        ar: `عندما يتلف التسوس السن، يترك فيها تجويفاً. تزيل الحشوة التسوس وتغلق هذا الفراغ، فتعود السن إلى عملها الطبيعي ولا تستطيع البكتيريا العودة إليها.

تستخدم الحشوات بلون الأسنان راتنج الكومبوزيت، وهو مزيج من البلاستيك وجزيئات زجاجية دقيقة متوفر بدرجات لونية كثيرة. نطابق اللون مع سنك، فتندمج الحشوة ويصعب ملاحظتها، حتى في الأسنان الخلفية.

كما يلتصق الكومبوزيت بالسن، ولهذا فائدتان. أولاً، نحتاج عادةً إلى إزالة جزء أقل من السن السليمة مقارنة بالحشوات الفضية القديمة التي تعتمد على تجاويف خاصة لتبقى في مكانها. وثانياً، يساعد الالتصاق على تماسك بقية السن.

في زيتون يستخدم أطباؤنا الحشوات بلون الأسنان لمعظم حالات التسوس. وسنشرح لك ما وجدناه، وحجم الحشوة المطلوبة، وما إذا كان خيار آخر مثل التاج سيحمي السن بشكل أفضل.`,
      },
    },
    {
      heading: {
        en: "Signs you might need a filling",
        ar: "علامات تدل على حاجتك إلى حشوة",
      },
      body: {
        en: `Early decay often doesn't hurt, which is why we find many cavities at routine check-ups. When symptoms do appear, they may include:

- **Sensitivity:** a short, sharp twinge with sweet, hot or cold food and drinks
- **Pain when biting:** on a particular tooth
- **A hole or rough spot:** that you can feel with your tongue
- **Food getting stuck:** in the same place between two teeth
- **Dark spots or staining:** on the tooth surface or between teeth
- **A broken or lost filling:** or a piece of tooth that's chipped off

Other reasons for a filling include:

- Replacing old silver or worn fillings that are cracked or leaking
- Repairing small chips or worn areas
- Covering sensitive exposed root surfaces near the gum line

If pain lingers after hot or cold, wakes you at night or throbs, the decay may have reached the nerve. That can need [root canal treatment](/services/root-canal-treatment) rather than a filling, so it's worth getting checked quickly. Regular [dental exams](/services/dental-exam) help catch decay before it gets that far.`,
        ar: `غالباً لا يسبب التسوس المبكر ألماً، ولهذا نكتشف كثيراً من التجاويف في الفحوصات الروتينية. وعندما تظهر الأعراض، فقد تشمل:

- **الحساسية:** وخزة قصيرة وحادة مع الأطعمة والمشروبات الحلوة أو الساخنة أو الباردة
- **ألم عند العض:** على سن معينة
- **تجويف أو منطقة خشنة:** تشعر بها بلسانك
- **علوق الطعام:** في المكان نفسه بين سنين
- **بقع داكنة أو تصبغات:** على سطح السن أو بين الأسنان
- **حشوة مكسورة أو مفقودة:** أو انكسار جزء من السن

ومن الأسباب الأخرى للحشوة:

- استبدال الحشوات الفضية القديمة أو المتآكلة التي تشققت أو بدأت تتسرب
- إصلاح الكسور الصغيرة أو المناطق المتآكلة
- تغطية أسطح الجذور المكشوفة والحساسة قرب خط اللثة

إذا استمر الألم بعد الساخن أو البارد، أو أيقظك ليلاً، أو كان نابضاً، فقد يكون التسوس قد وصل إلى العصب. وقد يحتاج ذلك إلى [علاج العصب](/services/root-canal-treatment) بدلاً من الحشوة، لذا من المفيد الفحص بسرعة. وتساعد [فحوصات الأسنان](/services/dental-exam) المنتظمة على اكتشاف التسوس قبل أن يصل إلى هذا الحد.`,
      },
    },
    {
      heading: {
        en: "Who they're for",
        ar: "لمن تناسب",
      },
      body: {
        en: `Tooth-colored fillings suit most people with small to medium cavities.

**Children:** we use them in baby and adult teeth. For children, we keep visits short and gentle, and numb the tooth comfortably when needed. See [pediatric dentistry](/services/pediatric-dentistry).

**Teens and adults:** the standard choice for new cavities, front or back.

**People replacing old silver fillings:** if an old filling is cracked, leaking or has decay around it, we can replace it with composite. If an old filling is still sound and you'd only like to change it for looks, we'll talk about the pros and cons first, since removing it also removes some tooth.

**Pregnancy:** fillings can be done safely during pregnancy, ideally in the middle trimester. Let us know you're pregnant so we can plan.

When another option may be better:

- **Very large cavities:** if most of the tooth is missing, a [dental crown](/services/dental-crowns) or onlay gives better support
- **Teeth with heavy wear from grinding:** a night guard and sometimes a stronger restoration may be needed
- **Decay that has reached the nerve:** needs root canal treatment first

We'll always tell you which option will last best for that tooth.`,
        ar: `تناسب الحشوات بلون الأسنان معظم الناس الذين لديهم تسوس صغير إلى متوسط.

**الأطفال:** نستخدمها في الأسنان اللبنية والدائمة. ونحرص مع الأطفال على أن تكون الزيارات قصيرة ولطيفة، ونخدّر السن براحة عند الحاجة. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry).

**المراهقون والبالغون:** الخيار المعتاد للتجاويف الجديدة، في الأمام أو الخلف.

**من يستبدلون الحشوات الفضية القديمة:** إذا كانت الحشوة القديمة مشروخة أو متسربة أو يحيط بها تسوس، فيمكننا استبدالها بالكومبوزيت. أما إذا كانت ما زالت سليمة وتريد تغييرها لأسباب جمالية فقط، فسنناقش معك المزايا والعيوب أولاً، لأن إزالتها تزيل جزءاً من السن أيضاً.

**الحمل:** يمكن إجراء الحشوات بأمان أثناء الحمل، ويُفضّل في الثلث الثاني منه. أخبرينا بحملك حتى نخطط لذلك.

متى قد يكون خيار آخر أفضل:

- **التجاويف الكبيرة جداً:** إذا فُقد معظم السن، فإن [التاج](/services/dental-crowns) أو الحشوة الجزئية الكبيرة يمنحان دعماً أفضل
- **الأسنان المتآكلة بشدة بسبب الصرير:** قد تحتاج إلى واقٍ ليلي وأحياناً إلى ترميم أقوى
- **التسوس الذي وصل إلى العصب:** يحتاج إلى علاج العصب أولاً

سنخبرك دائماً بالخيار الذي سيدوم أكثر لتلك السن.`,
      },
    },
    {
      heading: {
        en: "Filling options",
        ar: "خيارات الحشوات",
      },
      body: {
        en: `**Composite (tooth-colored) fillings:** our usual choice for most cavities. They look natural, bond to the tooth and can be repaired if they chip.

**Glass ionomer fillings:** a tooth-colored material that releases fluoride. Useful in baby teeth, near the gum line, or as a temporary filling. Not as strong as composite for biting surfaces.

**Temporary fillings:** used when a tooth needs time to settle, or between stages of treatment like a root canal.

**Inlays and onlays:** made from a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner) and bonded in. They're stronger than a large direct filling and cover only the damaged part of the tooth, keeping more natural structure than a crown.

**Replacing silver (amalgam) fillings:** when needed, we remove the old filling carefully and replace it with composite or an onlay.

**Bonding for cosmetic repairs:** for chips and small shape changes on front teeth, the same composite is used in [tooth bonding](/services/tooth-bonding).

We'll explain which option suits each tooth, and the cost of each, before we start.`,
        ar: `**حشوات الكومبوزيت (بلون الأسنان):** خيارنا المعتاد لمعظم حالات التسوس. تبدو طبيعية، وتلتصق بالسن، ويمكن إصلاحها إذا تكسرت.

**حشوات الزجاج الأيونومري:** مادة بلون الأسنان تطلق الفلورايد. تفيد في الأسنان اللبنية، وقرب خط اللثة، أو كحشوة مؤقتة. لكنها أقل قوة من الكومبوزيت على أسطح المضغ.

**الحشوات المؤقتة:** تُستخدم عندما تحتاج السن إلى وقت لتستقر، أو بين مراحل علاج مثل علاج العصب.

**الحشوات الداخلية والجزئية:** تُصنع من مسح بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) وتُلصق في مكانها. وهي أقوى من الحشوة المباشرة الكبيرة، وتغطي الجزء التالف من السن فقط، فتحافظ على قدر أكبر من بنيتها الطبيعية مقارنة بالتاج.

**استبدال الحشوات الفضية (الأملغم):** عند الحاجة، نزيل الحشوة القديمة بعناية ونستبدلها بالكومبوزيت أو بحشوة جزئية.

**الترميم التجميلي للإصلاحات الجمالية:** للكسور وتغييرات الشكل الصغيرة في الأسنان الأمامية، يُستخدم الكومبوزيت نفسه في [الترميم التجميلي](/services/tooth-bonding).

سنشرح لك الخيار المناسب لكل سن، وتكلفة كل منها، قبل أن نبدأ.`,
      },
    },
    {
      heading: {
        en: "How a filling works at Zaytoon",
        ar: "خطوات الحشوة في زيتون",
      },
      body: {
        en: `Here's what happens during a typical filling:

- **Check:** we examine the tooth and, if needed, take a [digital X-ray](/technology/digital-x-rays) to see how deep the decay goes.
- **Numbing:** we numb the tooth with local anaesthetic. For very small or shallow fillings, numbing may not be needed.
- **Removing decay:** the decayed part of the tooth is removed carefully, keeping as much healthy tooth as possible.
- **Preparing the surface:** the tooth is cleaned, kept dry and treated so the composite can bond.
- **Filling:** the composite is placed in layers and each layer is hardened with a blue light.
- **Shaping and polishing:** we shape the filling to fit your bite, check that your teeth meet evenly, and polish it smooth.

Most fillings take 30 to 60 minutes, depending on the size and number of teeth. Composite sets fully under the light, so the filling is hard as soon as you leave. You can eat once the numbness wears off, which usually takes a couple of hours.

If you're nervous about fillings, tell us. We'll explain each step, check you're comfortable throughout, and let you take a break whenever you need one.`,
        ar: `هذا ما يحدث في الحشوة المعتادة:

- **الفحص:** نفحص السن، ونلتقط [صورة أشعة رقمية](/technology/digital-x-rays) عند الحاجة لنرى عمق التسوس.
- **التخدير:** نخدّر السن بالتخدير الموضعي. وفي الحشوات الصغيرة جداً أو السطحية قد لا نحتاج إلى التخدير.
- **إزالة التسوس:** يُزال الجزء المتسوس من السن بعناية، مع الحفاظ على أكبر قدر ممكن من السن السليمة.
- **تحضير السطح:** تُنظّف السن وتُبقى جافة وتُعالج حتى يلتصق بها الكومبوزيت.
- **الحشو:** يوضع الكومبوزيت على طبقات، وتُصلّب كل طبقة بضوء أزرق.
- **التشكيل والتلميع:** نشكّل الحشوة لتناسب عضتك، ونتحقق من أن أسنانك تلتقي بتوازن، ونلمّعها حتى تصبح ناعمة.

تستغرق معظم الحشوات من ٣٠ إلى ٦٠ دقيقة، حسب حجمها وعدد الأسنان. ويتصلب الكومبوزيت بالكامل تحت الضوء، فتكون الحشوة صلبة بمجرد مغادرتك. ويمكنك الأكل بعد زوال التخدير، الذي يستغرق عادةً ساعتين تقريباً.

إذا كنت قلقاً من الحشوات فأخبرنا. سنشرح كل خطوة، ونتأكد من راحتك طوال الوقت، ونتيح لك استراحة متى احتجت إليها.`,
      },
    },
    {
      heading: {
        en: "After your filling, and why Zaytoon",
        ar: "بعد الحشوة، ولماذا زيتون",
      },
      body: {
        en: `Once the numbness wears off, the tooth may feel slightly sensitive to cold or pressure for a few days, especially after a deeper filling. This usually settles on its own.

Call us if:

- Your bite feels high or uneven, as a small adjustment can fix it quickly
- Sensitivity gets worse instead of better after a week or two
- You feel a sharp edge or the filling chips
- Pain starts to throb or wake you at night

To make your filling last:

- Brush twice a day with a fluoride toothpaste
- Clean between your teeth daily, since decay often starts again at the edges of fillings
- Cut down on sugary snacks and drinks between meals
- Avoid biting very hard things like ice or bones on filled teeth
- Wear a [night guard](/services/night-guards) if you grind
- Keep your regular check-ups so we can check your fillings

With good care, composite fillings usually last many years, and a small chip can often be repaired without replacing the whole filling.

Patients choose Zaytoon because we keep fillings as small as possible and check your bite carefully before you leave. We'll also tell you honestly when a filling isn't enough and the tooth needs more protection.

Have sensitivity or a rough spot on a tooth? Book a check and we'll take a look.`,
        ar: `بعد زوال التخدير، قد تشعر بحساسية خفيفة في السن تجاه البارد أو الضغط لبضعة أيام، خاصة بعد حشوة أعمق. ويزول ذلك عادةً من تلقاء نفسه.

اتصل بنا إذا:

- شعرت بأن عضتك مرتفعة أو غير متوازنة، فتعديل بسيط يمكن أن يصلحها بسرعة
- ازدادت الحساسية بدلاً من أن تتحسن بعد أسبوع أو أسبوعين
- شعرت بحافة حادة أو انكسر جزء من الحشوة
- بدأ الألم ينبض أو يوقظك ليلاً

لتدوم حشوتك:

- نظّف أسنانك مرتين يومياً بمعجون يحتوي على الفلورايد
- نظّف ما بين أسنانك يومياً، فالتسوس غالباً ما يبدأ من جديد عند حواف الحشوات
- قلّل من الوجبات الخفيفة والمشروبات السكرية بين الوجبات
- تجنب قضم الأشياء الصلبة جداً مثل الثلج أو العظام بالأسنان المحشوة
- ارتدِ [واقي الأسنان الليلي](/services/night-guards) إذا كنت تصر على أسنانك
- التزم بفحوصاتك الدورية حتى نتحقق من حشواتك

مع العناية الجيدة، تدوم حشوات الكومبوزيت عادةً سنوات طويلة، ويمكن غالباً إصلاح الكسر الصغير دون استبدال الحشوة كاملة.

يختار المرضى زيتون لأننا نجعل الحشوات أصغر ما يمكن، ونتحقق من عضتك بعناية قبل أن تغادر. وسنخبرك بصراحة أيضاً عندما لا تكفي الحشوة وتحتاج السن إلى حماية أكبر.

لديك حساسية أو منطقة خشنة في سن؟ احجز فحصاً وسنلقي نظرة.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Do fillings hurt?", ar: "هل الحشوات مؤلمة؟" },
      answer: {
        en: "The tooth is numbed, so you should only feel pressure and vibration. Some sensitivity for a few days afterwards is normal.",
        ar: "تكون السن مخدرة، فلا يُفترض أن تشعر إلا بالضغط والاهتزاز. ومن الطبيعي الشعور ببعض الحساسية لبضعة أيام بعد ذلك.",
      },
    },
    {
      question: { en: "How long do tooth-colored fillings last?", ar: "كم تدوم الحشوات بلون الأسنان؟" },
      answer: {
        en: "With good care, usually many years. Size, position, grinding and how well the edges are kept clean all make a difference.",
        ar: "سنوات طويلة عادةً مع العناية الجيدة. ويؤثر في ذلك حجم الحشوة وموضعها والصرير ومدى نظافة حوافها.",
      },
    },
    {
      question: { en: "Should I replace my silver fillings?", ar: "هل يجب أن أستبدل حشواتي الفضية؟" },
      answer: {
        en: "Only if they're cracked, leaking or have decay around them, or if you'd like to for appearance after hearing the pros and cons. Removing a sound filling also removes some tooth.",
        ar: "فقط إذا كانت مشروخة أو متسربة أو يحيط بها تسوس، أو إذا أردت ذلك لأسباب جمالية بعد معرفة المزايا والعيوب. فإزالة حشوة سليمة تزيل جزءاً من السن أيضاً.",
      },
    },
    {
      question: { en: "Can I eat straight after a filling?", ar: "هل يمكنني الأكل مباشرة بعد الحشوة؟" },
      answer: {
        en: "The filling is hard straight away, but wait until the numbness wears off so you don't bite your cheek or tongue.",
        ar: "تكون الحشوة صلبة مباشرة، لكن انتظر حتى يزول التخدير حتى لا تعض خدك أو لسانك.",
      },
    },
    {
      question: { en: "How much does a filling cost?", ar: "كم تكلفة الحشوة؟" },
      answer: {
        en: "It depends on the size of the filling and which tooth it's on. We'll give you the price after examining the tooth.",
        ar: "تعتمد التكلفة على حجم الحشوة والسن التي توضع فيها. سنعطيك السعر بعد فحص السن.",
      },
    },
  ],
};
