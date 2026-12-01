import type { LongFormContent } from "./types";

/**
 * Long-form content for the Dentures service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const denturesContent: LongFormContent = {
  summary: {
    en: "Dentures are removable replacement teeth for people missing some or all of their teeth. A well-made denture helps you eat and smile with confidence again, and modern materials look far more natural than older ones. We offer partial, full and implant-retained dentures, and most take a few visits over 3 to 6 weeks.",
    ar: "أطقم الأسنان أسنان بديلة متحركة لمن فقدوا بعض أسنانهم أو كلها. يساعدك الطقم الجيد على الأكل والابتسام بثقة من جديد، والمواد الحديثة تبدو أكثر طبيعية بكثير من القديمة. نقدم أطقماً جزئية وكاملة ومثبتة على الزراعة، وتحتاج معظمها إلى عدة زيارات خلال ٣ إلى ٦ أسابيع.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "Usually 3 to 6 weeks", ar: "عادةً من ٣ إلى ٦ أسابيع" },
    },
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 3 to 5", ar: "عادةً من ٣ إلى ٥" },
    },
    {
      label: { en: "Options", ar: "الخيارات" },
      value: { en: "Partial, full, implant-retained", ar: "جزئي، كامل، مثبت على الزراعة" },
    },
    {
      label: { en: "Check-ups", ar: "المراجعات" },
      value: { en: "Yearly, even with no teeth", ar: "سنوياً، حتى دون أسنان" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What dentures are",
        ar: "ما هي أطقم الأسنان",
      },
      body: {
        en: `A denture is a removable set of replacement teeth fixed onto a gum-coloured base. It sits on your gums and, for partial dentures, clips around some of your remaining teeth.

**Full dentures** replace all the teeth in the upper or lower jaw. The upper one is held in place mainly by suction against the roof of the mouth. The lower one is usually harder to keep stable, because the tongue and cheeks move it more.

**Partial dentures** fill gaps when you still have some natural teeth. They use small clasps or a metal framework to hold on to those teeth, which also stops the remaining teeth from drifting.

Dentures have improved a lot. Teeth come in natural shapes and shades, and the base can be shaped to look like real gum. A good fit makes the biggest difference to comfort, which is why we take careful measurements and check the fit at each stage.

At Zaytoon, our dentists make sure your mouth is healthy first, then design dentures that suit your face and bite.`,
        ar: `طقم الأسنان مجموعة متحركة من الأسنان البديلة مثبتة على قاعدة بلون اللثة. يستقر على لثتك، وفي الأطقم الجزئية يُثبّت حول بعض أسنانك المتبقية.

**الأطقم الكاملة** تعوّض جميع أسنان الفك العلوي أو السفلي. يثبت الطقم العلوي في مكانه أساساً بالالتصاق بسقف الفم، بينما يكون السفلي عادةً أصعب في الثبات لأن اللسان والخدين يحركانه أكثر.

**الأطقم الجزئية** تملأ الفراغات عندما تكون لديك بعض الأسنان الطبيعية. تستخدم مشابك صغيرة أو هيكلاً معدنياً للتمسك بتلك الأسنان، مما يمنع أيضاً تحرك الأسنان المتبقية.

تطورت أطقم الأسنان كثيراً. فالأسنان متوفرة بأشكال وألوان طبيعية، ويمكن تشكيل القاعدة لتبدو كاللثة الحقيقية. والملاءمة الجيدة هي ما يصنع الفرق الأكبر في الراحة، ولهذا نأخذ المقاسات بعناية ونتحقق من الملاءمة في كل مرحلة.

في زيتون يتأكد أطباؤنا من سلامة فمك أولاً، ثم يصممون أطقماً تناسب وجهك وعضتك.`,
      },
    },
    {
      heading: {
        en: "When dentures can help",
        ar: "متى تساعد أطقم الأسنان",
      },
      body: {
        en: `Dentures are a good way to replace teeth when:

- **Several teeth are missing:** in different parts of the mouth, where bridges aren't practical
- **All teeth are missing:** in one or both jaws
- **Remaining teeth can't be saved:** and need to come out
- **Implants aren't an option:** because of health, bone or personal choice
- **You need a temporary solution:** while gums heal after extractions, or while implants settle

Signs your current denture needs attention:

- It slips, rocks or clicks when you eat or talk
- It rubs and causes sore spots
- You rely on more and more adhesive
- Your face looks more sunken than it used to
- Teeth on the denture are worn flat or chipped
- It's cracked, or a tooth has come off

Over time, the gums and bone under a denture slowly shrink, so even a well-made denture becomes loose. Relining or replacing it brings back a better fit. If loose dentures are a long-standing problem, [All-on-4 dental implants](/services/all-on-4-dental-implants) or an implant-retained denture can make a big difference.`,
        ar: `أطقم الأسنان طريقة جيدة لتعويض الأسنان عندما:

- **تُفقد عدة أسنان:** في أجزاء مختلفة من الفم، حيث لا تكون الجسور عملية
- **تُفقد جميع الأسنان:** في أحد الفكين أو كليهما
- **لا يمكن إنقاذ الأسنان المتبقية:** وتحتاج إلى خلع
- **لا تكون الزراعة خياراً:** بسبب الحالة الصحية أو العظم أو الاختيار الشخصي
- **تحتاج إلى حل مؤقت:** أثناء شفاء اللثة بعد الخلع، أو أثناء استقرار الزرعات

علامات تدل على أن طقمك الحالي يحتاج إلى اهتمام:

- ينزلق أو يتأرجح أو يصدر صوتاً عند الأكل أو الكلام
- يحتك ويسبب مناطق مؤلمة
- تعتمد على كميات متزايدة من اللاصق
- يبدو وجهك أكثر غوراً مما كان
- أسنان الطقم متآكلة أو مكسورة
- الطقم مشروخ، أو سقطت منه سن

مع الوقت تنكمش اللثة والعظم تحت الطقم ببطء، فيتخلخل حتى الطقم المصنوع جيداً. وإعادة تبطينه أو استبداله يعيد له ملاءمة أفضل. وإذا كانت الأطقم المتحركة مشكلة قديمة لديك، فقد تُحدث [زراعة All-on-4](/services/all-on-4-dental-implants) أو الطقم المثبت على الزراعة فرقاً كبيراً.`,
      },
    },
    {
      heading: {
        en: "Who dentures are for",
        ar: "لمن تناسب أطقم الأسنان",
      },
      body: {
        en: `Dentures suit people of any adult age who are missing several or all of their teeth.

**People with some teeth left:** a partial denture can fill gaps and protect the teeth you still have. Before making it, we treat any decay or gum problems so the remaining teeth stay healthy for as long as possible.

**People with no teeth left:** full dentures restore your smile and help with eating and speaking. Some people find a lower full denture hard to manage, and two small implants to clip it onto can help a lot.

**People who've just had teeth removed:** an immediate denture can be fitted on the day of extractions, so you're never without teeth. It will need adjusting or relining as your gums heal and change shape.

**People who prefer not to have surgery:** dentures need no surgery at all, which makes them a good choice for people who don't want, or can't have, implants.

We'll go through dentures alongside [dental bridges](/services/dental-bridges) and [dental implants](/services/dental-implants), so you can choose what suits your mouth and your life.`,
        ar: `تناسب أطقم الأسنان البالغين في أي عمر ممن فقدوا عدة أسنان أو جميعها.

**من بقيت لديهم بعض الأسنان:** يمكن للطقم الجزئي أن يملأ الفراغات ويحمي الأسنان المتبقية. وقبل صنعه نعالج أي تسوس أو مشكلات في اللثة حتى تبقى الأسنان المتبقية سليمة أطول فترة ممكنة.

**من لم تبقَ لديهم أسنان:** تعيد الأطقم الكاملة ابتسامتك وتساعدك على الأكل والكلام. ويجد بعض الناس صعوبة في التعامل مع الطقم السفلي الكامل، وقد تساعد زرعتان صغيرتان يُثبّت عليهما كثيراً.

**من خلعوا أسنانهم حديثاً:** يمكن تركيب طقم فوري يوم الخلع، فلا تبقى دون أسنان أبداً. وسيحتاج إلى تعديل أو إعادة تبطين مع شفاء اللثة وتغير شكلها.

**من يفضلون عدم الخضوع للجراحة:** لا تحتاج أطقم الأسنان إلى أي جراحة، مما يجعلها خياراً جيداً لمن لا يريدون الزراعة أو لا يستطيعونها.

سنراجع معك أطقم الأسنان إلى جانب [الجسور](/services/dental-bridges) و[زراعة الأسنان](/services/dental-implants)، حتى تختار ما يناسب فمك وحياتك.`,
      },
    },
    {
      heading: {
        en: "Types of denture",
        ar: "أنواع أطقم الأسنان",
      },
      body: {
        en: `**Full acrylic denture:** a complete set of teeth on a gum-coloured acrylic base. The standard option for replacing all the teeth in a jaw.

**Partial acrylic denture:** replaces some teeth, with simple wire clasps. Quick to make and easy to add teeth to later, though bulkier.

**Metal-framework (cobalt chrome) partial:** a thin, strong metal frame with teeth attached. Less bulky and often more comfortable than an all-acrylic partial, and it holds on to your teeth more securely.

**Flexible partial denture:** made from a softer, flexible material with gum-coloured clasps. It can look more natural, though it's harder to adjust or repair.

**Immediate denture:** made in advance and fitted straight after extractions. A short-term solution that's relined or replaced once healing is complete.

**Implant-retained (overdenture):** a denture that clips onto two to four implants. It stays put far better than a standard denture, especially on the lower jaw, and you still take it out to clean.

**Relines and repairs:** a reline adds new material to the fitting surface of an existing denture so it fits your gums again. Cracks and broken teeth can often be repaired.

We'll explain which type suits your mouth, and show you samples so you know what to expect.`,
        ar: `**الطقم الكامل من الأكريليك:** مجموعة كاملة من الأسنان على قاعدة أكريليك بلون اللثة. الخيار المعتاد لتعويض جميع أسنان الفك.

**الطقم الجزئي من الأكريليك:** يعوّض بعض الأسنان بمشابك سلكية بسيطة. سريع الصنع ويسهل إضافة أسنان إليه لاحقاً، لكنه أكبر حجماً.

**الطقم الجزئي بهيكل معدني (كوبالت كروم):** هيكل معدني رقيق وقوي تُثبّت عليه الأسنان. أقل حجماً وأكثر راحة غالباً من الطقم الجزئي الأكريليكي، ويتمسك بأسنانك بثبات أكبر.

**الطقم الجزئي المرن:** مصنوع من مادة أكثر ليونة ومرونة بمشابك بلون اللثة. قد يبدو أكثر طبيعية، لكن تعديله أو إصلاحه أصعب.

**الطقم الفوري:** يُصنع مسبقاً ويُركّب مباشرة بعد الخلع. حل قصير الأمد يُعاد تبطينه أو يُستبدل بعد اكتمال الشفاء.

**الطقم المثبت على الزراعة:** طقم يُثبّت على زرعتين إلى أربع زرعات. يبقى في مكانه أفضل بكثير من الطقم العادي، خاصة في الفك السفلي، لكنك ما زلت تخلعه لتنظيفه.

**إعادة التبطين والإصلاح:** تضيف إعادة التبطين مادة جديدة إلى السطح الملامس للثة في الطقم الحالي حتى يلائمها من جديد. ويمكن غالباً إصلاح الشروخ والأسنان المكسورة.

سنشرح لك النوع المناسب لفمك، ونريك نماذج حتى تعرف ما تتوقعه.`,
      },
    },
    {
      heading: {
        en: "How dentures are made at Zaytoon",
        ar: "كيف تُصنع أطقم الأسنان في زيتون",
      },
      body: {
        en: `Getting the fit and the look right takes a few steps:

- **Assessment:** we check your gums, remaining teeth and bone, and take X-rays if needed. Any decay, gum disease or teeth that need removing are dealt with first.
- **Impressions or scans:** we take accurate records of your mouth. For many cases we can use our [intraoral 3D scanner](/technology/intraoral-3d-scanner), and traditional impressions are used where they give a better fit.
- **Bite and tooth selection:** we record how your jaws meet and choose the shape, size and shade of your new teeth with you.
- **Try-in:** you try a wax version of your denture with the teeth set in place. You can see how it looks and feels, and we can still make changes.
- **Fitting:** the final denture is fitted and adjusted. We check comfort, bite and speech, and show you how to put it in, take it out and clean it.
- **Reviews:** a few follow-up visits over the next weeks to ease any sore spots.

Most dentures take 3 to 6 weeks and three to five visits. Immediate dentures are made before extractions. Implant-retained dentures follow the implant healing timeline.`,
        ar: `يحتاج الوصول إلى الملاءمة والمظهر المناسبين إلى عدة خطوات:

- **التقييم:** نفحص لثتك وأسنانك المتبقية والعظم، ونلتقط صور الأشعة عند الحاجة. ونعالج أولاً أي تسوس أو أمراض لثة أو أسنان تحتاج إلى خلع.
- **الطبعات أو المسح:** نأخذ سجلات دقيقة لفمك. وفي كثير من الحالات يمكننا استخدام [الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، ونستخدم الطبعات التقليدية حيث تعطي ملاءمة أفضل.
- **العضّة واختيار الأسنان:** نسجل طريقة التقاء فكيك، ونختار معك شكل أسنانك الجديدة وحجمها ولونها.
- **التجربة:** تجرب نسخة شمعية من طقمك مع الأسنان في أماكنها، فترى شكله وتشعر به، ويمكننا إجراء تعديلات في هذه المرحلة.
- **التركيب:** يُركّب الطقم النهائي ويُعدّل. ونتحقق من الراحة والعضّة والنطق، ونعلمك طريقة وضعه وخلعه وتنظيفه.
- **المراجعات:** بضع زيارات متابعة خلال الأسابيع التالية لتخفيف أي مناطق مؤلمة.

تستغرق معظم الأطقم من ٣ إلى ٦ أسابيع وثلاث إلى خمس زيارات. وتُصنع الأطقم الفورية قبل الخلع، بينما تتبع الأطقم المثبتة على الزراعة جدول شفاء الزرعات.`,
      },
    },
    {
      heading: {
        en: "Living with dentures, and why Zaytoon",
        ar: "الحياة مع أطقم الأسنان، ولماذا زيتون",
      },
      body: {
        en: `New dentures take some getting used to. For the first few weeks:

- **Eating:** start with soft food cut into small pieces, and chew on both sides at once to keep the denture stable
- **Speaking:** read aloud at home to help your tongue and lips adjust quickly
- **Sore spots:** these are common at first. Don't try to adjust the denture yourself. Come in and we'll ease it.
- **Saliva:** you may produce more saliva for a few days, which settles

Every day:

- Take your denture out and rinse it after meals
- Brush it with a soft brush and denture cleaner, not regular toothpaste, which can scratch it
- Clean your gums, tongue and any remaining teeth
- Take it out at night, unless we advise otherwise, and keep it in water so it doesn't dry out
- Clean it over a basin of water or a towel, so it doesn't break if dropped

Keep coming for check-ups, even if you have no natural teeth. We check your gums for sore patches and other changes, and how well the denture still fits.

Patients choose Zaytoon for dentures because we take the time to get the fit right, involve you in choosing how your teeth look, and stay with you through the settling-in period.

Struggling with missing teeth or a loose denture? Book a consultation and we'll talk through your options.`,
        ar: `تحتاج الأطقم الجديدة إلى بعض الوقت للاعتياد عليها. في الأسابيع الأولى:

- **الأكل:** ابدأ بأطعمة طرية مقطعة إلى قطع صغيرة، وامضغ على الجهتين معاً حتى يبقى الطقم ثابتاً
- **الكلام:** اقرأ بصوت عالٍ في المنزل لمساعدة لسانك وشفتيك على التأقلم بسرعة
- **المناطق المؤلمة:** شائعة في البداية. لا تحاول تعديل الطقم بنفسك، بل تعال إلينا وسنخففها
- **اللعاب:** قد يزيد اللعاب لبضعة أيام، ثم يعود إلى طبيعته

كل يوم:

- اخلع طقمك واشطفه بعد الوجبات
- نظّفه بفرشاة ناعمة ومنظف الأطقم، وليس بالمعجون العادي الذي قد يخدشه
- نظّف لثتك ولسانك وأي أسنان متبقية
- اخلعه ليلاً إلا إذا نصحناك بغير ذلك، واحفظه في الماء حتى لا يجف
- نظّفه فوق حوض فيه ماء أو فوق منشفة، حتى لا ينكسر إذا سقط

استمر في زيارات الفحص حتى لو لم تكن لديك أسنان طبيعية. فنحن نفحص لثتك بحثاً عن مناطق مؤلمة أو تغيرات أخرى، ونتحقق من مدى ملاءمة الطقم.

يختار المرضى زيتون لأطقم الأسنان لأننا نأخذ الوقت الكافي لضبط الملاءمة، ونشركك في اختيار شكل أسنانك، ونرافقك خلال فترة الاعتياد.

تعاني من فقدان الأسنان أو طقم متحرك؟ احجز استشارتك وسنتحدث عن خياراتك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "How long does it take to get used to dentures?", ar: "كم يستغرق الاعتياد على طقم الأسنان؟" },
      answer: {
        en: "Most people feel comfortable within a few weeks. Eating and speaking get easier with practice, and we'll adjust any sore spots along the way.",
        ar: "يشعر معظم الناس بالراحة خلال بضعة أسابيع. يصبح الأكل والكلام أسهل مع الممارسة، وسنعدّل أي مناطق مؤلمة خلال ذلك.",
      },
    },
    {
      question: { en: "Will people be able to tell I have dentures?", ar: "هل سيلاحظ الناس أنني أرتدي طقم أسنان؟" },
      answer: {
        en: "A well-made, well-fitting denture should look natural. We choose the shape and shade of the teeth with you, and you see a try-in version before the final one is made.",
        ar: "يُفترض أن يبدو الطقم المصنوع جيداً والملائم طبيعياً. نختار شكل الأسنان ولونها معك، وترى نسخة تجريبية قبل صنع الطقم النهائي.",
      },
    },
    {
      question: { en: "Do I need adhesive?", ar: "هل أحتاج إلى لاصق؟" },
      answer: {
        en: "A well-fitting denture often doesn't need it, especially on the upper jaw. If you find you need more and more adhesive, the denture probably needs relining or replacing.",
        ar: "غالباً لا يحتاج الطقم الملائم إلى لاصق، خاصة في الفك العلوي. وإذا وجدت أنك تحتاج إلى كميات متزايدة من اللاصق، فالطقم يحتاج على الأرجح إلى إعادة تبطين أو استبدال.",
      },
    },
    {
      question: { en: "How long do dentures last?", ar: "كم تدوم أطقم الأسنان؟" },
      answer: {
        en: "Usually several years, though your gums change shape over time. Most dentures need relining at some point, and eventually replacing to keep a good fit.",
        ar: "عادةً عدة سنوات، لكن شكل اللثة يتغير مع الوقت. تحتاج معظم الأطقم إلى إعادة تبطين في وقت ما، ثم إلى استبدال في النهاية للحفاظ على ملاءمة جيدة.",
      },
    },
    {
      question: { en: "How much do dentures cost?", ar: "كم تكلفة أطقم الأسنان؟" },
      answer: {
        en: "It depends on the type, how many teeth are replaced and the materials. We'll give you a clear price after your assessment.",
        ar: "تعتمد التكلفة على النوع، وعدد الأسنان المعوضة، والمواد. سنعطيك سعراً واضحاً بعد التقييم.",
      },
    },
  ],
};
