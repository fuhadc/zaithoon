import type { LongFormContent } from "./types";

/**
 * Long-form content for the Deep Cleaning service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const deepCleaningContent: LongFormContent = {
  summary: {
    en: "Deep cleaning, also called scaling and root planing, cleans below the gum line to treat gum disease. It removes tartar and bacteria from the pockets around your teeth and smooths the roots so the gums can heal. It's usually done under local anaesthetic over one to four visits.",
    ar: "التنظيف العميق، ويُسمى أيضاً إزالة الجير وتسوية الجذور، ينظف ما تحت خط اللثة لعلاج أمراضها. يزيل الجير والبكتيريا من الجيوب المحيطة بأسنانك، ويجعل الجذور ناعمة حتى تتعافى اللثة. يتم عادةً تحت التخدير الموضعي على مدى زيارة إلى أربع زيارات.",
  },
  facts: [
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 1 to 4", ar: "عادةً من ١ إلى ٤" },
    },
    {
      label: { en: "Visit length", ar: "مدة الجلسة" },
      value: { en: "About 45 to 90 minutes", ar: "نحو ٤٥ إلى ٩٠ دقيقة" },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Local, usually", ar: "موضعي عادةً" },
    },
    {
      label: { en: "Review", ar: "المراجعة" },
      value: { en: "About 6 to 12 weeks later", ar: "بعد ٦ إلى ١٢ أسبوعاً تقريباً" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What deep cleaning is",
        ar: "ما هو التنظيف العميق",
      },
      body: {
        en: `A routine [scale and polish](/services/teeth-scaling-polishing) cleans the teeth above the gum line and just below it. That's enough for healthy gums or mild inflammation.

When gum disease has moved on, the gums start to come away from the teeth and form pockets. Plaque and tartar build up deep inside those pockets, out of reach of your toothbrush and a routine clean. The bacteria there keep the gums inflamed and slowly damage the bone that supports your teeth.

Deep cleaning goes down into those pockets. It has two parts:

- **Scaling:** removing tartar and bacteria from the tooth and root surfaces below the gum line
- **Root planing:** smoothing the root surfaces so bacteria find it harder to stick and the gums can reattach

The aim is to clear the infection so the gums can tighten back around the teeth and the disease stops getting worse. It's the main treatment for periodontitis, and for many people it's all that's needed, combined with good home care and regular follow-up.

At Zaytoon, deep cleaning is part of our [gum disease treatment](/services/gum-disease-treatment) care, planned from careful gum measurements.`,
        ar: `ينظف [تنظيف الجير والتلميع](/services/teeth-scaling-polishing) الروتيني الأسنان فوق خط اللثة وتحته بقليل، وهذا يكفي للثة السليمة أو الالتهاب البسيط.

أما عندما تتقدم أمراض اللثة، فتبدأ اللثة بالابتعاد عن الأسنان وتتكون جيوب. يتراكم البلاك والجير في عمق هذه الجيوب، بعيداً عن متناول فرشاتك والتنظيف الروتيني. وتُبقي البكتيريا هناك اللثة ملتهبة، وتتلف ببطء العظم الذي يدعم أسنانك.

يصل التنظيف العميق إلى داخل هذه الجيوب، ويتكون من جزأين:

- **إزالة الجير:** إزالة الجير والبكتيريا عن أسطح الأسنان والجذور تحت خط اللثة
- **تسوية الجذور:** جعل أسطح الجذور ناعمة حتى يصعب على البكتيريا الالتصاق بها وتستطيع اللثة الالتصاق من جديد

الهدف هو إزالة العدوى حتى تشتد اللثة حول الأسنان من جديد ويتوقف المرض عن التفاقم. وهو العلاج الأساسي لالتهاب دواعم السن، ويكفي كثيراً من الناس مع العناية المنزلية الجيدة والمتابعة المنتظمة.

في زيتون التنظيف العميق جزء من رعاية [علاج أمراض اللثة](/services/gum-disease-treatment)، ويُخطط له بناءً على قياسات دقيقة للثة.`,
      },
    },
    {
      heading: {
        en: "Signs you might need a deep clean",
        ar: "علامات تدل على حاجتك إلى تنظيف عميق",
      },
      body: {
        en: `You might need deep cleaning rather than a routine clean if you have:

- **Gum pockets deeper than normal:** we measure these at your check-up
- **Bleeding gums:** that keep bleeding even after a routine clean and better brushing
- **Gums pulling back:** teeth looking longer than before
- **Bad breath:** that doesn't go away
- **Loose or shifting teeth:** or new gaps appearing between teeth
- **Tartar below the gum line:** often visible on X-rays
- **Bone loss:** around the teeth, seen on [digital X-rays](/technology/digital-x-rays)

Gum disease often doesn't hurt, so many people don't know they need treatment until we measure their gums. That's why we check gum health at regular [dental exams](/services/dental-exam).

Some people are more likely to need deep cleaning, including smokers, people with diabetes and people with a family history of gum disease. If that's you, regular gum checks are especially worthwhile.`,
        ar: `قد تحتاج إلى تنظيف عميق بدلاً من التنظيف الروتيني إذا كان لديك:

- **جيوب لثوية أعمق من الطبيعي:** نقيسها في الفحص
- **نزيف اللثة:** الذي يستمر حتى بعد التنظيف الروتيني وتحسين طريقة التنظيف
- **انحسار اللثة:** فتبدو الأسنان أطول من قبل
- **رائحة الفم الكريهة:** التي لا تزول
- **تخلخل الأسنان أو تحركها:** أو ظهور فراغات جديدة بينها
- **جير تحت خط اللثة:** يظهر غالباً في صور الأشعة
- **فقدان العظم:** حول الأسنان، كما يظهر في [الأشعة الرقمية](/technology/digital-x-rays)

غالباً لا تسبب أمراض اللثة ألماً، لذا لا يعرف كثيرون أنهم بحاجة إلى علاج حتى نقيس لثتهم. ولهذا نفحص صحة اللثة في [فحوصات الأسنان](/services/dental-exam) الدورية.

بعض الناس أكثر عرضة للحاجة إلى التنظيف العميق، ومنهم المدخنون ومرضى السكري ومن لديهم تاريخ عائلي لأمراض اللثة. فإذا كنت منهم، فالفحوصات المنتظمة للثة مفيدة لك بشكل خاص.`,
      },
    },
    {
      heading: {
        en: "Who it's for",
        ar: "لمن يناسب",
      },
      body: {
        en: `Deep cleaning is for adults with periodontitis, the more advanced stage of gum disease. It's rarely needed in children or young teens.

**Adults with gum pockets:** if your gum measurements show pockets beyond the healthy range, or X-rays show bone loss, deep cleaning is usually the first step.

**People planning other treatment:** gums need to be stable before [dental implants](/services/dental-implants), braces, crowns or veneers. Deep cleaning often comes first.

**People with diabetes:** gum disease and blood sugar affect each other. Treating your gums can be part of managing your overall health.

**During pregnancy:** gum treatment can be done safely during pregnancy, ideally in the middle trimester. Tell us you're pregnant when you book.

**People on blood thinners or with heart conditions:** let us know about your health and medicines beforehand, so we can plan safely. Some people need to check with their doctor first.

If your gums only show early inflammation without deep pockets, a routine clean and better home care is usually enough, and we won't recommend deep cleaning you don't need.`,
        ar: `التنظيف العميق مخصص للبالغين المصابين بالتهاب دواعم السن، وهو المرحلة الأكثر تقدماً من أمراض اللثة. ونادراً ما يحتاج إليه الأطفال أو المراهقون الصغار.

**البالغون الذين لديهم جيوب لثوية:** إذا أظهرت قياسات لثتك جيوباً تتجاوز الحد الطبيعي، أو أظهرت الأشعة فقداناً في العظم، فالتنظيف العميق هو الخطوة الأولى عادةً.

**من يخططون لعلاجات أخرى:** يجب أن تكون اللثة مستقرة قبل [زراعة الأسنان](/services/dental-implants) أو التقويم أو التيجان أو القشور، وغالباً ما يأتي التنظيف العميق أولاً.

**مرضى السكري:** تؤثر أمراض اللثة ومستوى السكر في الدم على بعضهما، وقد يكون علاج لثتك جزءاً من العناية بصحتك العامة.

**أثناء الحمل:** يمكن علاج اللثة بأمان أثناء الحمل، ويُفضّل في الثلث الثاني منه. أخبرينا بحملك عند الحجز.

**من يتناولون مميعات الدم أو لديهم أمراض في القلب:** أخبرنا بحالتك الصحية وأدويتك مسبقاً حتى نخطط بأمان. وقد يحتاج بعض الناس إلى استشارة طبيبهم أولاً.

إذا كانت لثتك تظهر التهاباً مبكراً فقط دون جيوب عميقة، فالتنظيف الروتيني وتحسين العناية المنزلية يكفيان عادةً، ولن نوصي بتنظيف عميق لا تحتاجه.`,
      },
    },
    {
      heading: {
        en: "Treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `Deep cleaning can be tailored to how much of your mouth is affected:

**Quadrant by quadrant:** the mouth is divided into four sections, and we clean one or two at each visit. This keeps each appointment comfortable and means only part of your mouth is numb at a time.

**Full-mouth in one or two visits:** for some people, cleaning everything over a short period works better. We'll suggest what suits your case.

**Laser-assisted cleaning:** our [dental laser](/technology/laser-dentistry) can be used alongside deep cleaning to help treat inflamed tissue in the pockets. Many patients notice less bleeding and discomfort.

**Antimicrobial rinses or gels:** sometimes recommended for a short time afterwards to help the gums heal.

**Antibiotics:** occasionally used for aggressive or stubborn infections, alongside the cleaning.

**Specialist care:** if pockets stay deep after deep cleaning and good home care, gum surgery may be needed. We'll refer you to a periodontist if that's the right next step.

We'll explain which approach we recommend, how many visits it needs and the cost before we start.`,
        ar: `يمكن تكييف التنظيف العميق حسب حجم الجزء المتأثر من فمك:

**ربعاً بربع:** يُقسّم الفم إلى أربعة أجزاء، وننظف جزءاً أو جزأين في كل زيارة. يجعل ذلك كل موعد مريحاً، ويعني أن جزءاً واحداً فقط من فمك يكون مخدراً في كل مرة.

**الفم كاملاً في زيارة أو زيارتين:** لبعض الناس، يكون تنظيف كل شيء في فترة قصيرة أفضل، وسنقترح ما يناسب حالتك.

**التنظيف بمساعدة الليزر:** يمكن استخدام [ليزر الأسنان](/technology/laser-dentistry) لدينا إلى جانب التنظيف العميق للمساعدة في علاج الأنسجة الملتهبة داخل الجيوب. ويلاحظ كثير من المرضى نزيفاً وانزعاجاً أقل.

**غسول أو جل مضاد للبكتيريا:** يُوصى به أحياناً لفترة قصيرة بعد التنظيف لمساعدة اللثة على التعافي.

**المضادات الحيوية:** تُستخدم أحياناً في حالات العدوى الشديدة أو العنيدة، إلى جانب التنظيف.

**رعاية الأخصائي:** إذا بقيت الجيوب عميقة بعد التنظيف العميق والعناية المنزلية الجيدة، فقد تحتاج إلى جراحة للثة، وسنحيلك إلى أخصائي اللثة إذا كانت هذه هي الخطوة المناسبة.

سنشرح لك الطريقة التي نوصي بها، وعدد الزيارات التي تحتاجها، والتكلفة قبل أن نبدأ.`,
      },
    },
    {
      heading: {
        en: "How deep cleaning works at Zaytoon",
        ar: "خطوات التنظيف العميق في زيتون",
      },
      body: {
        en: `Here's the usual process:

- **Gum assessment:** we measure the pockets around each tooth, check bleeding and tooth movement, and take X-rays to see the bone.
- **Your plan:** we explain what we found, how many visits you'll need and the cost.
- **Home care coaching:** we show you how to clean your teeth and between them in a way that reaches the gum line. This is a big part of whether treatment works.
- **Numbing:** the section we're treating is numbed with local anaesthetic, so you shouldn't feel pain.
- **Cleaning:** using ultrasonic and hand instruments, we clean each root surface down to the bottom of the pocket, then smooth it.
- **Rinse and advice:** we flush the area and give you aftercare instructions.
- **Re-measurement:** about 6 to 12 weeks after the last session, we measure your gums again to see how they've healed.
- **Maintenance:** regular cleans, usually every 3 to 6 months, to keep the disease under control.

Each session usually takes about 45 to 90 minutes. The gums keep healing for a few months afterwards, and we'll show you your new measurements so you can see the change.`,
        ar: `هذه هي الخطوات المعتادة:

- **تقييم اللثة:** نقيس الجيوب حول كل سن، ونتحقق من النزيف وحركة الأسنان، ونلتقط صور أشعة لرؤية العظم.
- **خطتك:** نشرح ما وجدناه، وعدد الزيارات التي تحتاجها، والتكلفة.
- **الإرشاد للعناية المنزلية:** نريك طريقة تنظيف أسنانك وما بينها بحيث تصل إلى خط اللثة. وهذا جزء كبير مما يحدد نجاح العلاج.
- **التخدير:** يُخدّر الجزء الذي نعالجه بالتخدير الموضعي، فلا يُفترض أن تشعر بألم.
- **التنظيف:** باستخدام أدوات الموجات فوق الصوتية والأدوات اليدوية، ننظف كل سطح جذر حتى قاع الجيب، ثم نجعله ناعماً.
- **الغسل والنصائح:** نغسل المنطقة ونعطيك تعليمات العناية بعد العلاج.
- **إعادة القياس:** بعد ٦ إلى ١٢ أسبوعاً تقريباً من آخر جلسة، نقيس لثتك مجدداً لنرى مدى تعافيها.
- **المتابعة:** تنظيف منتظم، عادةً كل ٣ إلى ٦ أشهر، للحفاظ على السيطرة على المرض.

تستغرق كل جلسة عادةً نحو ٤٥ إلى ٩٠ دقيقة. وتستمر اللثة في التعافي لبضعة أشهر بعد ذلك، وسنريك قياساتك الجديدة حتى ترى التغيير بنفسك.`,
      },
    },
    {
      heading: {
        en: "After your deep clean, and why Zaytoon",
        ar: "بعد التنظيف العميق، ولماذا زيتون",
      },
      body: {
        en: `What to expect afterwards:

- **Numbness:** wears off in a few hours. Avoid hot drinks and chewing until it does, so you don't bite your cheek.
- **Tenderness:** your gums may feel sore for a few days. Regular pain relief helps.
- **Sensitivity:** teeth may be sensitive to cold for a while, as the cleaned roots are more exposed. A sensitivity toothpaste can help. See [tooth sensitivity treatment](/services/tooth-sensitivity-treatment).
- **Gum changes:** as the swelling goes down, the gums may tighten and shrink back slightly. Teeth can look a little longer, and gaps between them may be more noticeable. This is a sign the inflammation is settling.
- **Light bleeding:** for a day or two is normal.

To help your gums heal:

- Keep brushing gently, even if your gums are tender
- Clean between your teeth every day with interdental brushes
- Use any rinse we recommend for as long as advised
- Avoid smoking, which slows healing and raises the risk of the disease coming back

Patients choose Zaytoon for gum care because we measure before and after, so you can see whether treatment has worked. We coach you on cleaning that fits your mouth, and we keep things comfortable with proper numbing.

Told you need a deep clean, or worried about your gums? Book a gum assessment and we'll explain what's going on.`,
        ar: `ما يمكنك توقعه بعد التنظيف:

- **التخدير:** يزول خلال بضع ساعات. تجنب المشروبات الساخنة والمضغ حتى يزول، حتى لا تعض خدك.
- **الألم الخفيف:** قد تشعر بألم في لثتك لبضعة أيام، وتساعد المسكنات العادية.
- **الحساسية:** قد تكون الأسنان حساسة للبارد لفترة، لأن الجذور المنظفة تصبح أكثر انكشافاً. وقد يساعد معجون الأسنان الحساسة. اطلع على [علاج حساسية الأسنان](/services/tooth-sensitivity-treatment).
- **تغيرات اللثة:** مع زوال الانتفاخ، قد تشتد اللثة وتنكمش قليلاً. وقد تبدو الأسنان أطول بعض الشيء، والفراغات بينها أوضح. وهذه علامة على أن الالتهاب بدأ يهدأ.
- **نزيف خفيف:** ليوم أو يومين أمر طبيعي.

لمساعدة لثتك على التعافي:

- استمر في تنظيف أسنانك بلطف، حتى لو كانت لثتك مؤلمة
- نظّف ما بين أسنانك كل يوم بفرشاة ما بين الأسنان
- استخدم أي غسول نوصي به للمدة المحددة
- تجنب التدخين، فهو يبطئ الشفاء ويزيد احتمال عودة المرض

يختار المرضى زيتون لرعاية اللثة لأننا نقيس قبل العلاج وبعده، فترى بنفسك ما إذا كان العلاج قد نجح. ونرشدك إلى طريقة تنظيف تناسب فمك، ونحرص على راحتك بالتخدير المناسب.

قيل لك إنك تحتاج إلى تنظيف عميق، أو قلق بشأن لثتك؟ احجز تقييماً للثة وسنشرح لك ما يحدث.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Is deep cleaning painful?", ar: "هل التنظيف العميق مؤلم؟" },
      answer: {
        en: "It's usually done under local anaesthetic, so you shouldn't feel pain during it. Your gums may be tender and your teeth sensitive for a few days afterwards.",
        ar: "يتم عادةً تحت التخدير الموضعي، فلا يُفترض أن تشعر بألم أثناءه. وقد تشعر بألم في اللثة وحساسية في الأسنان لبضعة أيام بعده.",
      },
    },
    {
      question: { en: "What's the difference from a normal clean?", ar: "ما الفرق بينه وبين التنظيف العادي؟" },
      answer: {
        en: "A normal clean works above and just below the gum line. Deep cleaning goes down into the gum pockets to clean and smooth the roots, which is why it needs numbing and more time.",
        ar: "يعمل التنظيف العادي فوق خط اللثة وتحته بقليل. أما التنظيف العميق فيصل إلى داخل الجيوب اللثوية لتنظيف الجذور وتنعيمها، ولهذا يحتاج إلى تخدير ووقت أطول.",
      },
    },
    {
      question: { en: "Will my teeth feel loose afterwards?", ar: "هل ستتخلخل أسناني بعد التنظيف؟" },
      answer: {
        en: "Deep cleaning doesn't loosen teeth. Sometimes tartar was holding loose teeth together, so you notice movement once it's gone. As the gums heal and tighten, many teeth feel firmer.",
        ar: "التنظيف العميق لا يخلخل الأسنان. أحياناً يكون الجير هو ما يمسك الأسنان المتخلخلة معاً، فتلاحظ حركتها بعد إزالته. ومع تعافي اللثة واشتدادها، تصبح كثير من الأسنان أكثر ثباتاً.",
      },
    },
    {
      question: { en: "Will I need it again?", ar: "هل سأحتاج إليه مرة أخرى؟" },
      answer: {
        en: "If you keep up good home care and regular maintenance cleans, many people don't need repeat deep cleaning. Some areas may need re-treating if pockets stay deep.",
        ar: "مع الالتزام بالعناية المنزلية الجيدة وجلسات التنظيف الدورية، لا يحتاج كثيرون إلى تكرار التنظيف العميق. وقد تحتاج بعض المناطق إلى إعادة علاج إذا بقيت الجيوب عميقة.",
      },
    },
    {
      question: { en: "How much does deep cleaning cost?", ar: "كم تكلفة التنظيف العميق؟" },
      answer: {
        en: "It depends on how many areas need treatment. We'll give you a price after measuring your gums.",
        ar: "تعتمد التكلفة على عدد المناطق التي تحتاج إلى علاج. سنعطيك السعر بعد قياس لثتك.",
      },
    },
  ],
};
