import type { LongFormContent } from "./types";

/**
 * Long-form content for the Ceramic Braces service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const ceramicBracesContent: LongFormContent = {
  summary: {
    en: "Ceramic braces work just like metal braces, but the brackets are tooth-coloured, so they blend in with your smile. Because they're fixed, they handle complex bites well, and they're much less noticeable in photos and conversation. Treatment is planned and overseen by our orthodontist, Dr. Nishad Methar, and usually takes 12 to 24 months.",
    ar: "يعمل التقويم الخزفي تماماً مثل التقويم المعدني، لكن حاصراته بلون الأسنان فتندمج مع ابتسامتك. ولأنه ثابت فهو يعالج العضّة المعقدة جيداً، ويكون أقل ظهوراً بكثير في الصور وأثناء الحديث. يخطط للعلاج ويشرف عليه أخصائي التقويم لدينا د. نشاد ميثار، ويستغرق عادةً من ١٢ إلى ٢٤ شهراً.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "Usually 12 to 24 months", ar: "عادةً من ١٢ إلى ٢٤ شهراً" },
    },
    {
      label: { en: "Look", ar: "المظهر" },
      value: { en: "Tooth-coloured brackets", ar: "حاصرات بلون الأسنان" },
    },
    {
      label: { en: "Check-ups", ar: "المراجعات" },
      value: { en: "Every 6 to 10 weeks", ar: "كل ٦ إلى ١٠ أسابيع" },
    },
    {
      label: { en: "Led by", ar: "بإشراف" },
      value: { en: "Dr. Nishad Methar, Orthodontist", ar: "د. نشاد ميثار، أخصائي التقويم" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What ceramic braces are",
        ar: "ما هو التقويم الخزفي",
      },
      body: {
        en: `Ceramic braces are fixed braces with brackets made from a clear or tooth-coloured ceramic instead of metal. They're bonded to the front of each tooth and connected by a wire, exactly like [metal braces](/services/metal-braces). The difference is how they look.

Because the brackets match the colour of your teeth, they're much harder to spot from a normal speaking distance. Many adults and older teens choose them for that reason. Some systems also use a tooth-coloured or frosted wire to make them even more discreet.

Ceramic braces are just as good at moving teeth as metal ones. They handle crowding, gaps and bite problems, including complex cases that may not suit [clear aligners](/services/clear-aligners). And since they're fixed, they work all day without you needing to remember to wear them.

Every case at Zaytoon is planned and overseen by Dr. Nishad Methar, our orthodontist. Ceramic braces are one of the options we offer within [orthodontics](/services/orthodontics).`,
        ar: `التقويم الخزفي تقويم ثابت بحاصرات مصنوعة من خزف شفاف أو بلون الأسنان بدلاً من المعدن. تُثبّت الحاصرات على واجهة كل سن وتتصل بسلك، تماماً مثل [التقويم المعدني](/services/metal-braces). والفرق في المظهر.

لأن الحاصرات تطابق لون أسنانك، يصعب ملاحظتها كثيراً من مسافة الحديث العادية، ولهذا يختارها كثير من البالغين والمراهقين الأكبر سناً. وتستخدم بعض الأنظمة أيضاً سلكاً بلون الأسنان أو مطفأ اللمعان ليكون التقويم أقل ظهوراً.

التقويم الخزفي يحرك الأسنان بكفاءة التقويم المعدني نفسها. فهو يعالج التزاحم والفراغات ومشكلات العضّة، بما فيها الحالات المعقدة التي قد لا يناسبها [التقويم الشفاف](/services/clear-aligners). وبما أنه ثابت، فهو يعمل طوال اليوم دون أن تحتاج إلى تذكّر ارتدائه.

في زيتون يخطط لكل حالة ويشرف عليها د. نشاد ميثار، أخصائي التقويم لدينا. والتقويم الخزفي أحد الخيارات التي نقدمها ضمن [تقويم الأسنان](/services/orthodontics).`,
      },
    },
    {
      heading: {
        en: "What they can fix",
        ar: "ما الذي يعالجه",
      },
      body: {
        en: `Ceramic braces treat the same range of problems as metal braces:

- **Crowding:** overlapping or twisted teeth
- **Gaps:** spaces between teeth
- **Overbite or deep bite:** upper teeth covering too much of the lower ones
- **Underbite and crossbite:** teeth meeting the wrong way
- **Open bite:** front teeth that don't touch when you close
- **Rotated teeth:** which can be harder to correct with aligners

Signs you might benefit from orthodontic treatment:

- You feel self-conscious about crooked or uneven teeth
- Your teeth have shifted since earlier treatment
- You often bite your cheek or find chewing awkward
- Food keeps getting trapped in tight spots

If you want fixed braces but would rather they didn't stand out, ceramic is usually the best middle ground. For very heavy bite correction, Dr. Nishad Methar may sometimes suggest metal brackets on the lower teeth, where they're less visible and take more force. We'll explain if that applies to you.`,
        ar: `يعالج التقويم الخزفي نفس المشكلات التي يعالجها التقويم المعدني:

- **التزاحم:** أسنان متراكبة أو ملتفة
- **الفراغات:** مسافات بين الأسنان
- **العضّة العميقة:** تغطي الأسنان العلوية جزءاً كبيراً من السفلية
- **العضّة العكسية والمتصالبة:** التقاء الأسنان بطريقة خاطئة
- **العضّة المفتوحة:** الأسنان الأمامية لا تتلامس عند الإطباق
- **الأسنان الملتفة:** التي قد يصعب تصحيحها بالتقويم الشفاف

علامات تدل على أنك قد تستفيد من التقويم:

- تشعر بالحرج من أسنانك المعوجة أو غير المتساوية
- تحركت أسنانك بعد علاج سابق
- تعض خدك كثيراً أو تجد المضغ صعباً
- يعلق الطعام باستمرار في الأماكن الضيقة

إذا كنت تريد تقويماً ثابتاً لكنك تفضل ألا يكون لافتاً، فالتقويم الخزفي غالباً هو الحل الوسط الأفضل. وفي حالات تصحيح العضّة الكبيرة جداً، قد يقترح د. نشاد ميثار أحياناً حاصرات معدنية على الأسنان السفلية، حيث تكون أقل ظهوراً وتتحمل قوة أكبر. وسنوضح لك ذلك إن كان ينطبق عليك.`,
      },
    },
    {
      heading: {
        en: "Who they suit, and the right age",
        ar: "لمن يناسب، والعمر المناسب",
      },
      body: {
        en: `**Adults:** ceramic braces are popular with adults who want fixed braces but work with the public, give presentations or simply prefer a discreet look. There's no upper age limit, as long as your teeth and gums are healthy.

**Older teens:** a good choice for teens who care about how their braces look and would rather not rely on aligners. Most adult teeth need to be through before full braces go on, usually from around 11 to 13.

**Younger children:** most children under 11 are better suited to [early orthodontic treatment](/services/early-orthodontic-treatment) if they need anything at all, or to metal braces, which are a little tougher for young, active mouths.

Ceramic braces are a good fit if you:

- Want fixed braces that are hard to notice
- Have a bite problem that aligners may not handle as well
- Are happy to be a little careful with food, as with any fixed braces
- Don't mind avoiding strongly coloured foods and drinks, which can stain the elastic ties

We'll treat any decay or gum problems first, so your teeth move on a healthy base.`,
        ar: `**البالغون:** التقويم الخزفي شائع لدى البالغين الذين يريدون تقويماً ثابتاً لكنهم يتعاملون مع الجمهور، أو يقدمون عروضاً، أو ببساطة يفضلون مظهراً غير لافت. ولا يوجد حد أعلى للعمر ما دامت أسنانك ولثتك بصحة جيدة.

**المراهقون الأكبر سناً:** خيار جيد للمراهقين الذين يهتمون بمظهر التقويم ويفضلون عدم الاعتماد على التقويم الشفاف. ويجب أن تكون معظم الأسنان الدائمة قد ظهرت قبل تركيب التقويم الكامل، عادةً من عمر ١١ إلى ١٣ سنة تقريباً.

**الأطفال الأصغر سناً:** يناسب معظم الأطفال دون ١١ سنة [علاج التقويم المبكر](/services/early-orthodontic-treatment) إذا احتاجوا إلى أي علاج أصلاً، أو التقويم المعدني الذي يتحمل أكثر قليلاً مع نشاط الصغار.

التقويم الخزفي مناسب لك إذا كنت:

- تريد تقويماً ثابتاً يصعب ملاحظته
- لديك مشكلة في العضّة قد لا يعالجها التقويم الشفاف بالكفاءة نفسها
- لا تمانع الحذر قليلاً مع الطعام، كما هو الحال مع أي تقويم ثابت
- لا تمانع تجنب الأطعمة والمشروبات ذات الألوان القوية التي قد تصبغ الأربطة المطاطية

سنعالج أي تسوس أو مشكلات في اللثة أولاً، حتى تتحرك أسنانك على أساس سليم.`,
      },
    },
    {
      heading: {
        en: "Ceramic, metal or aligners?",
        ar: "خزفي أم معدني أم شفاف؟",
      },
      body: {
        en: `All three straighten teeth well. Here's how they compare:

**Ceramic braces:**

- Tooth-coloured and discreet
- Fixed, so they work all day
- Handle complex movements well
- Brackets are slightly larger than metal, and the clear ties can stain if not cared for

**Metal braces:**

- The most visible option
- Very tough and hard-wearing
- Good for younger patients and heavy bite correction
- See [metal braces](/services/metal-braces)

**Clear aligners:**

- Nearly invisible and removable
- Only work when worn 20 to 22 hours a day
- Best for mild to moderate cases
- See [clear aligners](/services/clear-aligners)

Ceramic brackets are very strong, but they can chip if you bite something hard, and they're a little more careful to remove at the end. We take this into account when planning.

At your consultation, Dr. Nishad Methar will tell you which options suit your bite. If more than one would work, the choice is yours.`,
        ar: `الخيارات الثلاثة تعدّل الأسنان بشكل جيد. وهذه مقارنة بينها:

**التقويم الخزفي:**

- بلون الأسنان وغير لافت
- ثابت، فيعمل طوال اليوم
- يتعامل مع الحركات المعقدة جيداً
- حاصراته أكبر قليلاً من المعدنية، وقد تتصبغ الأربطة الشفافة إذا لم يُعتنَ بها

**التقويم المعدني:**

- الخيار الأكثر ظهوراً
- متين جداً ويتحمل الاستخدام
- مناسب للمرضى الأصغر سناً ولتصحيح العضّة الكبير
- اطلع على [التقويم المعدني](/services/metal-braces)

**التقويم الشفاف:**

- شبه غير مرئي وقابل للإزالة
- لا يعمل إلا عند ارتدائه من ٢٠ إلى ٢٢ ساعة يومياً
- الأنسب للحالات البسيطة والمتوسطة
- اطلع على [التقويم الشفاف](/services/clear-aligners)

الحاصرات الخزفية قوية جداً، لكنها قد تتكسر إذا عضضت على شيء صلب، وتحتاج إزالتها في النهاية إلى عناية أكبر قليلاً. ونأخذ ذلك في الاعتبار عند التخطيط.

في الاستشارة سيخبرك د. نشاد ميثار بالخيارات التي تناسب عضتك. وإذا كان أكثر من خيار مناسباً، فالقرار لك.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's the usual journey:

- **Consultation:** Dr. Nishad Methar assesses your teeth, bite and face. We take a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner), photos and X-rays.
- **Your plan:** we explain the movements needed, the expected timeline and the cost. You decide when to start.
- **Fitting:** the ceramic brackets are bonded to your teeth and the wire is placed. It takes about one to two hours, with no injections.
- **Settling in:** we show you how to clean around the brackets and give you wax for any rubbing.
- **Adjustments:** every 6 to 10 weeks we check progress, change the wire and replace the elastic ties. Fresh ties also keep the braces looking clean.
- **Removal:** brackets are carefully removed, and your teeth are polished.
- **Retainers:** fitted at the end to hold your new smile in place. See [retainers](/services/retainers).

Most treatments take 12 to 24 months. Simpler cases can be quicker, and complex bite correction takes longer. Wearing elastics as instructed and keeping your appointments make the biggest difference to your timeline.`,
        ar: `هذه هي الرحلة المعتادة:

- **الاستشارة:** يقيّم د. نشاد ميثار أسنانك وعضتك ووجهك، ونأخذ مسحاً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) وصوراً وأشعة.
- **خطتك:** نشرح الحركات المطلوبة والمدة المتوقعة والتكلفة، وتقرر أنت متى تبدأ.
- **التركيب:** تُثبّت الحاصرات الخزفية على أسنانك ويوضع السلك. يستغرق ذلك نحو ساعة إلى ساعتين، دون حقن.
- **الاعتياد:** نعلمك طريقة التنظيف حول الحاصرات، ونعطيك شمعاً لأي احتكاك.
- **جلسات الضبط:** كل ٦ إلى ١٠ أسابيع نتابع التقدم، ونغير السلك والأربطة المطاطية. والأربطة الجديدة تحافظ أيضاً على مظهر التقويم نظيفاً.
- **الإزالة:** تُزال الحاصرات بعناية وتُلمّع أسنانك.
- **المثبتات:** تُركّب في النهاية لتحافظ على ابتسامتك الجديدة. اطلع على [المثبتات](/services/retainers).

تستغرق معظم العلاجات من ١٢ إلى ٢٤ شهراً. قد تكون الحالات الأبسط أسرع، بينما يستغرق تصحيح العضّة المعقدة وقتاً أطول. وارتداء الأربطة المطاطية حسب التعليمات والالتزام بالمواعيد هما أكثر ما يؤثر على مدة علاجك.`,
      },
    },
    {
      heading: {
        en: "Caring for ceramic braces, and why Zaytoon",
        ar: "العناية بالتقويم الخزفي، ولماذا زيتون",
      },
      body: {
        en: `The first few days usually feel tight and a little sore. Soft food and regular pain relief help, and the soreness fades quickly.

To keep your braces working well and looking discreet:

- **Watch staining foods and drinks:** coffee, tea, curry, cola and smoking can stain the clear elastic ties. Rinse with water after them, or choose lighter options.
- **Brush after meals:** clean above and below each bracket, and use interdental brushes between teeth.
- **Avoid hard and sticky food:** nuts, ice, hard sweets and chewing gum can chip brackets or bend wires.
- **Cut crunchy food:** slice apples and carrots into small pieces.
- **Wear a mouthguard for sport.**
- **Call us if something breaks:** cover sharp bits with wax in the meantime.

Once treatment is done, wear your retainers as told. Teeth tend to drift back, especially in the first year, and retainers protect the result you've worked for.

Patients choose Zaytoon for ceramic braces because they get a discreet option without giving up the control of fixed braces, with an orthodontist, Dr. Nishad Methar, planning and checking every stage.

Want braces that don't steal the spotlight? Book a consultation and we'll talk through your options.`,
        ar: `تكون الأيام الأولى عادةً مشدودة مع ألم خفيف. تساعد الأطعمة الطرية والمسكنات العادية، ويزول الألم سريعاً.

للحفاظ على فعالية التقويم ومظهره غير اللافت:

- **انتبه للأطعمة والمشروبات الصابغة:** القهوة والشاي والكاري والمشروبات الغازية الداكنة والتدخين قد تصبغ الأربطة الشفافة. اشطف فمك بالماء بعدها، أو اختر بدائل أفتح.
- **نظّف أسنانك بعد الوجبات:** فوق كل حاصرة وتحتها، واستخدم فرشاة ما بين الأسنان.
- **تجنب الأطعمة الصلبة واللزجة:** المكسرات والثلج والحلوى الصلبة والعلكة قد تكسر الحاصرات أو تثني الأسلاك.
- **قطّع الأطعمة المقرمشة:** قطّع التفاح والجزر إلى قطع صغيرة.
- **ارتدِ واقي الفم في الرياضة.**
- **اتصل بنا إذا انكسر شيء:** وغطِّ الأجزاء الحادة بالشمع في الأثناء.

بعد انتهاء العلاج، ارتدِ المثبتات كما نخبرك. فالأسنان تميل إلى العودة، خاصة في السنة الأولى، والمثبتات تحمي النتيجة التي تعبت من أجلها.

يختار المرضى زيتون للتقويم الخزفي لأنهم يحصلون على خيار غير لافت دون التخلي عن دقة التقويم الثابت، مع أخصائي تقويم، د. نشاد ميثار، يخطط لكل مرحلة ويتابعها.

تريد تقويماً لا يلفت الأنظار؟ احجز استشارتك وسنتحدث عن خياراتك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Are ceramic braces as effective as metal?", ar: "هل التقويم الخزفي بفعالية المعدني؟" },
      answer: {
        en: "Yes, for most cases. They move teeth the same way. For very heavy bite correction, metal may sometimes be used on the lower teeth, and we'll tell you if that applies.",
        ar: "نعم، في معظم الحالات، فهو يحرك الأسنان بالطريقة نفسها. وفي حالات تصحيح العضّة الكبيرة جداً، قد تُستخدم حاصرات معدنية أحياناً على الأسنان السفلية، وسنخبرك إن كان ذلك ينطبق عليك.",
      },
    },
    {
      question: { en: "Do ceramic braces stain?", ar: "هل يتصبغ التقويم الخزفي؟" },
      answer: {
        en: "The ceramic brackets themselves resist staining well. The clear elastic ties can pick up colour from coffee, tea, curry and smoking, but they're replaced at each adjustment.",
        ar: "تقاوم الحاصرات الخزفية نفسها التصبغ جيداً. أما الأربطة المطاطية الشفافة فقد تكتسب لوناً من القهوة والشاي والكاري والتدخين، لكنها تُستبدل في كل جلسة ضبط.",
      },
    },
    {
      question: { en: "Do they hurt more than metal braces?", ar: "هل هو أكثر إيلاماً من المعدني؟" },
      answer: {
        en: "No. You'll feel the same pressure and mild soreness for a few days after fitting and adjustments, whichever type you choose.",
        ar: "لا. ستشعر بالضغط نفسه وألم خفيف لبضعة أيام بعد التركيب وجلسات الضبط، أياً كان النوع الذي تختاره.",
      },
    },
    {
      question: { en: "Can I eat normally?", ar: "هل يمكنني الأكل بشكل طبيعي؟" },
      answer: {
        en: "Mostly, yes. Avoid hard and sticky foods, cut crunchy food into small pieces, and rinse after strongly coloured foods and drinks.",
        ar: "في الغالب نعم. تجنب الأطعمة الصلبة واللزجة، وقطّع الأطعمة المقرمشة إلى قطع صغيرة، واشطف فمك بعد الأطعمة والمشروبات ذات الألوان القوية.",
      },
    },
    {
      question: { en: "How much do ceramic braces cost?", ar: "كم تكلفة التقويم الخزفي؟" },
      answer: {
        en: "It depends on your case and how long treatment takes. You'll get a clear price in your treatment plan before you commit.",
        ar: "تعتمد التكلفة على حالتك ومدة العلاج. ستحصل على سعر واضح ضمن خطة العلاج قبل أن تلتزم.",
      },
    },
  ],
};
