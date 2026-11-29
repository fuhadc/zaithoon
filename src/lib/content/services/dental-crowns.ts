import type { LongFormContent } from "./types";

/**
 * Long-form content for the Dental Crowns service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const dentalCrownsContent: LongFormContent = {
  summary: {
    en: "A dental crown is a cap that covers a damaged or weak tooth, bringing back its strength and natural shape. We make crowns from a digital scan so they fit closely and match your other teeth. Most crowns take two visits, with a temporary crown in between.",
    ar: "التاج غطاء يُركّب فوق السن التالفة أو الضعيفة ليعيد إليها قوتها وشكلها الطبيعي. نصنع التيجان من مسح رقمي حتى تلائم السن بدقة وتطابق أسنانك الأخرى. تحتاج معظم التيجان إلى زيارتين، مع تاج مؤقت بينهما.",
  },
  facts: [
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 2", ar: "عادةً زيارتان" },
    },
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "About 1 to 2 weeks", ar: "نحو أسبوع إلى أسبوعين" },
    },
    {
      label: { en: "Materials", ar: "المواد" },
      value: { en: "Zirconia, porcelain, metal-ceramic", ar: "زركونيا، بورسلين، معدن مع خزف" },
    },
    {
      label: { en: "Impressions", ar: "الطبعات" },
      value: { en: "Digital 3D scan", ar: "مسح رقمي ثلاثي الأبعاد" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What a dental crown is",
        ar: "ما هو تاج الأسنان",
      },
      body: {
        en: `A crown is a custom-made cap that fits over the whole visible part of a tooth, down to the gum line. Once it's cemented in place, it becomes the new outer surface of the tooth. You brush it and chew on it like any other tooth.

Crowns are used when a tooth is too damaged for a filling to hold up. A large filling in a back tooth is like a patch in a wall that keeps getting bigger. Eventually the remaining walls of the tooth become thin and can crack under chewing pressure. A crown wraps around those walls and holds them together.

They also improve how a tooth looks. A discoloured, misshapen or heavily filled front tooth can be given a new shape and shade that blends in with the teeth beside it.

At Zaytoon we take the measurements for your crown with our [intraoral 3D scanner](/technology/intraoral-3d-scanner), so there are no messy impression trays, and the crown is designed to match your bite.`,
        ar: `التاج غطاء مصنوع خصيصاً يغطي كل الجزء الظاهر من السن حتى خط اللثة. بعد تثبيته يصبح هو السطح الخارجي الجديد للسن، فتنظفه وتمضغ عليه كأي سن أخرى.

تُستخدم التيجان عندما تكون السن تالفة بدرجة لا تصمد معها الحشوة. الحشوة الكبيرة في سن خلفية تشبه رقعة في جدار تكبر باستمرار، فتصبح جدران السن المتبقية رقيقة وقد تتشقق تحت ضغط المضغ. يحيط التاج بهذه الجدران ويمسكها معاً.

كما يحسّن التاج مظهر السن. يمكن منح السن الأمامية المتغيرة اللون أو المشوهة أو الكثيرة الحشوات شكلاً ولوناً جديدين يتناسقان مع الأسنان المجاورة.

في زيتون نأخذ مقاسات التاج بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، فلا حاجة إلى قوالب الطبعات المزعجة، ويُصمم التاج بما يناسب عضتك.`,
      },
    },
    {
      heading: {
        en: "When you might need a crown",
        ar: "متى قد تحتاج إلى تاج",
      },
      body: {
        en: `These are the most common reasons we recommend a crown:

- **A large filling:** when more than half the tooth is filling, the rest of the tooth is at risk of breaking
- **A cracked tooth:** a crown holds the pieces together and can stop the crack spreading
- **After a root canal:** back teeth become more brittle once the nerve is removed. See [root canal treatment](/services/root-canal-treatment).
- **A broken or worn tooth:** from an accident, grinding or years of wear
- **On top of an implant:** the visible tooth on a [dental implant](/services/dental-implants) is a crown
- **As part of a bridge:** crowns on the teeth either side hold a [dental bridge](/services/dental-bridges) in place
- **Cosmetic reasons:** a badly discoloured or misshapen tooth that bonding or veneers can't fix well

Signs worth getting checked:

- A sharp pain when you bite down that then lets go
- A piece of tooth or filling has broken off
- A filling that keeps coming loose or falling out
- A tooth that feels rough or has a visible line across it

Catching a cracked tooth early often means a crown can save it. Left too long, the crack can split the root.`,
        ar: `هذه أكثر الأسباب التي نوصي من أجلها بالتاج:

- **حشوة كبيرة:** عندما تشغل الحشوة أكثر من نصف السن، يصبح الجزء المتبقي معرضاً للكسر
- **سن مشروخة:** يمسك التاج أجزاء السن معاً وقد يمنع امتداد الشرخ
- **بعد علاج العصب:** تصبح الأسنان الخلفية أكثر هشاشة بعد إزالة العصب. اطلع على [علاج العصب](/services/root-canal-treatment).
- **سن مكسورة أو متآكلة:** بسبب حادث أو صرير الأسنان أو سنوات من الاستخدام
- **فوق الزرعة:** السن الظاهرة فوق [زرعة الأسنان](/services/dental-implants) هي تاج
- **كجزء من جسر:** التيجان على الأسنان المجاورة تثبّت [الجسر](/services/dental-bridges) في مكانه
- **لأسباب تجميلية:** سن متغيرة اللون بشدة أو مشوهة لا يعالجها الترميم التجميلي أو القشور جيداً

علامات تستحق الفحص:

- ألم حاد عند العض يختفي بعد رفع الضغط
- انكسار جزء من السن أو الحشوة
- حشوة تتخلخل أو تسقط مراراً
- سن تشعر بخشونتها أو يظهر فيها خط واضح

اكتشاف السن المشروخة مبكراً يعني غالباً أن التاج يستطيع إنقاذها. أما إذا تأخر العلاج، فقد يمتد الشرخ ويشق الجذر.`,
      },
    },
    {
      heading: {
        en: "Who crowns are for",
        ar: "لمن تناسب التيجان",
      },
      body: {
        en: `Crowns are mostly for adults, since they're used on adult teeth that have been damaged or heavily repaired over time.

**Adults:** the most common patients, often with older teeth that have had several fillings, or teeth that have cracked from grinding.

**Teens:** a crown on an adult tooth is possible once the tooth has fully come through, for example after an injury to a front tooth. We often use a simpler temporary option until the gums and bite have settled.

**Children:** baby teeth with large cavities sometimes get pre-made crowns to protect them until they fall out naturally. We cover this under [pediatric dentistry](/services/pediatric-dentistry).

Before a crown, the tooth and gums need to be healthy. Decay underneath must be removed, and gum inflammation should be settled so the crown edge sits on healthy gum. If the tooth's nerve is infected, root canal treatment comes first.

Sometimes a crown isn't needed at all. A smaller break might be fixed with [tooth bonding](/services/tooth-bonding) or an onlay, which covers only part of the tooth and keeps more of your natural structure. We'll suggest the most conservative option that will last.`,
        ar: `التيجان مخصصة غالباً للبالغين، لأنها تُستخدم على الأسنان الدائمة التي تضررت أو خضعت لترميمات كثيرة مع الوقت.

**البالغون:** هم الأكثر حاجة إليها، غالباً بسبب أسنان قديمة خضعت لعدة حشوات، أو أسنان تشققت بسبب الصرير.

**المراهقون:** يمكن تركيب تاج على سن دائمة بعد اكتمال ظهورها، مثلاً بعد إصابة في سن أمامية. وغالباً ما نستخدم حلاً مؤقتاً أبسط حتى تستقر اللثة والعضة.

**الأطفال:** تُركّب أحياناً تيجان جاهزة على الأسنان اللبنية ذات التسوس الكبير لحمايتها حتى تسقط طبيعياً. نتناول ذلك ضمن [طب أسنان الأطفال](/services/pediatric-dentistry).

قبل تركيب التاج يجب أن تكون السن واللثة سليمتين. يجب إزالة أي تسوس تحت التاج، وتهدئة التهاب اللثة حتى تستقر حافة التاج على لثة سليمة. وإذا كان عصب السن مصاباً بعدوى، فعلاج العصب يأتي أولاً.

أحياناً لا تحتاج إلى تاج على الإطلاق. فقد يُصلح الكسر الأصغر بـ[الترميم التجميلي](/services/tooth-bonding) أو بحشوة جزئية تغطي جزءاً من السن فقط وتحافظ على قدر أكبر من بنيتها الطبيعية. سنقترح الخيار الأكثر محافظة الذي يدوم.`,
      },
    },
    {
      heading: {
        en: "Types of crown",
        ar: "أنواع التيجان",
      },
      body: {
        en: `The best material depends on where the tooth is, how hard you bite and how much it shows when you smile.

**Zirconia:** a very strong ceramic that suits back teeth well. Modern zirconia also comes in more natural, translucent shades, so it can work at the front too.

**All-porcelain (glass ceramic):** the most natural look, with a translucency close to real enamel. A good choice for front teeth where appearance matters most.

**Metal-ceramic:** a metal base covered with porcelain. Strong and long-standing, though a thin grey line can sometimes show at the gum over time.

**Temporary crowns:** made at your first visit to protect the tooth while the final crown is being made. They're not built to last long, so treat them gently.

**Onlays and partial crowns:** cover only the damaged part of the tooth. Useful when a full crown would remove more healthy tooth than needed.

We'll recommend a material based on your tooth and your priorities, and explain the trade-offs in look, strength and cost.`,
        ar: `تعتمد المادة الأنسب على مكان السن، وقوة عضتك، ومدى ظهورها عند الابتسام.

**الزركونيا:** خزف قوي جداً يناسب الأسنان الخلفية. وتتوفر الزركونيا الحديثة بدرجات أكثر شفافية وطبيعية، فيمكن استخدامها في الأمام أيضاً.

**البورسلين الكامل (الخزف الزجاجي):** يمنح المظهر الأكثر طبيعية، بشفافية قريبة من المينا الحقيقية. خيار جيد للأسنان الأمامية حيث يكون المظهر هو الأهم.

**المعدن مع الخزف:** قاعدة معدنية مغطاة بالبورسلين. قوية ومستخدمة منذ زمن طويل، لكن قد يظهر خط رمادي رفيع عند اللثة مع الوقت.

**التيجان المؤقتة:** تُصنع في الزيارة الأولى لحماية السن أثناء صنع التاج النهائي. ليست مصممة لتدوم طويلاً، لذا تعامل معها بلطف.

**الحشوات الجزئية والتيجان الجزئية:** تغطي الجزء التالف فقط من السن، وتفيد عندما يتطلب التاج الكامل إزالة جزء سليم أكثر من اللازم.

سنوصي بالمادة المناسبة بناءً على سنك وأولوياتك، ونشرح لك الفروق في المظهر والقوة والتكلفة.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `A typical crown takes two visits:

**First visit:**

- **Check:** we examine the tooth and take X-rays to make sure the nerve and root are healthy.
- **Preparation:** under local anaesthetic, we remove any decay and old filling, then shape the tooth so the crown has room to fit.
- **Scan:** we take a digital scan of the prepared tooth and your bite, and pick the shade with you in natural light.
- **Temporary crown:** you leave with a temporary crown so the tooth is protected and looks normal.

**Second visit, about 1 to 2 weeks later:**

- **Fit check:** we remove the temporary crown and try in the final one, checking the fit, the bite and the colour.
- **Cementing:** once you're happy, the crown is cemented or bonded in place, and we fine-tune your bite.

Each visit usually takes about an hour. If the tooth needs a root canal or a build-up first, there may be an extra appointment. We'll give you the full plan at the start.`,
        ar: `يحتاج التاج المعتاد إلى زيارتين:

**الزيارة الأولى:**

- **الفحص:** نفحص السن ونلتقط صور أشعة للتأكد من سلامة العصب والجذر.
- **التحضير:** تحت التخدير الموضعي نزيل أي تسوس أو حشوة قديمة، ثم نشكّل السن حتى يتوفر مكان للتاج.
- **المسح:** نأخذ مسحاً رقمياً للسن المحضّرة وعضتك، ونختار اللون معك تحت ضوء طبيعي.
- **التاج المؤقت:** تغادر بتاج مؤقت يحمي السن ويحافظ على مظهرها.

**الزيارة الثانية، بعد أسبوع إلى أسبوعين تقريباً:**

- **تجربة التاج:** نزيل التاج المؤقت ونجرب التاج النهائي، ونتحقق من الملاءمة والعضة واللون.
- **التثبيت:** بعد رضاك يُثبّت التاج في مكانه، ونضبط عضتك بدقة.

تستغرق كل زيارة عادةً نحو ساعة. وإذا احتاجت السن إلى علاج عصب أو إعادة بناء أولاً، فقد تحتاج إلى موعد إضافي. سنعطيك الخطة الكاملة منذ البداية.`,
      },
    },
    {
      heading: {
        en: "Caring for your crown, and why Zaytoon",
        ar: "العناية بالتاج، ولماذا زيتون",
      },
      body: {
        en: `With the temporary crown, avoid sticky and very hard foods, and chew on the other side when you can. If it comes off, keep it and call us. We'll put it back on.

Once the final crown is in, the tooth may feel slightly sensitive for a few days. If your bite feels high or the crown catches when you close, let us know and we'll adjust it.

Day to day, a crown needs the same care as your other teeth:

- Brush twice a day, paying attention to where the crown meets the gum
- Clean between your teeth daily, since the tooth under the crown can still decay at the edge
- Avoid biting ice, nails or hard objects
- Wear a [night guard](/services/night-guards) if you grind your teeth

With good care and regular check-ups, crowns usually last many years.

Patients choose Zaytoon for crowns because we scan rather than use messy trays, match the shade with you in person, and check the fit and bite carefully before anything is cemented. If a smaller repair would do the job, we'll tell you.

Have a cracked or heavily filled tooth? Book an appointment and we'll check it for you.`,
        ar: `مع التاج المؤقت تجنب الأطعمة اللزجة والصلبة جداً، وامضغ على الجهة الأخرى قدر الإمكان. إذا سقط التاج المؤقت فاحتفظ به واتصل بنا، وسنعيد تركيبه.

بعد تركيب التاج النهائي قد تشعر بحساسية خفيفة في السن لبضعة أيام. وإذا شعرت بأن عضتك مرتفعة أو أن التاج يعلق عند الإطباق، فأخبرنا وسنعدّله.

في الحياة اليومية يحتاج التاج إلى العناية نفسها التي تحتاجها أسنانك الأخرى:

- نظّف أسنانك مرتين يومياً، مع الاهتمام بمكان التقاء التاج باللثة
- نظّف ما بين أسنانك يومياً، فالسن تحت التاج قد تتسوس عند الحافة
- تجنب قضم الثلج أو الأظافر أو الأشياء الصلبة
- ارتدِ [واقي الأسنان الليلي](/services/night-guards) إذا كنت تصر على أسنانك

مع العناية الجيدة والمراجعات الدورية، تدوم التيجان عادةً سنوات طويلة.

يختار المرضى زيتون للتيجان لأننا نستخدم المسح الرقمي بدلاً من القوالب المزعجة، ونختار اللون معك شخصياً، ونتحقق من الملاءمة والعضة بعناية قبل تثبيت أي شيء. وإذا كان ترميم أصغر يكفي، فسنخبرك بذلك.

لديك سن مشروخة أو كثيرة الحشوات؟ احجز موعدك وسنفحصها لك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does getting a crown hurt?", ar: "هل تركيب التاج مؤلم؟" },
      answer: {
        en: "The tooth is numbed while we prepare it, so you shouldn't feel pain. It may be a little tender or sensitive for a few days afterwards.",
        ar: "تكون السن مخدرة أثناء التحضير، فلا يُفترض أن تشعر بألم. قد تكون حساسة قليلاً لبضعة أيام بعد ذلك.",
      },
    },
    {
      question: { en: "How long do crowns last?", ar: "كم تدوم التيجان؟" },
      answer: {
        en: "With good cleaning and regular check-ups, many years. Grinding, biting hard objects and decay at the edge are the most common reasons a crown needs replacing.",
        ar: "سنوات طويلة مع التنظيف الجيد والمراجعات الدورية. أكثر أسباب تغيير التاج شيوعاً هي صرير الأسنان وقضم الأشياء الصلبة والتسوس عند حافته.",
      },
    },
    {
      question: { en: "Will my crown look natural?", ar: "هل سيبدو التاج طبيعياً؟" },
      answer: {
        en: "Yes. We choose the shade with you and pick a material suited to where the tooth is. Front crowns are made to blend in with the teeth beside them.",
        ar: "نعم. نختار اللون معك، ونختار مادة تناسب مكان السن. وتُصنع تيجان الأسنان الأمامية لتتناسق مع الأسنان المجاورة.",
      },
    },
    {
      question: { en: "Can a crowned tooth still get decay?", ar: "هل يمكن أن تتسوس السن تحت التاج؟" },
      answer: {
        en: "The crown itself can't decay, but the tooth underneath can, especially where the crown meets the gum. Brushing and cleaning between your teeth keeps that edge healthy.",
        ar: "التاج نفسه لا يتسوس، لكن السن تحته قد تتسوس، خاصة عند التقاء التاج باللثة. التنظيف بالفرشاة وتنظيف ما بين الأسنان يحافظان على سلامة هذه الحافة.",
      },
    },
    {
      question: { en: "How much does a crown cost?", ar: "كم تكلفة التاج؟" },
      answer: {
        en: "It depends on the material and whether the tooth needs other work first. We'll give you the full price after examining the tooth.",
        ar: "تعتمد التكلفة على المادة وعلى حاجة السن إلى علاجات أخرى أولاً. سنعطيك السعر الكامل بعد فحص السن.",
      },
    },
  ],
};
