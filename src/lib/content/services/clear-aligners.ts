import type { LongFormContent } from "./types";

/**
 * Long-form content for the Clear Aligners service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const clearAlignersContent: LongFormContent = {
  summary: {
    en: "Clear aligners are thin, removable trays that move your teeth a little at a time. They're hard to spot, you take them out to eat, and each set is made from a 3D scan of your teeth. Treatment is planned and overseen by our orthodontist, Dr. Nishad Methar, and most cases take between 6 and 18 months.",
    ar: "التقويم الشفاف قوالب رقيقة قابلة للإزالة تحرّك أسنانك تدريجياً. يصعب ملاحظتها، وتخلعها عند الأكل، وتُصنع كل مجموعة منها من مسح ثلاثي الأبعاد لأسنانك. يخطط للعلاج ويشرف عليه أخصائي التقويم لدينا د. نشاد ميثار، وتستغرق معظم الحالات ما بين ٦ و١٨ شهراً.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "6 to 18 months", ar: "من ٦ إلى ١٨ شهراً" },
    },
    {
      label: { en: "Daily wear", ar: "ساعات الارتداء" },
      value: { en: "20 to 22 hours a day", ar: "من ٢٠ إلى ٢٢ ساعة يومياً" },
    },
    {
      label: { en: "New trays", ar: "تغيير القوالب" },
      value: { en: "Every 1 to 2 weeks", ar: "كل أسبوع إلى أسبوعين" },
    },
    {
      label: { en: "Led by", ar: "بإشراف" },
      value: { en: "Dr. Nishad Methar, Orthodontist", ar: "د. نشاد ميثار، أخصائي التقويم" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What clear aligners are",
        ar: "ما هو التقويم الشفاف",
      },
      body: {
        en: `Clear aligners are a way of straightening teeth without brackets or wires. You wear a series of custom trays made from thin, clear plastic. Each set is shaped slightly differently from the last, and when you switch to the next one, your teeth shift a small step toward where we've planned them to go.

Because they're clear and fit closely, most people won't notice you're wearing them unless you tell them. You take them out to eat, drink anything other than water, and brush your teeth, which keeps daily life pretty normal.

The plan behind them matters more than the plastic. Every case at Zaytoon starts with a scan on our [intraoral 3D scanner](/technology/intraoral-3d-scanner), and Dr. Nishad Methar, our orthodontist, maps out how each tooth should move from start to finish. You'll see a preview of that movement before treatment begins.

Aligners are one of the options we offer within [orthodontics](/services/orthodontics). For some bites, braces do the job better, and we'll tell you honestly which one suits you.`,
        ar: `التقويم الشفاف طريقة لتعديل الأسنان دون حاصرات أو أسلاك. ترتدي سلسلة من القوالب المصنوعة خصيصاً لك من بلاستيك رقيق وشفاف. تختلف كل مجموعة قليلاً عن التي قبلها، وعندما تنتقل إلى المجموعة التالية تتحرك أسنانك خطوة صغيرة نحو المكان الذي خططنا له.

لأنها شفافة وتلتصق بالأسنان بدقة، لن يلاحظ معظم الناس أنك ترتديها ما لم تخبرهم. تخلعها عند الأكل وعند شرب أي شيء غير الماء وعند تنظيف أسنانك، فتبقى حياتك اليومية طبيعية إلى حد كبير.

الخطة التي تقف خلفها أهم من البلاستيك نفسه. تبدأ كل حالة في زيتون بمسح على [الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، ثم يرسم أخصائي التقويم د. نشاد ميثار حركة كل سن من البداية إلى النهاية. وسترى معاينة لهذه الحركة قبل بدء العلاج.

التقويم الشفاف أحد الخيارات التي نقدمها ضمن [تقويم الأسنان](/services/orthodontics). في بعض أنواع العضّة يكون التقويم الثابت أنسب، وسنخبرك بصراحة أيهما يناسبك.`,
      },
    },
    {
      heading: {
        en: "What aligners can fix",
        ar: "ما الذي يعالجه التقويم الشفاف",
      },
      body: {
        en: `Aligners handle a wide range of everyday orthodontic problems. These are the ones we treat with them most often:

- **Crowding:** teeth that overlap or twist because there isn't quite enough room
- **Gaps:** spaces between teeth, including a gap between the front two
- **Mild to moderate bite problems:** some overbites, underbites, crossbites and open bites
- **Relapse after braces:** teeth that have drifted back since earlier treatment
- **Lining up teeth before other work:** for example, before [porcelain veneers](/services/porcelain-veneers) or an implant

Signs it might be worth getting checked:

- You avoid smiling in photos because of how your teeth sit
- Food keeps getting stuck in the same tight spots
- Your teeth look more crooked than they did a few years ago
- You bite your cheek or feel your bite is off

Some problems are harder with aligners alone, like large jaw differences or teeth that need a lot of rotation or vertical movement. In those cases braces, or aligners with extra help, usually give a better result. We'll explain this at your consultation rather than promise something aligners can't deliver.`,
        ar: `يعالج التقويم الشفاف مجموعة واسعة من مشكلات التقويم الشائعة. هذه أكثر الحالات التي نعالجها به:

- **التزاحم:** أسنان متراكبة أو ملتفة لعدم وجود مساحة كافية
- **الفراغات:** مسافات بين الأسنان، بما فيها الفراغ بين السنين الأماميتين
- **مشكلات العضّة البسيطة إلى المتوسطة:** بعض حالات العضّة العميقة والعكسية والمتصالبة والمفتوحة
- **عودة الأسنان بعد تقويم سابق:** أسنان تحركت مجدداً بعد علاج سابق
- **ترتيب الأسنان قبل علاجات أخرى:** مثلاً قبل [قشور البورسلين](/services/porcelain-veneers) أو الزراعة

علامات تستحق الفحص:

- تتجنب الابتسام في الصور بسبب شكل أسنانك
- يعلق الطعام باستمرار في الأماكن الضيقة نفسها
- تبدو أسنانك أكثر اعوجاجاً مما كانت عليه قبل سنوات
- تعض خدك أو تشعر أن عضتك غير مريحة

بعض المشكلات أصعب مع التقويم الشفاف وحده، مثل الفروق الكبيرة بين الفكين أو الأسنان التي تحتاج إلى دوران كبير أو حركة رأسية. في هذه الحالات يعطي التقويم الثابت، أو التقويم الشفاف مع وسائل مساعدة، نتيجة أفضل عادةً. سنشرح لك ذلك في الاستشارة بدلاً من أن نعدك بما لا يستطيع التقويم الشفاف تحقيقه.`,
      },
    },
    {
      heading: {
        en: "Who aligners suit, and the right age",
        ar: "لمن يناسب التقويم الشفاف، والعمر المناسب",
      },
      body: {
        en: `Aligners work best for people who'll wear them as told. That's the honest deciding factor, more than age.

**Adults:** the most common aligner patients. If you work with people all day, or simply don't want braces showing, aligners fit around your life. There's no upper age limit as long as your teeth and gums are healthy.

**Teens:** aligners can work well once most adult teeth are through, usually from around 12 or 13. The trays only move teeth when they're in, so we'll talk honestly with you and your parents about whether wearing them 20 to 22 hours a day is realistic.

**Younger children:** most children under 12 are better suited to [early orthodontic treatment](/services/early-orthodontic-treatment) or braces, because their teeth and jaws are still changing fast.

Aligners are a good match if you:

- Want treatment that's hard to notice
- Are happy to take trays out to eat and put them straight back in
- Can keep track of switching trays on schedule
- Have a healthy mouth with no untreated decay or gum disease

If you have active gum problems or cavities, we'll treat those first. Teeth should only be moved once the foundation is healthy.`,
        ar: `ينجح التقويم الشفاف أكثر مع من يلتزم بارتدائه كما هو مطلوب. هذا هو العامل الحاسم بصراحة، أكثر من العمر.

**البالغون:** هم أكثر من يختار التقويم الشفاف. إذا كان عملك يتطلب التعامل مع الناس طوال اليوم، أو ببساطة لا تريد أن يظهر التقويم، فالتقويم الشفاف يتأقلم مع حياتك. لا يوجد حد أعلى للعمر ما دامت أسنانك ولثتك بصحة جيدة.

**المراهقون:** يمكن أن ينجح التقويم الشفاف معهم بعد ظهور معظم الأسنان الدائمة، عادةً من عمر ١٢ أو ١٣ سنة. لا تحرك القوالب الأسنان إلا عندما تكون في الفم، لذلك سنتحدث بصراحة معك ومع والديك حول ما إذا كان ارتداؤها من ٢٠ إلى ٢٢ ساعة يومياً أمراً واقعياً.

**الأطفال الأصغر سناً:** يناسب معظم الأطفال تحت ١٢ سنة [علاج التقويم المبكر](/services/early-orthodontic-treatment) أو التقويم الثابت، لأن أسنانهم وفكوكهم ما زالت تتغير بسرعة.

التقويم الشفاف مناسب لك إذا كنت:

- تريد علاجاً يصعب ملاحظته
- لا تمانع خلع القوالب عند الأكل وإعادتها مباشرة بعده
- تستطيع الالتزام بتغيير القوالب في مواعيدها
- لديك فم سليم دون تسوس أو أمراض لثة غير معالجة

إذا كانت لديك مشكلات نشطة في اللثة أو تسوس، فسنعالجها أولاً. لا يجب تحريك الأسنان إلا بعد أن يكون الأساس سليماً.`,
      },
    },
    {
      heading: {
        en: "Aligners or braces?",
        ar: "التقويم الشفاف أم الثابت؟",
      },
      body: {
        en: `Both straighten teeth well. The difference is in how they fit into your day, and which movements they handle best.

**Clear aligners:**

- Nearly invisible and removable
- No food restrictions, since you take them out to eat
- Fewer emergency visits, as there are no brackets to come loose
- Only work when you wear them, so discipline matters

**Fixed braces:**

- Always working, with nothing to remember
- Often better for complex bites and big movements
- Need some care with hard and sticky foods
- Available as [metal braces](/services/metal-braces) or tooth-coloured [ceramic braces](/services/ceramic-braces)

Many aligner cases also use small tooth-coloured bumps called attachments, bonded to a few teeth. They give the trays something to grip so they can move teeth more precisely, and they're removed at the end.

If both would work for you, the choice is yours. If one would clearly give a better result, we'll say so and explain why.`,
        ar: `كلاهما يعدّل الأسنان بشكل جيد. يكمن الفرق في طريقة تأقلم كل منهما مع يومك، وفي الحركات التي يتقنها كل منهما.

**التقويم الشفاف:**

- شبه غير مرئي وقابل للإزالة
- لا قيود على الطعام، لأنك تخلعه عند الأكل
- زيارات طارئة أقل، لعدم وجود حاصرات قد تنفك
- لا يعمل إلا عند ارتدائه، لذا يحتاج إلى التزام

**التقويم الثابت:**

- يعمل دائماً دون أن تحتاج إلى تذكّر شيء
- غالباً أفضل للحالات المعقدة والحركات الكبيرة
- يحتاج إلى بعض الحذر مع الأطعمة الصلبة واللزجة
- متوفر بنوعين: [التقويم المعدني](/services/metal-braces) و[التقويم الخزفي](/services/ceramic-braces) بلون الأسنان

تستخدم كثير من حالات التقويم الشفاف نتوءات صغيرة بلون الأسنان تُسمى الملحقات، تُثبّت على بعض الأسنان. تمنح القوالب نقطة إمساك لتحريك الأسنان بدقة أكبر، وتُزال في نهاية العلاج.

إذا كان الخياران مناسبين لك فالقرار قرارك. وإذا كان أحدهما سيعطي نتيجة أفضل بوضوح، فسنخبرك بذلك ونشرح السبب.`,
      },
    },
    {
      heading: {
        en: "How treatment works and how long it takes",
        ar: "خطوات العلاج ومدته",
      },
      body: {
        en: `Here's the usual journey, from first scan to final retainer:

- **Consultation and scan:** we look at your teeth, gums and bite, then take a digital scan in place of messy impression trays. It takes a few minutes and nothing goes down your throat.
- **Your digital plan:** Dr. Nishad Methar plans each stage of movement. We show you the expected result, the number of trays, the timeline and the cost before you commit.
- **Fitting day:** we bond any attachments, fit your first trays and show you how to put them in, take them out and clean them.
- **Switching trays:** you move to a new set every 1 to 2 weeks, as we tell you.
- **Check-ups:** we see you every 6 to 10 weeks to make sure your teeth are tracking to plan. If they drift off course, we can rescan and adjust.
- **Finishing:** once your teeth are in place, attachments are polished off and we fit your retainers.

Most aligner treatments take 6 to 18 months. Small corrections can be quicker. More complex cases, or ones that need refinement trays at the end, take longer. The biggest thing that keeps you on schedule is wear time: trays left in the case don't move teeth.`,
        ar: `هذه هي الرحلة المعتادة، من أول مسح حتى المثبّت النهائي:

- **الاستشارة والمسح:** نفحص أسنانك ولثتك وعضتك، ثم نأخذ مسحاً رقمياً بدلاً من قوالب الطبعات المزعجة. يستغرق الأمر بضع دقائق ولا يصل شيء إلى حلقك.
- **خطتك الرقمية:** يخطط د. نشاد ميثار لكل مرحلة من مراحل الحركة. نعرض عليك النتيجة المتوقعة وعدد القوالب والمدة والتكلفة قبل أن تلتزم.
- **يوم التركيب:** نثبت الملحقات إن وجدت، ونركّب أول مجموعة من القوالب، ونعلمك طريقة وضعها وخلعها وتنظيفها.
- **تغيير القوالب:** تنتقل إلى مجموعة جديدة كل أسبوع إلى أسبوعين حسب تعليماتنا.
- **المراجعات:** نراك كل ٦ إلى ١٠ أسابيع للتأكد من أن أسنانك تتحرك وفق الخطة. وإذا انحرفت عنها، يمكننا إعادة المسح وتعديل الخطة.
- **الإنهاء:** عندما تستقر الأسنان في مكانها نزيل الملحقات ونلمّع الأسنان، ثم نركّب المثبتات.

تستغرق معظم علاجات التقويم الشفاف من ٦ إلى ١٨ شهراً. قد تكون التصحيحات البسيطة أسرع، بينما تستغرق الحالات المعقدة أو التي تحتاج إلى قوالب تحسين في النهاية وقتاً أطول. أهم ما يبقيك على الجدول هو ساعات الارتداء: القوالب المتروكة في علبتها لا تحرك الأسنان.`,
      },
    },
    {
      heading: {
        en: "Living with aligners, and why Zaytoon",
        ar: "الحياة مع التقويم الشفاف، ولماذا زيتون",
      },
      body: {
        en: `The first day or two in each new set usually feels tight. That pressure means the trays are working, and it fades quickly.

A few habits make treatment go smoothly:

- **Take trays out to eat or drink anything but water.** Tea, coffee and juice can stain trays and trap sugar against your teeth.
- **Brush before putting them back in.** Food trapped under a tray sits against your teeth for hours.
- **Clean the trays gently** with a soft brush and cool water. Hot water can warp them.
- **Always use the case.** Most lost aligners are wrapped in a napkin and thrown away by accident.
- **Wear your retainer afterwards.** Teeth tend to drift back, especially in the first year, so retainers protect the result you've worked for. See [retainers](/services/retainers) for how they work.

Patients choose Zaytoon for aligners because their treatment is planned by an orthodontist, Dr. Nishad Methar, rather than a remote lab. You see us in person through every stage, and if something isn't going to plan, we catch it early.

Thinking about straightening your teeth? Book a consultation and we'll show you what your plan could look like.`,
        ar: `يكون اليوم أو اليومان الأولان مع كل مجموعة جديدة مشدودين عادةً. هذا الضغط يعني أن القوالب تعمل، ويزول سريعاً.

بعض العادات تجعل العلاج يسير بسلاسة:

- **اخلع القوالب عند الأكل أو شرب أي شيء غير الماء.** قد يصبغ الشاي والقهوة والعصير القوالب ويحبس السكر على أسنانك.
- **نظّف أسنانك قبل إعادتها.** الطعام العالق تحت القالب يبقى على أسنانك لساعات.
- **نظّف القوالب بلطف** بفرشاة ناعمة وماء بارد، فالماء الساخن قد يشوهها.
- **استخدم العلبة دائماً.** معظم القوالب المفقودة لُفّت في منديل ورُميت بالخطأ.
- **ارتدِ المثبّت بعد العلاج.** تميل الأسنان إلى العودة، خاصة في السنة الأولى، والمثبتات تحمي النتيجة التي تعبت من أجلها. اطلع على [المثبتات](/services/retainers) لمعرفة طريقة عملها.

يختار المرضى زيتون للتقويم الشفاف لأن علاجهم يخطط له أخصائي تقويم، د. نشاد ميثار، وليس مختبراً عن بعد. نراك شخصياً في كل مرحلة، وإذا لم يسر شيء وفق الخطة فإننا نكتشفه مبكراً.

تفكر في تعديل أسنانك؟ احجز استشارتك وسنعرض لك كيف يمكن أن تبدو خطتك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Do clear aligners hurt?", ar: "هل التقويم الشفاف مؤلم؟" },
      answer: {
        en: "Most people feel pressure for a day or two with each new set, which is a sign the trays are working. It's usually milder than braces and settles quickly.",
        ar: "يشعر معظم الناس بضغط ليوم أو يومين مع كل مجموعة جديدة، وهذه علامة على أن القوالب تعمل. يكون عادةً أخف من التقويم الثابت ويزول سريعاً.",
      },
    },
    {
      question: { en: "Can people tell I'm wearing aligners?", ar: "هل سيلاحظ الناس أنني أرتدي التقويم؟" },
      answer: {
        en: "Very few will notice unless they're looking closely. If you have attachments, they're tooth-coloured and small.",
        ar: "قليلون جداً سيلاحظون ذلك ما لم ينظروا عن قرب. وإذا كانت لديك ملحقات، فهي صغيرة وبلون الأسنان.",
      },
    },
    {
      question: { en: "What if I lose or break a tray?", ar: "ماذا لو فقدت قالباً أو كسرته؟" },
      answer: {
        en: "Call us. Usually you'll move to the next set early or wear the previous one while we arrange a replacement, so your progress isn't lost.",
        ar: "اتصل بنا. غالباً ستنتقل إلى المجموعة التالية مبكراً أو ترتدي السابقة حتى نرتب بديلاً، فلا يضيع تقدمك.",
      },
    },
    {
      question: { en: "Can I eat with aligners in?", ar: "هل يمكنني الأكل وأنا أرتدي التقويم؟" },
      answer: {
        en: "No, take them out to eat and to drink anything but plain water. Brush your teeth, then put them straight back in.",
        ar: "لا، اخلعها عند الأكل وعند شرب أي شيء غير الماء. نظّف أسنانك ثم أعدها مباشرة.",
      },
    },
    {
      question: { en: "How much do clear aligners cost?", ar: "كم تكلفة التقويم الشفاف؟" },
      answer: {
        en: "It depends on how complex your case is and how many trays you need. You'll get a clear price with your digital plan before you commit.",
        ar: "تعتمد التكلفة على مدى تعقيد حالتك وعدد القوالب التي تحتاجها. ستحصل على سعر واضح مع خطتك الرقمية قبل أن تلتزم.",
      },
    },
  ],
};
