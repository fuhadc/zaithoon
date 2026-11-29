import type { LongFormContent } from "./types";

/**
 * Long-form content for the Gum Disease Treatment service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const gumDiseaseTreatmentContent: LongFormContent = {
  summary: {
    en: "Gum disease is an infection of the gums and the bone that holds your teeth in place. Caught early, it can usually be reversed with a professional clean and better brushing at home. If it's more advanced, we treat it with deep cleaning and close follow-up to stop it getting worse and help you keep your teeth.",
    ar: "أمراض اللثة عدوى تصيب اللثة والعظم الذي يثبّت أسنانك في مكانها. إذا اكتُشفت مبكراً، يمكن عادةً علاجها بتنظيف احترافي وتحسين التنظيف في المنزل. وإذا كانت متقدمة، فنعالجها بالتنظيف العميق والمتابعة الدقيقة لإيقاف تفاقمها ومساعدتك على الحفاظ على أسنانك.",
  },
  facts: [
    {
      label: { en: "Early stage", ar: "المرحلة المبكرة" },
      value: { en: "Usually reversible", ar: "قابلة للعلاج عادةً" },
    },
    {
      label: { en: "Treatment", ar: "العلاج" },
      value: { en: "Cleaning, deep cleaning, laser", ar: "تنظيف، تنظيف عميق، ليزر" },
    },
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 1 to 4, then reviews", ar: "عادةً من ١ إلى ٤، ثم مراجعات" },
    },
    {
      label: { en: "Follow-up", ar: "المتابعة" },
      value: { en: "Every 3 to 6 months", ar: "كل ٣ إلى ٦ أشهر" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What gum disease is",
        ar: "ما هي أمراض اللثة",
      },
      body: {
        en: `Gum disease starts with plaque, the sticky film of bacteria that builds up on your teeth every day. If it isn't cleaned away, the gums react to it by becoming red, swollen and likely to bleed. This early stage is called gingivitis.

Gingivitis is very common, and the good news is that it's reversible. Once the plaque and tartar are removed and you clean well at home, the gums usually return to health within a few weeks.

If gingivitis isn't treated, it can move on to periodontitis. Here, the infection spreads below the gum line. The gums start to pull away from the teeth, forming pockets where more bacteria collect, and the bone that supports the teeth slowly breaks down. Over time, teeth can become loose and may eventually be lost.

Bone that's lost to gum disease doesn't usually grow back by itself, so the aim of treatment is to stop the disease and hold on to the bone and teeth you still have. The earlier we start, the more we can save.`,
        ar: `تبدأ أمراض اللثة بالبلاك، وهي طبقة لزجة من البكتيريا تتراكم على أسنانك كل يوم. إذا لم تُنظّف، تتفاعل معها اللثة فتصبح حمراء ومنتفخة وسهلة النزيف. وتُسمى هذه المرحلة المبكرة التهاب اللثة.

التهاب اللثة شائع جداً، والخبر الجيد أنه قابل للعلاج. بعد إزالة البلاك والجير والتنظيف الجيد في المنزل، تعود اللثة عادةً إلى صحتها خلال بضعة أسابيع.

إذا لم يُعالج التهاب اللثة، فقد يتطور إلى التهاب دواعم السن. في هذه المرحلة تمتد العدوى تحت خط اللثة، فتبدأ اللثة بالابتعاد عن الأسنان مكوّنة جيوباً تتجمع فيها مزيد من البكتيريا، ويتآكل العظم الداعم للأسنان ببطء. ومع الوقت قد تتخلخل الأسنان وقد تُفقد في النهاية.

العظم الذي يُفقد بسبب أمراض اللثة لا ينمو مجدداً من تلقاء نفسه عادةً، لذا يهدف العلاج إلى إيقاف المرض والحفاظ على ما تبقى من العظم والأسنان. وكلما بدأنا مبكراً، استطعنا إنقاذ المزيد.`,
      },
    },
    {
      heading: {
        en: "Signs of gum disease",
        ar: "علامات أمراض اللثة",
      },
      body: {
        en: `Gum disease is often painless, which is why so many people don't realise they have it. Look out for:

- **Bleeding gums:** when you brush, floss or eat something hard
- **Red, swollen or tender gums:** healthy gums are pale pink and firm
- **Bad breath or a bad taste:** that doesn't go away with brushing
- **Gums pulling back:** teeth looking longer than they used to
- **Gaps appearing:** between teeth that used to sit close together
- **Loose teeth:** or teeth that have shifted position
- **Pus:** between the teeth and gums
- **A change in your bite:** teeth not meeting the way they used to

Some things raise your risk:

- Smoking, which also hides bleeding and makes gum disease harder to spot
- Diabetes, especially if it's not well controlled
- Pregnancy, due to hormone changes
- Some medicines that cause dry mouth or gum swelling
- A family history of gum problems
- Crowded teeth that are hard to clean

If any of these sound familiar, book a check. Gum disease is much easier to treat early.`,
        ar: `غالباً ما تكون أمراض اللثة غير مؤلمة، ولهذا لا يدرك كثيرون أنهم مصابون بها. انتبه إلى:

- **نزيف اللثة:** عند تنظيف الأسنان بالفرشاة أو الخيط، أو عند أكل شيء صلب
- **لثة حمراء أو منتفخة أو مؤلمة:** اللثة السليمة وردية فاتحة ومتماسكة
- **رائحة أو طعم سيئ في الفم:** لا يزول بالتنظيف
- **انحسار اللثة:** فتبدو الأسنان أطول مما كانت عليه
- **ظهور فراغات:** بين أسنان كانت متقاربة
- **تخلخل الأسنان:** أو تحرك مكانها
- **خروج صديد:** بين الأسنان واللثة
- **تغير في العضّة:** فلا تلتقي الأسنان كما كانت

بعض العوامل تزيد احتمال الإصابة:

- التدخين، الذي يخفي النزيف أيضاً ويجعل اكتشاف المرض أصعب
- السكري، خاصة إذا لم يكن منضبطاً
- الحمل، بسبب التغيرات الهرمونية
- بعض الأدوية التي تسبب جفاف الفم أو انتفاخ اللثة
- وجود تاريخ عائلي لمشكلات اللثة
- تزاحم الأسنان الذي يصعّب تنظيفها

إذا بدا لك أي من هذه مألوفاً، فاحجز فحصاً. علاج أمراض اللثة أسهل بكثير في مراحلها المبكرة.`,
      },
    },
    {
      heading: {
        en: "Who needs treatment",
        ar: "من يحتاج إلى العلاج",
      },
      body: {
        en: `Gum disease can affect anyone, but it becomes more common with age. Many adults have some degree of it without knowing.

**Teens and young adults:** usually have gingivitis rather than advanced disease, often linked to brushing habits or braces. A clean and some coaching usually sorts it out.

**Adults:** periodontitis is more common from middle age. Regular checks of your gums help us spot it before it damages bone.

**People planning other treatment:** gum health needs to be stable before [dental implants](/services/dental-implants), [orthodontics](/services/orthodontics), crowns or veneers. Building on unhealthy gums shortens the life of that work.

**People with diabetes:** gum disease can make blood sugar harder to control, and the other way round. Treating your gums is part of looking after your overall health.

**Pregnant women:** pregnancy gingivitis is common. Treatment during pregnancy is safe and helps keep your gums comfortable.

If your teeth are already loose or have moved, don't assume they're lost. With treatment, many teeth can be stabilised and kept for years.`,
        ar: `يمكن أن تصيب أمراض اللثة أي شخص، لكنها تصبح أكثر شيوعاً مع التقدم في العمر. ويعاني كثير من البالغين من درجة منها دون أن يعرفوا.

**المراهقون والشباب:** يعانون عادةً من التهاب اللثة وليس من المرض المتقدم، وغالباً ما يرتبط ذلك بعادات التنظيف أو التقويم. ويكفي عادةً التنظيف وبعض الإرشاد.

**البالغون:** يصبح التهاب دواعم السن أكثر شيوعاً من منتصف العمر. والفحص المنتظم للثة يساعدنا على اكتشافه قبل أن يتلف العظم.

**من يخططون لعلاجات أخرى:** يجب أن تكون صحة اللثة مستقرة قبل [زراعة الأسنان](/services/dental-implants) أو [التقويم](/services/orthodontics) أو التيجان أو القشور. فالبناء على لثة غير سليمة يقصّر عمر هذه العلاجات.

**مرضى السكري:** قد تجعل أمراض اللثة التحكم في مستوى السكر أصعب، والعكس صحيح. وعلاج اللثة جزء من العناية بصحتك العامة.

**الحوامل:** التهاب اللثة أثناء الحمل شائع، والعلاج خلال الحمل آمن ويساعد على راحة اللثة.

إذا كانت أسنانك متخلخلة أو تحركت بالفعل، فلا تفترض أنها ضاعت. مع العلاج، يمكن تثبيت كثير من الأسنان والحفاظ عليها لسنوات.`,
      },
    },
    {
      heading: {
        en: "Treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `The right treatment depends on how far the disease has gone:

**Professional clean:** for gingivitis, a thorough [scale and polish](/services/teeth-scaling-polishing) removes plaque and tartar, and we coach you on brushing and cleaning between your teeth.

**Deep cleaning (root planing):** for periodontitis, we clean below the gum line down to the bottom of the pockets and smooth the root surfaces so the gums can reattach. This is usually done under local anaesthetic, often over two to four visits. See [deep cleaning](/services/deep-cleaning).

**Laser-assisted treatment:** our [dental laser](/technology/laser-dentistry) can help clean inflamed tissue in the pockets, with less bleeding and discomfort for many patients. It's used alongside deep cleaning, not instead of it.

**Antibiotics or antiseptic rinses:** sometimes used alongside cleaning for stubborn infections.

**Maintenance cleans:** once your gums are stable, cleans every 3 to 6 months keep the disease under control. This step matters as much as the first treatment.

**Specialist referral:** for very advanced cases, surgery to reduce deep pockets or regenerate bone may be needed. We'll refer you to a periodontist if that's the right next step.

We'll explain what we see, show you your gum measurements, and agree on a plan together.`,
        ar: `يعتمد العلاج المناسب على مدى تقدم المرض:

**التنظيف الاحترافي:** لالتهاب اللثة، يزيل [تنظيف الجير والتلميع](/services/teeth-scaling-polishing) الشامل البلاك والجير، ونرشدك إلى طريقة التنظيف بالفرشاة وما بين الأسنان.

**التنظيف العميق (تسوية الجذور):** لالتهاب دواعم السن، ننظف تحت خط اللثة حتى قاع الجيوب، ونجعل أسطح الجذور ناعمة حتى تلتصق بها اللثة من جديد. يتم ذلك عادةً تحت التخدير الموضعي، غالباً على مدى زيارتين إلى أربع زيارات. اطلع على [التنظيف العميق](/services/deep-cleaning).

**العلاج بمساعدة الليزر:** يمكن لـ[ليزر الأسنان](/technology/laser-dentistry) لدينا المساعدة في تنظيف الأنسجة الملتهبة داخل الجيوب، مع نزيف وانزعاج أقل لدى كثير من المرضى. ويُستخدم إلى جانب التنظيف العميق، وليس بديلاً عنه.

**المضادات الحيوية أو المضمضة المطهرة:** تُستخدم أحياناً مع التنظيف في حالات العدوى العنيدة.

**جلسات التنظيف الدورية:** بعد استقرار اللثة، يحافظ التنظيف كل ٣ إلى ٦ أشهر على السيطرة على المرض. وهذه الخطوة بنفس أهمية العلاج الأول.

**الإحالة إلى أخصائي:** في الحالات المتقدمة جداً، قد تحتاج إلى جراحة لتقليل الجيوب العميقة أو تجديد العظم، وسنحيلك إلى أخصائي اللثة إذا كانت هذه هي الخطوة المناسبة.

سنشرح لك ما نراه، ونريك قياسات لثتك، ونتفق معاً على الخطة.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's the usual path:

- **Gum assessment:** we measure the depth of the space between each tooth and its gum, check for bleeding and movement, and take [digital X-rays](/technology/digital-x-rays) to see the bone level.
- **Your plan:** we explain the stage of the disease, what treatment you need, how many visits it will take and the cost.
- **Home care coaching:** we show you exactly how to clean your teeth and gums, using tools that suit your mouth. This is the foundation of everything else.
- **Cleaning or deep cleaning:** done in one visit for mild cases, or over a few visits for deeper cleaning, usually one section of the mouth at a time.
- **Review:** about 6 to 12 weeks later, we measure your gums again to see how they've responded.
- **Maintenance:** we set up regular cleans, usually every 3 to 6 months, to keep things stable.

Gingivitis often settles within a few weeks. Periodontitis takes longer, and the gums continue to heal for a few months after deep cleaning. We'll track your progress with measurements so you can see the change.`,
        ar: `هذا هو المسار المعتاد:

- **تقييم اللثة:** نقيس عمق المسافة بين كل سن ولثتها، ونتحقق من النزيف والحركة، ونلتقط [صور أشعة رقمية](/technology/digital-x-rays) لرؤية مستوى العظم.
- **خطتك:** نشرح لك مرحلة المرض، والعلاج الذي تحتاجه، وعدد الزيارات، والتكلفة.
- **الإرشاد للعناية المنزلية:** نريك بالضبط كيف تنظف أسنانك ولثتك بأدوات تناسب فمك. وهذا هو أساس كل ما يليه.
- **التنظيف أو التنظيف العميق:** في زيارة واحدة للحالات البسيطة، أو على عدة زيارات للتنظيف العميق، عادةً جزء من الفم في كل مرة.
- **المراجعة:** بعد ٦ إلى ١٢ أسبوعاً تقريباً، نقيس لثتك مجدداً لنرى مدى استجابتها.
- **المتابعة:** نحدد مواعيد تنظيف منتظمة، عادةً كل ٣ إلى ٦ أشهر، للحفاظ على الاستقرار.

غالباً ما يهدأ التهاب اللثة خلال بضعة أسابيع. أما التهاب دواعم السن فيستغرق وقتاً أطول، وتستمر اللثة في التعافي لبضعة أشهر بعد التنظيف العميق. وسنتابع تقدمك بالقياسات حتى ترى التغيير بنفسك.`,
      },
    },
    {
      heading: {
        en: "Looking after your gums, and why Zaytoon",
        ar: "العناية بلثتك، ولماذا زيتون",
      },
      body: {
        en: `After deep cleaning, your gums may feel sore and your teeth sensitive for a few days. As the swelling goes down, the gums may shrink back slightly and your teeth can look a little longer. That's a sign the inflammation is settling.

Long-term, daily care is what keeps gum disease from coming back:

- Brush twice a day, angling the bristles toward the gum line
- Clean between every tooth daily with interdental brushes or floss
- Use any mouthwash we recommend, for as long as we recommend it
- Stop smoking if you can, as it's one of the biggest risks for gum disease
- Keep diabetes and other health conditions well managed
- Don't skip your maintenance visits, even when your gums feel fine

Gum disease can't always be cured for good, but it can be controlled. People who keep up with home care and regular cleans often keep their teeth for life.

Patients choose Zaytoon for gum care because we measure your gums at every stage and follow up closely, so you can see whether treatment is working. If you need a specialist, we'll tell you.

Gums bleeding or feeling sore? Book a gum check and we'll find out what's going on.`,
        ar: `بعد التنظيف العميق، قد تشعر بألم في لثتك وحساسية في أسنانك لبضعة أيام. ومع زوال الانتفاخ، قد تنكمش اللثة قليلاً وتبدو أسنانك أطول بعض الشيء، وهذه علامة على أن الالتهاب بدأ يهدأ.

على المدى الطويل، العناية اليومية هي ما يمنع عودة أمراض اللثة:

- نظّف أسنانك مرتين يومياً، مع توجيه الشعيرات نحو خط اللثة
- نظّف ما بين كل الأسنان يومياً بفرشاة ما بين الأسنان أو الخيط
- استخدم أي غسول فم نوصي به، للمدة التي نحددها
- توقف عن التدخين إن استطعت، فهو من أكبر عوامل الخطر لأمراض اللثة
- حافظ على انضباط السكري والحالات الصحية الأخرى
- لا تتخلف عن زيارات المتابعة، حتى عندما تشعر بأن لثتك بخير

لا يمكن دائماً الشفاء التام من أمراض اللثة، لكن يمكن السيطرة عليها. والذين يلتزمون بالعناية المنزلية والتنظيف المنتظم يحتفظون غالباً بأسنانهم مدى الحياة.

يختار المرضى زيتون لرعاية اللثة لأننا نقيس لثتك في كل مرحلة ونتابعك عن قرب، فترى بنفسك ما إذا كان العلاج ينجح. وإذا احتجت إلى أخصائي، فسنخبرك بذلك.

لثتك تنزف أو تؤلمك؟ احجز فحصاً للثة وسنكتشف السبب.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Can gum disease be cured?", ar: "هل يمكن الشفاء من أمراض اللثة؟" },
      answer: {
        en: "Early gum disease (gingivitis) is usually reversible. More advanced gum disease can't always be undone, but it can be controlled with treatment and regular cleans.",
        ar: "التهاب اللثة في مرحلته المبكرة قابل للعلاج عادةً. أما المرض المتقدم فلا يمكن دائماً التراجع عنه، لكن يمكن السيطرة عليه بالعلاج والتنظيف المنتظم.",
      },
    },
    {
      question: { en: "Is it normal for gums to bleed when I brush?", ar: "هل من الطبيعي أن تنزف لثتي عند التنظيف؟" },
      answer: {
        en: "No. Bleeding usually means the gums are inflamed. Keep brushing gently, and book a check so we can find the cause.",
        ar: "لا. النزيف يعني عادةً أن اللثة ملتهبة. استمر في التنظيف بلطف، واحجز فحصاً حتى نعرف السبب.",
      },
    },
    {
      question: { en: "Does deep cleaning hurt?", ar: "هل التنظيف العميق مؤلم؟" },
      answer: {
        en: "It's usually done under local anaesthetic, so you shouldn't feel pain during it. Your gums may be sore and your teeth sensitive for a few days afterwards.",
        ar: "يتم عادةً تحت التخدير الموضعي، فلا يُفترض أن تشعر بألم أثناءه. وقد تشعر بألم في اللثة وحساسية في الأسنان لبضعة أيام بعده.",
      },
    },
    {
      question: { en: "Will I lose my teeth?", ar: "هل سأفقد أسناني؟" },
      answer: {
        en: "Not necessarily. Many people with gum disease keep their teeth for years with treatment and good home care. The earlier it's treated, the better the outlook.",
        ar: "ليس بالضرورة. يحتفظ كثير من مرضى اللثة بأسنانهم لسنوات مع العلاج والعناية المنزلية الجيدة. وكلما كان العلاج مبكراً، كانت النتائج أفضل.",
      },
    },
    {
      question: { en: "How much does gum treatment cost?", ar: "كم تكلفة علاج اللثة؟" },
      answer: {
        en: "It depends on the stage of the disease and how many areas need treating. We'll give you a price after your gum assessment.",
        ar: "تعتمد التكلفة على مرحلة المرض وعدد المناطق التي تحتاج إلى علاج. سنعطيك السعر بعد تقييم لثتك.",
      },
    },
  ],
};
