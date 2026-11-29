import type { LongFormContent } from "./types";

/**
 * Long-form content for the Dental Bridges service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const dentalBridgesContent: LongFormContent = {
  summary: {
    en: "A dental bridge fills the gap left by one or more missing teeth with a fixed false tooth, held in place by the teeth either side or by implants. It doesn't come out, and it's made to match your other teeth. Most bridges take two visits over about 1 to 2 weeks.",
    ar: "يملأ الجسر الفراغ الناتج عن فقدان سن أو أكثر بسن صناعية ثابتة، تحملها الأسنان المجاورة أو الزرعات. لا يُخلع، ويُصنع ليطابق أسنانك الأخرى. تحتاج معظم الجسور إلى زيارتين خلال أسبوع إلى أسبوعين تقريباً.",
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
      label: { en: "Options", ar: "الخيارات" },
      value: { en: "Tooth-supported, bonded, implant bridge", ar: "على الأسنان، ملصق، على الزراعة" },
    },
    {
      label: { en: "Removable?", ar: "هل يُخلع؟" },
      value: { en: "No, it's fixed", ar: "لا، إنه ثابت" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What a dental bridge is",
        ar: "ما هو جسر الأسنان",
      },
      body: {
        en: `A bridge does what the name suggests: it bridges a gap. A false tooth, called a pontic, sits in the space where a tooth is missing. It's attached to supports on one or both sides, usually crowns on the neighbouring teeth, or [dental implants](/services/dental-implants).

The whole thing is made as one piece and cemented in place. You don't take it out, and from the outside it looks like a row of natural teeth.

Bridges have been used for a long time and are a reliable way to replace one to three missing teeth in a row. They're quicker than implants, since there's no surgery or healing time, and they're more stable than a removable [denture](/services/dentures).

The main trade-off is that a traditional bridge relies on the teeth beside the gap. Those teeth are shaped to take crowns, which means removing some healthy tooth structure. If they already have large fillings or crowns, this matters less. If they're perfectly healthy, an implant may be the gentler choice, and we'll talk through both.`,
        ar: `يفعل الجسر ما يوحي به اسمه: يعبر الفراغ. توضع سن صناعية في المكان الذي فُقدت فيه السن، وتُثبّت على دعامات في جهة واحدة أو في الجهتين، عادةً تيجان على الأسنان المجاورة، أو [زرعات أسنان](/services/dental-implants).

يُصنع الجسر كقطعة واحدة ويُثبّت في مكانه. لا تخلعه، ومن الخارج يبدو كصف من الأسنان الطبيعية.

تُستخدم الجسور منذ زمن طويل، وهي طريقة موثوقة لتعويض سن إلى ثلاث أسنان متتالية. وهي أسرع من الزراعة لعدم وجود جراحة أو فترة شفاء، وأكثر ثباتاً من [طقم الأسنان](/services/dentures) المتحرك.

العيب الأساسي أن الجسر التقليدي يعتمد على الأسنان المجاورة للفراغ. تُشكّل هذه الأسنان لتحمل التيجان، مما يعني إزالة جزء من بنيتها السليمة. وإذا كانت فيها حشوات كبيرة أو تيجان أصلاً، فهذا أقل أهمية. أما إذا كانت سليمة تماماً، فقد تكون الزراعة الخيار الألطف، وسنناقش الخيارين معك.`,
      },
    },
    {
      heading: {
        en: "Why fill the gap",
        ar: "لماذا يجب تعويض الفراغ",
      },
      body: {
        en: `A missing tooth affects more than your smile. Over time, a gap can lead to:

- **Teeth drifting:** neighbouring teeth tilt into the space, and the opposite tooth can grow toward it, changing your bite
- **Harder cleaning:** tilted teeth create spots where food and plaque collect, raising the risk of decay and gum disease
- **Uneven chewing:** you start favouring one side, which puts extra load on those teeth and your jaw joint
- **Bone loss:** the bone in the gap slowly shrinks because it's no longer used
- **Speech changes:** missing front teeth can affect how some sounds come out

You might consider a bridge if you:

- Have one, two or three missing teeth next to each other
- Have teeth beside the gap that already need crowns
- Would prefer a fixed option without implant surgery
- Have a medical reason that makes implants unsuitable

If you're missing many teeth, or the gap is very long, a bridge may not be strong enough. In that case, an implant-supported option or [All-on-4 dental implants](/services/all-on-4-dental-implants) may be better.`,
        ar: `فقدان سن يؤثر على أكثر من ابتسامتك. فمع الوقت قد يؤدي الفراغ إلى:

- **تحرك الأسنان:** تميل الأسنان المجاورة نحو الفراغ، وقد تنمو السن المقابلة باتجاهه، فتتغير عضتك
- **صعوبة التنظيف:** تخلق الأسنان المائلة أماكن يتجمع فيها الطعام والبلاك، مما يزيد خطر التسوس وأمراض اللثة
- **مضغ غير متوازن:** تبدأ بتفضيل جهة واحدة، فيزيد الحمل على تلك الأسنان ومفصل الفك
- **فقدان العظم:** ينكمش العظم في مكان الفراغ ببطء لأنه لم يعد يُستخدم
- **تغيرات في النطق:** قد يؤثر فقدان الأسنان الأمامية على نطق بعض الأصوات

قد تفكر في الجسر إذا كنت:

- فقدت سناً أو سنين أو ثلاث أسنان متجاورة
- لديك أسنان بجانب الفراغ تحتاج إلى تيجان أصلاً
- تفضّل خياراً ثابتاً دون جراحة زراعة
- لديك سبب طبي يجعل الزراعة غير مناسبة

إذا كنت قد فقدت أسناناً كثيرة، أو كان الفراغ طويلاً جداً، فقد لا يكون الجسر قوياً بما يكفي. وفي هذه الحالة قد يكون الحل المحمول على الزراعة أو [زراعة All-on-4](/services/all-on-4-dental-implants) أفضل.`,
      },
    },
    {
      heading: {
        en: "Who bridges are for",
        ar: "لمن تناسب الجسور",
      },
      body: {
        en: `Bridges suit adults with one or a few missing teeth, as long as the supporting teeth and gums are healthy.

**Healthy supporting teeth:** the teeth either side of the gap need strong roots and good bone support, since they'll carry the extra load. We check this with an exam and [digital X-rays](/technology/digital-x-rays).

**Healthy gums:** gum disease needs to be treated first. A bridge built on inflamed gums is harder to keep clean and won't last as long. See [gum disease treatment](/services/gum-disease-treatment).

**Teens and young adults:** for a missing front tooth in a young person, we often prefer a bonded bridge or a temporary option until growth has finished and an implant can be considered.

**When implants aren't an option:** some people can't have implants because of their health, bone or personal preference. A bridge is often the best fixed alternative.

A bridge may not suit you if:

- The teeth next to the gap are weak, loose or heavily decayed
- The gap is too long for the supporting teeth to carry safely
- You grind your teeth heavily, without protection

We'll compare a bridge with an implant and a denture for your case, and explain the pros and cons of each.`,
        ar: `تناسب الجسور البالغين الذين فقدوا سناً أو بضع أسنان، ما دامت الأسنان الداعمة واللثة سليمة.

**أسنان داعمة سليمة:** يجب أن تكون للأسنان المجاورة للفراغ جذور قوية ودعم عظمي جيد، لأنها ستتحمل حملاً إضافياً. ونتحقق من ذلك بالفحص و[الأشعة الرقمية](/technology/digital-x-rays).

**لثة سليمة:** يجب علاج أمراض اللثة أولاً. فالجسر المبني على لثة ملتهبة أصعب في التنظيف ولا يدوم طويلاً. اطلع على [علاج أمراض اللثة](/services/gum-disease-treatment).

**المراهقون والشباب:** عند فقدان سن أمامية لدى شخص صغير السن، نفضّل غالباً جسراً ملصقاً أو حلاً مؤقتاً حتى يكتمل النمو ويمكن التفكير في الزراعة.

**عندما لا تكون الزراعة خياراً:** لا يستطيع بعض الناس إجراء الزراعة بسبب حالتهم الصحية أو العظم أو تفضيلهم الشخصي، ويكون الجسر غالباً أفضل بديل ثابت.

قد لا يناسبك الجسر إذا:

- كانت الأسنان المجاورة للفراغ ضعيفة أو متخلخلة أو متسوسة بشدة
- كان الفراغ أطول من أن تحمله الأسنان الداعمة بأمان
- كنت تصر على أسنانك بشدة دون حماية

سنقارن لك بين الجسر والزراعة وطقم الأسنان في حالتك، ونشرح مزايا كل منها وعيوبه.`,
      },
    },
    {
      heading: {
        en: "Types of bridge",
        ar: "أنواع الجسور",
      },
      body: {
        en: `**Traditional bridge:** crowns on the teeth either side hold the false tooth in between. The most common type, and very strong. See [dental crowns](/services/dental-crowns).

**Cantilever bridge:** the false tooth is supported by a crown on one side only. Used in specific situations, usually toward the front of the mouth where chewing forces are lower.

**Bonded (Maryland) bridge:** the false tooth has small wings that are bonded to the back of the neighbouring teeth. Very little tooth needs to be removed, which makes it a good option for front teeth, especially in younger patients. It's less strong than a traditional bridge.

**Implant-supported bridge:** implants instead of natural teeth hold the bridge. Ideal when several teeth are missing in a row, as two implants can carry three or four teeth, and your neighbouring teeth are left untouched.

**Materials:** bridges are usually made from zirconia or porcelain, chosen for strength at the back and a natural look at the front. Metal-ceramic is also an option in some cases.

We'll recommend the type that fits the size of your gap, the health of the teeth beside it, and what matters most to you.`,
        ar: `**الجسر التقليدي:** تيجان على الأسنان المجاورة من الجهتين تحمل السن الصناعية بينها. النوع الأكثر شيوعاً، وقوي جداً. اطلع على [تيجان الأسنان](/services/dental-crowns).

**الجسر المعلّق:** تُحمل السن الصناعية بتاج من جهة واحدة فقط. يُستخدم في حالات محددة، عادةً في مقدمة الفم حيث تكون قوة المضغ أقل.

**الجسر الملصق (ماريلاند):** للسن الصناعية أجنحة صغيرة تُلصق خلف الأسنان المجاورة. لا يتطلب إلا إزالة القليل جداً من السن، مما يجعله خياراً جيداً للأسنان الأمامية، خاصة لدى المرضى الأصغر سناً. لكنه أقل قوة من الجسر التقليدي.

**الجسر المحمول على الزراعة:** تحمل الزرعات الجسر بدلاً من الأسنان الطبيعية. وهو مثالي عند فقدان عدة أسنان متتالية، إذ تستطيع زرعتان حمل ثلاث أو أربع أسنان، وتبقى أسنانك المجاورة سليمة.

**المواد:** تُصنع الجسور عادةً من الزركونيا أو البورسلين، وتُختار للقوة في الخلف والمظهر الطبيعي في الأمام. والمعدن مع الخزف خيار متاح أيضاً في بعض الحالات.

سنوصي بالنوع المناسب لحجم الفراغ، وحالة الأسنان المجاورة، وما يهمك أكثر.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `For a traditional bridge, here's the usual process:

**First visit:**

- **Check:** we examine the gap and the supporting teeth, and take X-rays.
- **Preparation:** under local anaesthetic, the teeth either side are shaped to take crowns.
- **Scan:** we take a digital scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner), record your bite and choose the shade with you.
- **Temporary bridge:** you leave with a temporary bridge so the gap is filled and the prepared teeth are protected.

**Second visit, about 1 to 2 weeks later:**

- **Try-in:** we check the fit, bite and colour of your final bridge.
- **Cementing:** once everything is right, the bridge is cemented in place and your bite is fine-tuned.
- **Cleaning lesson:** we show you how to clean under the false tooth.

Each visit usually takes about an hour. A bonded bridge may need less preparation, and an implant-supported bridge follows the [dental implants](/services/dental-implants) timeline, with healing time before the bridge is fitted.`,
        ar: `بالنسبة للجسر التقليدي، هذه هي الخطوات المعتادة:

**الزيارة الأولى:**

- **الفحص:** نفحص الفراغ والأسنان الداعمة، ونلتقط صور الأشعة.
- **التحضير:** تحت التخدير الموضعي، تُشكّل الأسنان المجاورة لتحمل التيجان.
- **المسح:** نأخذ مسحاً رقمياً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، ونسجل عضتك، ونختار اللون معك.
- **الجسر المؤقت:** تغادر بجسر مؤقت يملأ الفراغ ويحمي الأسنان المحضّرة.

**الزيارة الثانية، بعد أسبوع إلى أسبوعين تقريباً:**

- **التجربة:** نتحقق من ملاءمة الجسر النهائي وعضتك ولونه.
- **التثبيت:** بعد التأكد من كل شيء، يُثبّت الجسر في مكانه وتُضبط عضتك بدقة.
- **درس في التنظيف:** نريك طريقة التنظيف تحت السن الصناعية.

تستغرق كل زيارة عادةً نحو ساعة. وقد يحتاج الجسر الملصق إلى تحضير أقل، أما الجسر المحمول على الزراعة فيتبع جدول [زراعة الأسنان](/services/dental-implants)، مع فترة شفاء قبل تركيب الجسر.`,
      },
    },
    {
      heading: {
        en: "Caring for your bridge, and why Zaytoon",
        ar: "العناية بالجسر، ولماذا زيتون",
      },
      body: {
        en: `With the temporary bridge, avoid sticky and very hard foods, and chew carefully. If it comes loose, keep it and call us.

Once your final bridge is in, your teeth may feel a little sensitive for a few days. If your bite feels high, let us know and we'll adjust it.

The biggest thing that keeps a bridge going is cleaning under it. Food and plaque can collect beneath the false tooth and around the supporting crowns, leading to decay or gum disease. Every day:

- Brush twice a day, including along the gum line of the bridge
- Clean under the false tooth with a floss threader, special bridge floss or a water flosser
- Use interdental brushes around the supporting teeth
- Keep up your regular check-ups and cleanings

With good care, bridges usually last many years. Decay in a supporting tooth is the most common reason a bridge needs replacing, so cleaning really matters.

Patients choose Zaytoon because we compare all your options honestly, including implants and dentures, before recommending a bridge. Every bridge is made from a digital scan and checked carefully for fit and bite.

Missing a tooth? Book a consultation and we'll go through the best way to fill the gap.`,
        ar: `مع الجسر المؤقت، تجنب الأطعمة اللزجة والصلبة جداً، وامضغ بحذر. وإذا تخلخل فاحتفظ به واتصل بنا.

بعد تركيب الجسر النهائي، قد تشعر بحساسية خفيفة في أسنانك لبضعة أيام. وإذا شعرت بأن عضتك مرتفعة، فأخبرنا وسنعدّلها.

أهم ما يحافظ على الجسر هو التنظيف تحته. فقد يتجمع الطعام والبلاك تحت السن الصناعية وحول التيجان الداعمة، مما يؤدي إلى التسوس أو أمراض اللثة. كل يوم:

- نظّف أسنانك مرتين يومياً، بما في ذلك خط اللثة عند الجسر
- نظّف تحت السن الصناعية بخيط مزود بإبرة، أو خيط مخصص للجسور، أو جهاز الخيط المائي
- استخدم فرشاة ما بين الأسنان حول الأسنان الداعمة
- التزم بالفحوصات والتنظيف الدوري

مع العناية الجيدة، تدوم الجسور عادةً سنوات طويلة. وتسوس إحدى الأسنان الداعمة هو السبب الأكثر شيوعاً لتغيير الجسر، لذا فالتنظيف مهم حقاً.

يختار المرضى زيتون لأننا نقارن كل خياراتك بصراحة، بما فيها الزراعة وأطقم الأسنان، قبل أن نوصي بالجسر. ويُصنع كل جسر من مسح رقمي، ونتحقق من ملاءمته وعضتك بعناية.

فقدت سناً؟ احجز استشارتك وسنراجع معك أفضل طريقة لتعويض الفراغ.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Is a bridge or an implant better?", ar: "أيهما أفضل، الجسر أم الزراعة؟" },
      answer: {
        en: "It depends. Implants leave neighbouring teeth untouched, while bridges are quicker and need no surgery. If the teeth beside the gap already need crowns, a bridge often makes sense. We'll compare both for your case.",
        ar: "يعتمد ذلك على حالتك. الزراعة لا تمس الأسنان المجاورة، بينما الجسر أسرع ولا يحتاج إلى جراحة. وإذا كانت الأسنان بجانب الفراغ تحتاج إلى تيجان أصلاً، فالجسر غالباً خيار منطقي. وسنقارن بينهما لحالتك.",
      },
    },
    {
      question: { en: "Does getting a bridge hurt?", ar: "هل تركيب الجسر مؤلم؟" },
      answer: {
        en: "The teeth are numbed during preparation. They may feel sensitive for a few days afterwards, which usually settles on its own.",
        ar: "تكون الأسنان مخدرة أثناء التحضير. وقد تشعر بحساسية فيها لبضعة أيام بعد ذلك، وتزول عادةً من تلقاء نفسها.",
      },
    },
    {
      question: { en: "How long does a bridge last?", ar: "كم يدوم الجسر؟" },
      answer: {
        en: "With good cleaning and regular check-ups, many years. Keeping the supporting teeth free of decay is the key to making it last.",
        ar: "سنوات طويلة مع التنظيف الجيد والمراجعات الدورية. والحفاظ على الأسنان الداعمة خالية من التسوس هو مفتاح دوامه.",
      },
    },
    {
      question: { en: "Can I eat normally with a bridge?", ar: "هل يمكنني الأكل بشكل طبيعي مع الجسر؟" },
      answer: {
        en: "Yes, once your final bridge is fitted. It's best to avoid biting very hard things like ice, and to clean underneath it every day.",
        ar: "نعم، بعد تركيب الجسر النهائي. ومن الأفضل تجنب قضم الأشياء الصلبة جداً مثل الثلج، والتنظيف تحته يومياً.",
      },
    },
    {
      question: { en: "How much does a bridge cost?", ar: "كم تكلفة الجسر؟" },
      answer: {
        en: "It depends on how many teeth are involved, the type of bridge and the material. We'll give you a full price after examining the gap.",
        ar: "تعتمد التكلفة على عدد الأسنان ونوع الجسر والمادة. سنعطيك السعر الكامل بعد فحص الفراغ.",
      },
    },
  ],
};
