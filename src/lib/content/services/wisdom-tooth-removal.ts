import type { LongFormContent } from "./types";

/**
 * Long-form content for the Wisdom Tooth Removal service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const wisdomToothRemovalContent: LongFormContent = {
  summary: {
    en: "Wisdom teeth are the last molars to come through, usually in the late teens or twenties. When they're stuck, half-through or causing pain and infection, removing them is often the best fix. We check their position on X-rays or a 3D scan first, and only recommend removal when there's a good reason.",
    ar: "أضراس العقل هي آخر الأضراس ظهوراً، وتظهر عادةً في أواخر سن المراهقة أو في العشرينيات. عندما تكون منطمرة أو ظاهرة جزئياً أو تسبب ألماً والتهاباً، يكون خلعها غالباً هو الحل الأفضل. نتحقق من موضعها أولاً بالأشعة أو التصوير ثلاثي الأبعاد، ولا نوصي بالخلع إلا لسبب وجيه.",
  },
  facts: [
    {
      label: { en: "Usual age", ar: "العمر المعتاد" },
      value: { en: "Late teens to mid twenties", ar: "من أواخر المراهقة إلى منتصف العشرينيات" },
    },
    {
      label: { en: "Procedure time", ar: "مدة الإجراء" },
      value: { en: "About 20 to 60 minutes per tooth", ar: "نحو ٢٠ إلى ٦٠ دقيقة لكل ضرس" },
    },
    {
      label: { en: "Recovery", ar: "التعافي" },
      value: { en: "Usually 3 to 7 days", ar: "عادةً من ٣ إلى ٧ أيام" },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Local, sedation available", ar: "موضعي، مع إمكانية التهدئة" },
    },
  ],
  sections: [
    {
      heading: {
        en: "About wisdom teeth",
        ar: "عن أضراس العقل",
      },
      body: {
        en: `Wisdom teeth are the third molars at the very back of your mouth. Most people have four, one in each corner, though some have fewer or none. They usually start to come through between the late teens and mid twenties.

By then, the jaw often doesn't have enough room. A wisdom tooth may come in at an angle, push against the tooth in front, or stay partly or fully trapped under the gum and bone. This is called an impacted wisdom tooth.

Not every wisdom tooth needs to come out. If it has come through straight, you can clean it properly, and it's not causing any trouble, it can stay. We'll keep an eye on it at your regular check-ups.

When a wisdom tooth is causing problems, or is likely to, removing it is a routine procedure. At Zaytoon our dentists check the tooth's position carefully first, using [digital X-rays](/technology/digital-x-rays) and, where the roots are close to the nerve, a [CBCT 3D scan](/technology/cbct-3d-imaging).`,
        ar: `أضراس العقل هي الأضراس الثالثة في أقصى الفم. لدى معظم الناس أربعة منها، واحد في كل زاوية، وقد يكون لدى بعضهم عدد أقل أو لا شيء. تبدأ بالظهور عادةً بين أواخر سن المراهقة ومنتصف العشرينيات.

في هذا العمر غالباً لا يكون في الفك مساحة كافية، فقد يظهر ضرس العقل بزاوية مائلة، أو يضغط على الضرس الذي أمامه، أو يبقى محصوراً جزئياً أو كلياً تحت اللثة والعظم. وهذا ما يُسمى ضرس العقل المنطمر.

ليس كل ضرس عقل بحاجة إلى خلع. إذا ظهر مستقيماً، وتستطيع تنظيفه جيداً، ولا يسبب أي مشكلة، فيمكن أن يبقى، وسنتابعه في فحوصاتك الدورية.

أما عندما يسبب ضرس العقل مشكلات، أو يُرجح أن يسببها، فإن خلعه إجراء روتيني. في زيتون يتحقق أطباؤنا من موضع الضرس بعناية أولاً باستخدام [الأشعة الرقمية](/technology/digital-x-rays)، و[التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) عندما تكون الجذور قريبة من العصب.`,
      },
    },
    {
      heading: {
        en: "Problems they cause, and signs to watch for",
        ar: "المشكلات التي تسببها، والعلامات التي يجب الانتباه إليها",
      },
      body: {
        en: `Wisdom teeth tend to cause trouble when there isn't room for them. These are the problems we see most:

- **Gum infection (pericoronitis):** when a tooth is half through, food and bacteria get trapped under the flap of gum over it. This causes swelling, pain and sometimes a bad taste.
- **Decay:** wisdom teeth are hard to reach with a brush, so they and the tooth in front often decay.
- **Damage to the next tooth:** a tilted wisdom tooth can press on the molar in front, causing decay or damage to its root.
- **Cysts:** occasionally a fluid-filled sac forms around a trapped tooth and can damage bone.
- **Pain and pressure:** an ache at the back of the jaw, sometimes spreading to the ear.

Signs to get checked:

- Pain or swelling at the back of your mouth
- Gum that's red, puffy or bleeds behind your last molar
- A bad taste or smell that keeps coming back
- Trouble opening your mouth fully
- Food always getting trapped in the same back corner

If you have swelling that's spreading into your face or neck, a fever or difficulty swallowing, contact us the same day. See [emergency dental care](/services/emergency-dental-care).`,
        ar: `تسبب أضراس العقل مشكلات غالباً عندما لا تتوفر لها مساحة كافية. هذه أكثر المشكلات التي نراها:

- **التهاب اللثة حول الضرس:** عندما يكون الضرس ظاهراً جزئياً، يعلق الطعام والبكتيريا تحت طبقة اللثة التي تغطيه، فيسبب ذلك تورماً وألماً وأحياناً طعماً سيئاً.
- **التسوس:** يصعب الوصول إلى أضراس العقل بالفرشاة، لذا تتسوس هي والضرس الذي أمامها في كثير من الأحيان.
- **إتلاف الضرس المجاور:** قد يضغط ضرس العقل المائل على الضرس الذي أمامه، فيسبب تسوسه أو تضرر جذره.
- **الأكياس:** يتكون أحياناً كيس مملوء بالسوائل حول الضرس المنطمر وقد يتلف العظم.
- **الألم والضغط:** ألم في مؤخرة الفك، يمتد أحياناً إلى الأذن.

علامات تستدعي الفحص:

- ألم أو تورم في مؤخرة الفم
- لثة حمراء أو منتفخة أو تنزف خلف آخر ضرس
- طعم أو رائحة سيئة تتكرر
- صعوبة في فتح الفم بالكامل
- علوق الطعام دائماً في الزاوية الخلفية نفسها

إذا كان لديك تورم يمتد إلى الوجه أو الرقبة، أو حمى، أو صعوبة في البلع، فتواصل معنا في اليوم نفسه. اطلع على [علاج الأسنان الطارئ](/services/emergency-dental-care).`,
      },
    },
    {
      heading: {
        en: "Who needs them out, and the right timing",
        ar: "من يحتاج إلى خلعها، والتوقيت المناسب",
      },
      body: {
        en: `The decision depends on the tooth's position, your symptoms and your risk of future problems.

**Late teens and early twenties:** often the easiest time for removal if it's needed. The roots aren't fully formed yet and the bone is softer, so healing tends to be quicker. We may suggest taking out a tooth that's clearly impacted before it causes trouble.

**Adults with symptoms:** if a wisdom tooth keeps getting infected, is decaying or is damaging the tooth in front, removal is usually the right call.

**Adults without symptoms:** if the tooth is fully under the bone, causing no problems and not likely to, we may simply monitor it. Removing a deep tooth that isn't causing trouble carries its own risks, and we'll weigh that honestly.

**Before other treatment:** some people need wisdom teeth assessed before [orthodontics](/services/orthodontics), or before other work at the back of the mouth.

A few things we check before removal:

- How close the roots are to the nerve in the lower jaw, or the sinus in the upper jaw
- Your general health and any medicines, especially blood thinners
- Whether there's an active infection that should be calmed first

If the tooth is very deep or close to the nerve, we'll explain the risks clearly and discuss whether a specialist referral is the safer option.`,
        ar: `يعتمد القرار على موضع الضرس، وأعراضك، واحتمال حدوث مشكلات مستقبلاً.

**أواخر المراهقة وبداية العشرينيات:** غالباً أسهل وقت للخلع إذا كان ضرورياً. لا تكون الجذور قد اكتملت بعد ويكون العظم أكثر ليونة، فيكون الشفاء أسرع عادةً. وقد نقترح خلع الضرس المنطمر بوضوح قبل أن يسبب مشكلات.

**البالغون الذين لديهم أعراض:** إذا كان ضرس العقل يلتهب مراراً، أو يتسوس، أو يتلف الضرس الذي أمامه، فإن الخلع هو القرار الصحيح عادةً.

**البالغون دون أعراض:** إذا كان الضرس منطمراً بالكامل تحت العظم، ولا يسبب مشكلات ولا يُرجح أن يسببها، فقد نكتفي بمتابعته. فخلع ضرس عميق لا يسبب مشكلات له مخاطره أيضاً، وسنوازن ذلك معك بصراحة.

**قبل علاجات أخرى:** يحتاج بعض الناس إلى تقييم أضراس العقل قبل [تقويم الأسنان](/services/orthodontics)، أو قبل علاجات أخرى في مؤخرة الفم.

بعض الأمور التي نتحقق منها قبل الخلع:

- مدى قرب الجذور من العصب في الفك السفلي، أو من الجيب الأنفي في الفك العلوي
- صحتك العامة وأي أدوية تتناولها، خاصة مميعات الدم
- وجود عدوى نشطة يجب تهدئتها أولاً

إذا كان الضرس عميقاً جداً أو قريباً من العصب، فسنشرح لك المخاطر بوضوح ونناقش ما إذا كانت الإحالة إلى أخصائي هي الخيار الأكثر أماناً.`,
      },
    },
    {
      heading: {
        en: "Treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `Depending on the tooth, these are the usual approaches:

**Monitoring:** for healthy, well-positioned or deeply buried teeth that aren't causing problems. We check them on X-rays at your regular [dental exam](/services/dental-exam).

**Treating a flare-up:** a gum infection around a wisdom tooth can be calmed with cleaning, rinses and sometimes antibiotics. This eases the pain, but if infections keep coming back, removal is usually recommended.

**Simple removal:** a wisdom tooth that has fully come through can often be taken out much like any other tooth.

**Surgical removal:** for an impacted tooth, a small opening is made in the gum, a little bone may be removed, and the tooth is sometimes divided into pieces so it comes out more gently. The gum is then closed with a few stitches.

**One side or all at once:** some people prefer to have all their wisdom teeth out in one visit to get recovery over with. Others prefer one side at a time so they can still chew on the other. We'll help you decide.

**Sedation:** if you're anxious, we can talk about sedation options to help you feel relaxed during the procedure.`,
        ar: `بحسب حالة الضرس، هذه هي الطرق المعتادة:

**المتابعة:** للأضراس السليمة أو الجيدة الموضع أو المنطمرة بعمق التي لا تسبب مشكلات. نفحصها بالأشعة في [فحص الأسنان](/services/dental-exam) الدوري.

**علاج النوبة الالتهابية:** يمكن تهدئة التهاب اللثة حول ضرس العقل بالتنظيف والمضمضة، وأحياناً بالمضادات الحيوية. يخفف ذلك الألم، لكن إذا تكررت الالتهابات يُنصح عادةً بالخلع.

**الخلع البسيط:** يمكن غالباً خلع ضرس العقل الظاهر بالكامل كأي ضرس آخر.

**الخلع الجراحي:** للضرس المنطمر نفتح فتحة صغيرة في اللثة، وقد نزيل قليلاً من العظم، ونقسم الضرس أحياناً إلى أجزاء حتى يخرج بلطف أكبر. ثم تُغلق اللثة ببضع غرز.

**جهة واحدة أو الكل دفعة واحدة:** يفضل بعض الناس خلع جميع أضراس العقل في زيارة واحدة لينتهوا من التعافي مرة واحدة، بينما يفضل آخرون جهة في كل مرة حتى يتمكنوا من المضغ على الجهة الأخرى. وسنساعدك على القرار.

**التهدئة:** إذا كنت قلقاً، يمكننا التحدث عن خيارات التهدئة لتشعر بالاسترخاء أثناء الإجراء.`,
      },
    },
    {
      heading: {
        en: "How removal works at Zaytoon",
        ar: "خطوات الخلع في زيتون",
      },
      body: {
        en: `Here's what to expect:

- **Assessment:** we examine the area and take X-rays. For lower teeth with roots near the nerve, we use a 3D scan to plan safely.
- **Your plan:** we explain whether removal is needed, what's involved, the risks, the recovery and the cost. You decide when to go ahead.
- **Numbing:** the area is thoroughly numbed with local anaesthetic. You'll feel pressure and movement, but you shouldn't feel pain.
- **Removal:** the tooth is removed, either whole or in sections. Most single wisdom teeth take about 20 to 60 minutes, depending on how deep they are.
- **Stitches:** if needed, a few stitches close the gum. Many dissolve on their own.
- **Aftercare instructions:** you'll go home with clear written instructions and know who to call if you're worried.
- **Review:** a short follow-up visit, if needed, to check healing or remove stitches.

Most people feel back to normal within 3 to 7 days. Surgical removals and lower teeth usually take a little longer to settle than upper ones.`,
        ar: `هذا ما يمكنك توقعه:

- **التقييم:** نفحص المنطقة ونلتقط صور الأشعة. وفي الأضراس السفلية ذات الجذور القريبة من العصب، نستخدم التصوير ثلاثي الأبعاد للتخطيط بأمان.
- **خطتك:** نشرح لك ما إذا كان الخلع ضرورياً، وما يتضمنه، ومخاطره، وفترة التعافي، والتكلفة. وتقرر أنت متى تمضي فيه.
- **التخدير:** تُخدّر المنطقة جيداً بالتخدير الموضعي. ستشعر بضغط وحركة، لكن لا يُفترض أن تشعر بألم.
- **الخلع:** يُخلع الضرس كاملاً أو على أجزاء. يستغرق خلع ضرس العقل الواحد عادةً نحو ٢٠ إلى ٦٠ دقيقة، حسب عمقه.
- **الغرز:** عند الحاجة، تُغلق اللثة ببضع غرز، يذوب كثير منها من تلقاء نفسه.
- **تعليمات العناية:** تعود إلى المنزل مع تعليمات مكتوبة واضحة، وتعرف بمن تتصل إذا شعرت بالقلق.
- **المراجعة:** زيارة متابعة قصيرة عند الحاجة، للتحقق من الشفاء أو إزالة الغرز.

يعود معظم الناس إلى وضعهم الطبيعي خلال ٣ إلى ٧ أيام. ويستغرق الخلع الجراحي والأضراس السفلية عادةً وقتاً أطول قليلاً حتى تهدأ مقارنة بالعلوية.`,
      },
    },
    {
      heading: {
        en: "Recovery, and why patients choose Zaytoon",
        ar: "التعافي، ولماذا يختارنا المرضى",
      },
      body: {
        en: `Some swelling, stiffness and soreness are normal for a few days, usually peaking around the second or third day. Here's how to help it heal:

- **First 24 hours:** bite gently on gauze to control bleeding, rest with your head raised, and use cold packs on your cheek
- **Don't disturb the clot:** avoid spitting, rinsing hard, drinking through a straw or smoking for the first few days
- **Eat soft food:** yoghurt, soup that isn't too hot, eggs and mashed food are good choices
- **Keep it clean:** from the next day, rinse gently with warm salty water after meals, and brush your other teeth as normal
- **Take pain relief as advised:** it works best if you take it before the numbness fully wears off

Call us if pain gets worse after day three, if bleeding won't stop, or if you notice a fever or spreading swelling. Worsening pain a few days later can mean a dry socket, which we can treat to ease the pain.

Patients choose Zaytoon because we don't take wisdom teeth out by default. We check carefully, explain the risks honestly, and plan around your nerves and sinuses. If we think another opinion or a specialist is safer for a difficult tooth, we'll say so.

Pain at the back of your jaw? Book an appointment and we'll take a look.`,
        ar: `من الطبيعي حدوث بعض التورم والتيبس والألم لبضعة أيام، ويبلغ ذروته عادةً في اليوم الثاني أو الثالث. إليك ما يساعد على الشفاء:

- **أول ٢٤ ساعة:** اضغط بلطف على الشاش لإيقاف النزيف، واسترح مع رفع رأسك، وضع كمادات باردة على خدك
- **لا تزعج الجلطة:** تجنب البصق والمضمضة القوية والشرب بالمصاصة والتدخين في الأيام الأولى
- **تناول طعاماً طرياً:** اللبن والشوربة غير الساخنة جداً والبيض والأطعمة المهروسة خيارات جيدة
- **حافظ على النظافة:** من اليوم التالي، تمضمض بلطف بماء دافئ مالح بعد الوجبات، ونظّف أسنانك الأخرى كالمعتاد
- **تناول المسكن كما نوصي:** يعمل بشكل أفضل إذا تناولته قبل زوال التخدير تماماً

اتصل بنا إذا ازداد الألم بعد اليوم الثالث، أو لم يتوقف النزيف، أو لاحظت حمى أو تورماً يمتد. فالألم الذي يزداد بعد بضعة أيام قد يعني جفاف مكان الخلع، ويمكننا علاجه لتخفيف الألم.

يختار المرضى زيتون لأننا لا نخلع أضراس العقل تلقائياً. نفحص بعناية، ونشرح المخاطر بصراحة، ونخطط بما يراعي الأعصاب والجيوب الأنفية. وإذا رأينا أن رأياً آخر أو أخصائياً أكثر أماناً لضرس صعب، فسنخبرك بذلك.

ألم في مؤخرة فكك؟ احجز موعدك وسنفحصه لك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Do all wisdom teeth need to be removed?", ar: "هل يجب خلع جميع أضراس العقل؟" },
      answer: {
        en: "No. If a wisdom tooth has come through properly, can be cleaned and isn't causing problems, it can stay. We'll keep an eye on it at your check-ups.",
        ar: "لا. إذا ظهر ضرس العقل بشكل سليم، وكان يمكن تنظيفه، ولا يسبب مشكلات، فيمكن أن يبقى، وسنتابعه في فحوصاتك الدورية.",
      },
    },
    {
      question: { en: "Does wisdom tooth removal hurt?", ar: "هل خلع ضرس العقل مؤلم؟" },
      answer: {
        en: "The area is numbed, so you'll feel pressure but not pain during the procedure. Soreness and swelling afterwards are normal for a few days and are managed with pain relief.",
        ar: "تكون المنطقة مخدرة، فستشعر بضغط دون ألم أثناء الإجراء. ومن الطبيعي حدوث ألم وتورم لبضعة أيام بعده، ونتعامل معهما بالمسكنات.",
      },
    },
    {
      question: { en: "How long will I need off work?", ar: "كم يوماً سأحتاج إلى الراحة من العمل؟" },
      answer: {
        en: "Many people take one or two days off. After a surgical removal, you may want a few more days, especially if your job is physical.",
        ar: "يأخذ كثير من الناس يوماً أو يومين راحة. وبعد الخلع الجراحي قد تحتاج إلى بضعة أيام إضافية، خاصة إذا كان عملك بدنياً.",
      },
    },
    {
      question: { en: "What is a dry socket?", ar: "ما هو جفاف مكان الخلع؟" },
      answer: {
        en: "It's when the blood clot in the socket comes away too early, leaving the bone exposed. It causes worsening pain a few days after removal. Avoiding smoking, straws and hard rinsing helps prevent it, and we can treat it if it happens.",
        ar: "يحدث عندما تنفصل الجلطة الدموية من مكان الخلع مبكراً فيبقى العظم مكشوفاً، ويسبب ألماً يزداد بعد الخلع ببضعة أيام. تجنب التدخين والمصاصة والمضمضة القوية يساعد على الوقاية منه، ويمكننا علاجه إذا حدث.",
      },
    },
    {
      question: { en: "How much does wisdom tooth removal cost?", ar: "كم تكلفة خلع ضرس العقل؟" },
      answer: {
        en: "It depends on whether it's a simple or surgical removal and how many teeth are involved. We'll give you the price after checking your X-rays.",
        ar: "تعتمد التكلفة على ما إذا كان الخلع بسيطاً أو جراحياً، وعلى عدد الأضراس. سنعطيك السعر بعد الاطلاع على صور الأشعة.",
      },
    },
  ],
};
