import type { LongFormContent } from "./types";

/**
 * Long-form content for the Tooth Extraction service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const toothExtractionContent: LongFormContent = {
  summary: {
    en: "A tooth extraction removes a tooth that's too damaged or infected to keep. We always look at saving the tooth first, and only recommend removal when it's the better choice for your health. It's done under local anaesthetic, and we'll plan how to replace the tooth if needed.",
    ar: "خلع السن إجراء لإزالة سن تالفة أو مصابة بعدوى بدرجة لا يمكن معها الإبقاء عليها. ننظر دائماً في إنقاذ السن أولاً، ولا نوصي بالخلع إلا عندما يكون الخيار الأفضل لصحتك. يتم تحت التخدير الموضعي، وسنخطط لتعويض السن عند الحاجة.",
  },
  facts: [
    {
      label: { en: "Procedure time", ar: "مدة الإجراء" },
      value: { en: "About 20 to 60 minutes", ar: "نحو ٢٠ إلى ٦٠ دقيقة" },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Local, sedation available", ar: "موضعي، مع إمكانية التهدئة" },
    },
    {
      label: { en: "Recovery", ar: "التعافي" },
      value: { en: "Usually a few days", ar: "عادةً بضعة أيام" },
    },
    {
      label: { en: "Replacement", ar: "التعويض" },
      value: { en: "Implant, bridge or denture", ar: "زراعة، جسر أو طقم" },
    },
  ],
  sections: [
    {
      heading: {
        en: "About tooth extraction",
        ar: "عن خلع الأسنان",
      },
      body: {
        en: `Taking out a tooth is sometimes the right thing to do. A tooth that's badly broken, infected beyond repair or causing problems for the teeth around it can do more harm than good if it stays.

That said, we always look at saving a tooth first. Many teeth that people expect to lose can be kept with [root canal treatment](/services/root-canal-treatment), a [dental crown](/services/dental-crowns) or [gum disease treatment](/services/gum-disease-treatment). We'll explain your options honestly and only suggest removal when it's genuinely the better choice.

There are two main types of extraction:

- **Simple extraction:** for a tooth that's fully visible above the gum. It's gently loosened and lifted out.
- **Surgical extraction:** for a tooth that's broken at the gum line, has curved roots, or hasn't fully come through. A small opening in the gum may be needed, and the tooth is sometimes removed in sections.

At Zaytoon, our dentists plan each extraction carefully, using [digital X-rays](/technology/digital-x-rays) and, where roots are close to nerves or sinuses, a [CBCT 3D scan](/technology/cbct-3d-imaging).`,
        ar: `خلع السن هو القرار الصحيح أحياناً. فالسن المكسورة بشدة، أو المصابة بعدوى لا يمكن علاجها، أو التي تسبب مشكلات للأسنان المحيطة بها، قد يكون ضرر بقائها أكبر من نفعه.

ومع ذلك، ننظر دائماً في إنقاذ السن أولاً. فكثير من الأسنان التي يتوقع الناس فقدانها يمكن الإبقاء عليها بـ[علاج العصب](/services/root-canal-treatment) أو [التاج](/services/dental-crowns) أو [علاج أمراض اللثة](/services/gum-disease-treatment). وسنشرح لك خياراتك بصراحة، ولا نقترح الخلع إلا عندما يكون الخيار الأفضل فعلاً.

هناك نوعان رئيسيان من الخلع:

- **الخلع البسيط:** للسن الظاهرة بالكامل فوق اللثة، فتُخلخل بلطف ثم تُرفع.
- **الخلع الجراحي:** للسن المكسورة عند مستوى اللثة، أو ذات الجذور المنحنية، أو التي لم تظهر بالكامل. قد نحتاج إلى فتحة صغيرة في اللثة، وأحياناً تُخلع السن على أجزاء.

في زيتون يخطط أطباؤنا لكل خلع بعناية، باستخدام [الأشعة الرقمية](/technology/digital-x-rays)، و[التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) عندما تكون الجذور قريبة من الأعصاب أو الجيوب الأنفية.`,
      },
    },
    {
      heading: {
        en: "When a tooth may need to come out",
        ar: "متى قد تحتاج السن إلى الخلع",
      },
      body: {
        en: `Common reasons for an extraction include:

- **Severe decay:** when there isn't enough healthy tooth left to repair
- **Infection that can't be treated:** or an abscess that keeps coming back despite treatment
- **A cracked or split tooth:** especially when the crack runs down into the root
- **Advanced gum disease:** teeth that have lost most of their bone support and are very loose
- **Crowding:** sometimes a tooth needs to come out to make room for [orthodontics](/services/orthodontics)
- **Wisdom teeth:** that are stuck, infected or damaging other teeth. See [wisdom tooth removal](/services/wisdom-tooth-removal).
- **Baby teeth:** that haven't fallen out and are blocking adult teeth
- **Injury:** a tooth badly damaged in an accident

Signs you should get a tooth checked:

- Pain that won't go away, or throbbing that wakes you up
- Swelling in the gum or face
- A tooth that feels loose or has moved
- A tooth that's broken below the gum line
- Pain when you bite on a tooth

If you have swelling that's spreading to your eye or neck, a fever, or difficulty swallowing or breathing, get help the same day. See [emergency dental care](/services/emergency-dental-care).`,
        ar: `من الأسباب الشائعة للخلع:

- **التسوس الشديد:** عندما لا يتبقى من السن جزء سليم كافٍ لإصلاحها
- **عدوى لا يمكن علاجها:** أو خراج يعود باستمرار رغم العلاج
- **سن مشروخة أو مشقوقة:** خاصة عندما يمتد الشرخ إلى الجذر
- **أمراض اللثة المتقدمة:** أسنان فقدت معظم دعمها العظمي وأصبحت متخلخلة جداً
- **التزاحم:** أحياناً تحتاج سن إلى الخلع لتوفير مساحة لـ[التقويم](/services/orthodontics)
- **أضراس العقل:** المنطمرة أو الملتهبة أو التي تتلف أسناناً أخرى. اطلع على [خلع ضرس العقل](/services/wisdom-tooth-removal).
- **الأسنان اللبنية:** التي لم تسقط وتعيق ظهور الأسنان الدائمة
- **الإصابة:** سن تضررت بشدة في حادث

علامات تستدعي فحص السن:

- ألم لا يزول، أو ألم نابض يوقظك من النوم
- تورم في اللثة أو الوجه
- سن تشعر بتخلخلها أو تحركت من مكانها
- سن مكسورة تحت مستوى اللثة
- ألم عند العض على سن معينة

إذا كان لديك تورم يمتد إلى العين أو الرقبة، أو حمى، أو صعوبة في البلع أو التنفس، فاطلب المساعدة في اليوم نفسه. اطلع على [علاج الأسنان الطارئ](/services/emergency-dental-care).`,
      },
    },
    {
      heading: {
        en: "Who it's for, and planning ahead",
        ar: "لمن يناسب، والتخطيط المسبق",
      },
      body: {
        en: `Extractions can be done for children, teens and adults. The approach depends on the tooth, your health and what comes next.

**Children:** baby teeth are usually simpler to remove. We only take them out when needed, such as when a tooth is badly decayed, infected or blocking an adult tooth. If a baby tooth is lost early, a space maintainer may be needed. See [pediatric dentistry](/services/pediatric-dentistry).

**Teens:** extractions are sometimes part of orthodontic planning, or for wisdom teeth.

**Adults:** most extractions are for decay, cracks, gum disease or wisdom teeth.

Before an extraction, tell us about:

- Any medical conditions, such as diabetes or heart problems
- Medicines you take, especially blood thinners or bone medicines
- Allergies, including to any medicines or anaesthetic
- Whether you're pregnant or might be
- Whether you smoke, since it affects healing

**Planning the gap:** if the tooth is visible when you smile, or important for chewing, it's worth thinking about replacement before the extraction. Sometimes a [dental implant](/services/dental-implants) can be placed at the same visit, or we can prepare the socket to make a future implant easier. Other options include a [dental bridge](/services/dental-bridges) or a [denture](/services/dentures).`,
        ar: `يمكن إجراء الخلع للأطفال والمراهقين والبالغين، وتعتمد الطريقة على السن وصحتك وما سيأتي بعد ذلك.

**الأطفال:** يكون خلع الأسنان اللبنية أبسط عادةً. ولا نخلعها إلا عند الحاجة، مثل أن تكون السن متسوسة بشدة أو مصابة بعدوى أو تعيق ظهور سن دائمة. وإذا فُقدت سن لبنية مبكراً، فقد يحتاج الطفل إلى حافظ مسافة. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry).

**المراهقون:** يكون الخلع أحياناً جزءاً من التخطيط للتقويم، أو لأضراس العقل.

**البالغون:** تكون معظم حالات الخلع بسبب التسوس أو الشروخ أو أمراض اللثة أو أضراس العقل.

قبل الخلع، أخبرنا عن:

- أي حالات صحية، مثل السكري أو أمراض القلب
- الأدوية التي تتناولها، خاصة مميعات الدم أو أدوية العظام
- أي حساسية، بما فيها الحساسية من أدوية أو مخدر
- ما إذا كنتِ حاملاً أو قد تكونين كذلك
- ما إذا كنت تدخن، لأن التدخين يؤثر على الشفاء

**التخطيط للفراغ:** إذا كانت السن ظاهرة عند الابتسام أو مهمة للمضغ، فمن المفيد التفكير في تعويضها قبل الخلع. أحياناً يمكن وضع [زرعة أسنان](/services/dental-implants) في الزيارة نفسها، أو تجهيز مكان الخلع لتسهيل الزراعة لاحقاً. ومن الخيارات الأخرى [الجسر](/services/dental-bridges) أو [طقم الأسنان](/services/dentures).`,
      },
    },
    {
      heading: {
        en: "Your options",
        ar: "الخيارات المتاحة",
      },
      body: {
        en: `**Saving the tooth:** where possible, we'll look at root canal treatment, a crown or gum treatment first. Keeping your own tooth is usually the best outcome.

**Simple extraction:** for a visible tooth that can be removed in one piece.

**Surgical extraction:** for broken, stuck or complex teeth. Usually needs a few stitches.

**Socket preservation:** after removal, bone graft material can be placed in the socket to help keep its shape. This is useful if you're planning an implant later.

**Immediate implant:** in some cases, an implant can be placed straight into the socket on the same day. It depends on the bone and whether there's infection.

**Temporary replacement:** for front teeth, a temporary denture or bonded tooth can fill the gap while you heal and decide on a permanent option.

**Sedation:** if you're anxious, we can talk about sedation to help you feel more relaxed during the procedure.

We'll explain which options suit your tooth, what each one involves and the costs, so you can decide with all the information.`,
        ar: `**إنقاذ السن:** حيثما أمكن، ننظر أولاً في علاج العصب أو التاج أو علاج اللثة. فالإبقاء على سنك الطبيعية هو أفضل نتيجة عادةً.

**الخلع البسيط:** للسن الظاهرة التي يمكن خلعها قطعة واحدة.

**الخلع الجراحي:** للأسنان المكسورة أو المنطمرة أو المعقدة، ويحتاج عادةً إلى بضع غرز.

**الحفاظ على مكان الخلع:** بعد الخلع، يمكن وضع مادة ترقيع عظمي في مكان السن للمساعدة في الحفاظ على شكله. وهذا مفيد إذا كنت تخطط للزراعة لاحقاً.

**الزراعة الفورية:** في بعض الحالات يمكن وضع زرعة مباشرة في مكان السن في اليوم نفسه، حسب حالة العظم ووجود عدوى من عدمه.

**التعويض المؤقت:** للأسنان الأمامية، يمكن لطقم مؤقت أو سن ملصقة ملء الفراغ أثناء الشفاء حتى تقرر الحل الدائم.

**التهدئة:** إذا كنت قلقاً، يمكننا التحدث عن التهدئة لمساعدتك على الاسترخاء أثناء الإجراء.

سنشرح لك الخيارات المناسبة لسنك، وما يتضمنه كل منها، والتكلفة، حتى تقرر وأنت على علم بكل شيء.`,
      },
    },
    {
      heading: {
        en: "How an extraction works at Zaytoon",
        ar: "خطوات الخلع في زيتون",
      },
      body: {
        en: `Here's what to expect:

- **Assessment:** we examine the tooth, take X-rays and talk through whether it can be saved. If removal is the best option, we explain why.
- **Your plan:** we go over the procedure, the risks, the recovery and the cost, plus your options for replacing the tooth.
- **Numbing:** the area is numbed thoroughly with local anaesthetic. You'll feel pressure and some pushing, but you shouldn't feel pain. If you do, tell us and we'll add more.
- **Removal:** the tooth is gently loosened and removed. For a surgical extraction, a small opening is made, and the tooth may be removed in sections.
- **Closing:** we clean the socket, place any graft material if planned, and add stitches if needed.
- **Gauze and instructions:** you bite on gauze to help a clot form, and we give you clear written aftercare instructions.
- **Follow-up:** a review visit if needed, to check healing or remove stitches.

A simple extraction often takes about 20 to 30 minutes. A surgical one can take up to an hour. Most people feel back to normal within a few days.`,
        ar: `هذا ما يمكنك توقعه:

- **التقييم:** نفحص السن، ونلتقط صور الأشعة، ونناقش ما إذا كان يمكن إنقاذها. وإذا كان الخلع هو الخيار الأفضل، فسنشرح لك السبب.
- **خطتك:** نراجع معك الإجراء ومخاطره وفترة التعافي والتكلفة، إضافة إلى خيارات تعويض السن.
- **التخدير:** تُخدّر المنطقة جيداً بالتخدير الموضعي. ستشعر بضغط وبعض الدفع، لكن لا يُفترض أن تشعر بألم. وإذا شعرت به فأخبرنا وسنزيد التخدير.
- **الخلع:** تُخلخل السن بلطف ثم تُخلع. وفي الخلع الجراحي نفتح فتحة صغيرة، وقد تُخلع السن على أجزاء.
- **الإغلاق:** ننظف مكان الخلع، ونضع مادة الترقيع إن كانت ضمن الخطة، ونضع غرزاً عند الحاجة.
- **الشاش والتعليمات:** تضغط على الشاش لمساعدة الجلطة على التكون، ونعطيك تعليمات مكتوبة واضحة للعناية بعد الخلع.
- **المتابعة:** زيارة مراجعة عند الحاجة، للتحقق من الشفاء أو إزالة الغرز.

يستغرق الخلع البسيط غالباً نحو ٢٠ إلى ٣٠ دقيقة، وقد يستغرق الخلع الجراحي حتى ساعة. ويعود معظم الناس إلى وضعهم الطبيعي خلال بضعة أيام.`,
      },
    },
    {
      heading: {
        en: "Aftercare, and why patients choose Zaytoon",
        ar: "العناية بعد الخلع، ولماذا يختارنا المرضى",
      },
      body: {
        en: `The first 24 hours matter most, because that's when the blood clot forms in the socket. The clot protects the bone and starts the healing.

**First day:**

- Bite firmly on the gauze for 30 to 45 minutes, and replace it if bleeding continues
- Rest, and keep your head raised when lying down
- Use a cold pack on your cheek to reduce swelling
- Don't rinse, spit forcefully or drink through a straw
- Avoid smoking, hot drinks and alcohol
- Eat soft, cool food once the numbness wears off, chewing on the other side

**Next few days:**

- Rinse gently with warm salty water after meals, starting the day after
- Brush your other teeth as normal, being careful near the socket
- Take pain relief as we advise
- Keep avoiding smoking for as long as you can, ideally a few days at least

Call us if bleeding won't stop, pain gets worse after two or three days, swelling increases, or you develop a fever. Increasing pain a few days later can be a dry socket, which we can treat.

Patients choose Zaytoon because we look at saving your tooth first and make sure you're properly numb before we start. We'll also help you plan what happens to the gap.

Worried about a tooth? Book an appointment and we'll go through your options together.`,
        ar: `الساعات الأربع والعشرون الأولى هي الأهم، لأنها الفترة التي تتكون فيها الجلطة الدموية في مكان الخلع. فالجلطة تحمي العظم وتبدأ عملية الشفاء.

**اليوم الأول:**

- اضغط بقوة على الشاش لمدة ٣٠ إلى ٤٥ دقيقة، واستبدله إذا استمر النزيف
- استرح، وأبقِ رأسك مرفوعاً عند الاستلقاء
- ضع كمادة باردة على خدك لتقليل التورم
- لا تتمضمض أو تبصق بقوة أو تشرب بالمصاصة
- تجنب التدخين والمشروبات الساخنة
- تناول أطعمة طرية وباردة بعد زوال التخدير، وامضغ على الجهة الأخرى

**الأيام التالية:**

- تمضمض بلطف بماء دافئ مالح بعد الوجبات، بدءاً من اليوم التالي
- نظّف أسنانك الأخرى كالمعتاد، مع الحذر قرب مكان الخلع
- تناول المسكن كما نوصي
- استمر في تجنب التدخين أطول فترة ممكنة، ويُفضّل بضعة أيام على الأقل

اتصل بنا إذا لم يتوقف النزيف، أو ازداد الألم بعد يومين أو ثلاثة، أو زاد التورم، أو أصبت بحمى. فالألم الذي يزداد بعد بضعة أيام قد يكون جفافاً في مكان الخلع، ويمكننا علاجه.

يختار المرضى زيتون لأننا ننظر في إنقاذ سنك أولاً، ونتأكد من أنك مخدر جيداً قبل البدء. وسنساعدك أيضاً على التخطيط لما سيحدث للفراغ.

قلق بشأن سن؟ احجز موعدك وسنراجع خياراتك معاً.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does a tooth extraction hurt?", ar: "هل خلع السن مؤلم؟" },
      answer: {
        en: "The area is numbed, so you'll feel pressure but shouldn't feel pain. Afterwards, some soreness for a few days is normal and usually manageable with pain relief.",
        ar: "تكون المنطقة مخدرة، فستشعر بضغط دون أن تشعر بألم. ومن الطبيعي بعد ذلك الشعور بألم خفيف لبضعة أيام، ويمكن التعامل معه عادةً بالمسكنات.",
      },
    },
    {
      question: { en: "Can the tooth be saved instead?", ar: "هل يمكن إنقاذ السن بدلاً من خلعها؟" },
      answer: {
        en: "Often, yes. Root canal treatment, crowns and gum treatment can save many teeth. We'll always look at that first and explain why if removal is the better option.",
        ar: "غالباً نعم. يمكن لعلاج العصب والتيجان وعلاج اللثة إنقاذ كثير من الأسنان. وسننظر في ذلك دائماً أولاً، ونشرح لك السبب إذا كان الخلع هو الخيار الأفضل.",
      },
    },
    {
      question: { en: "How long does healing take?", ar: "كم يستغرق الشفاء؟" },
      answer: {
        en: "Most people feel back to normal within a few days. The gum usually closes over in a couple of weeks, and the bone underneath keeps healing for a few months.",
        ar: "يعود معظم الناس إلى وضعهم الطبيعي خلال بضعة أيام. وتُغلق اللثة عادةً خلال أسبوعين تقريباً، بينما يستمر العظم تحتها في الشفاء لبضعة أشهر.",
      },
    },
    {
      question: { en: "Do I need to replace the tooth?", ar: "هل أحتاج إلى تعويض السن؟" },
      answer: {
        en: "Not always, especially for wisdom teeth. For other teeth, a gap can let neighbouring teeth drift and affect your bite, so we'll talk about implants, bridges or dentures.",
        ar: "ليس دائماً، خاصة بالنسبة لأضراس العقل. أما الأسنان الأخرى، فقد يسمح الفراغ بتحرك الأسنان المجاورة ويؤثر على عضتك، لذا سنتحدث معك عن الزراعة أو الجسور أو أطقم الأسنان.",
      },
    },
    {
      question: { en: "How much does an extraction cost?", ar: "كم تكلفة خلع السن؟" },
      answer: {
        en: "It depends on whether it's a simple or surgical extraction. We'll give you the price after examining the tooth and taking an X-ray.",
        ar: "تعتمد التكلفة على ما إذا كان الخلع بسيطاً أو جراحياً. سنعطيك السعر بعد فحص السن والتقاط صورة الأشعة.",
      },
    },
  ],
};
