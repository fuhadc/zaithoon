import type { LongFormContent } from "./types";

/**
 * Long-form content for the Emergency Dental Care service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const emergencyDentalCareContent: LongFormContent = {
  summary: {
    en: "If you're in pain or have a broken or knocked-out tooth, call us and we'll try to see you as soon as we can, often the same day. Our first job is to get you comfortable and stop the problem getting worse, then we'll plan any further treatment. Call +968 9280 0161 during opening hours.",
    ar: "إذا كنت تعاني من ألم أو لديك سن مكسورة أو سقطت بسبب إصابة، فاتصل بنا وسنحاول رؤيتك في أقرب وقت ممكن، وغالباً في اليوم نفسه. مهمتنا الأولى أن نخفف ألمك ونمنع تفاقم المشكلة، ثم نخطط لأي علاج إضافي. اتصل على ‎+968 9280 0161‎ خلال ساعات العمل.",
  },
  facts: [
    {
      label: { en: "Phone", ar: "الهاتف" },
      value: { en: "+968 9280 0161", ar: "‎+968 9280 0161‎" },
    },
    {
      label: { en: "Hours", ar: "ساعات العمل" },
      value: {
        en: "Sat to Thu, 9 AM to 1 PM and 4:30 PM to 9 PM",
        ar: "من السبت إلى الخميس، من ٩ صباحاً إلى ١ ظهراً ومن ٤:٣٠ إلى ٩ مساءً",
      },
    },
    {
      label: { en: "Friday", ar: "الجمعة" },
      value: { en: "Closed", ar: "مغلق" },
    },
    {
      label: { en: "Same-day visits", ar: "زيارات اليوم نفسه" },
      value: { en: "Often available", ar: "متاحة في كثير من الأحيان" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What counts as a dental emergency",
        ar: "ما الذي يُعد حالة أسنان طارئة",
      },
      body: {
        en: `A dental emergency is anything that needs attention soon to ease pain, save a tooth or stop an infection spreading. Some problems need to be seen the same day. Others can wait a day or two, as long as you're comfortable.

**Call us the same day for:**

- Severe toothache that painkillers aren't controlling
- A tooth knocked out or pushed out of place
- Swelling in your gum, face or jaw
- A broken tooth with sharp pain or bleeding
- Bleeding that won't stop after an extraction

**Call us soon for:**

- A chipped tooth without much pain
- A lost filling or crown
- A broken denture or retainer
- A loose or broken brace wire that's rubbing

**Go to a hospital emergency department straight away if you have:**

- Swelling that's spreading to your eye, neck or under your tongue
- Difficulty breathing or swallowing
- A high fever with facial swelling
- A serious injury to your face or jaw, or a head injury

These signs can mean a serious infection or injury that needs hospital care first. Once you're safe, we can help with the dental side.`,
        ar: `حالة الأسنان الطارئة هي أي مشكلة تحتاج إلى عناية قريبة لتخفيف الألم أو إنقاذ سن أو منع انتشار عدوى. بعض المشكلات تحتاج إلى فحص في اليوم نفسه، وبعضها يمكن أن ينتظر يوماً أو يومين ما دمت مرتاحاً.

**اتصل بنا في اليوم نفسه في الحالات التالية:**

- ألم شديد في الأسنان لا تسيطر عليه المسكنات
- سقوط سن أو خروجها من مكانها بسبب إصابة
- تورم في اللثة أو الوجه أو الفك
- سن مكسورة مع ألم حاد أو نزيف
- نزيف لا يتوقف بعد خلع سن

**اتصل بنا قريباً في الحالات التالية:**

- كسر صغير في سن دون ألم كبير
- سقوط حشوة أو تاج
- كسر طقم الأسنان أو المثبّت
- سلك تقويم متخلخل أو مكسور يحتك بالفم

**توجه إلى قسم الطوارئ في المستشفى فوراً إذا كان لديك:**

- تورم يمتد إلى العين أو الرقبة أو تحت اللسان
- صعوبة في التنفس أو البلع
- حمى مرتفعة مع تورم في الوجه
- إصابة خطيرة في الوجه أو الفك، أو إصابة في الرأس

قد تدل هذه العلامات على عدوى أو إصابة خطيرة تحتاج إلى رعاية المستشفى أولاً. وبعد أن تكون في أمان، يمكننا المساعدة في الجانب المتعلق بالأسنان.`,
      },
    },
    {
      heading: {
        en: "What to do before you reach us",
        ar: "ماذا تفعل قبل الوصول إلينا",
      },
      body: {
        en: `A few simple steps can make a big difference, especially with a knocked-out tooth.

**Knocked-out adult tooth:** time matters most. Pick it up by the crown, the white part, not the root. If it's dirty, rinse it briefly in milk or with saliva. Don't scrub it. If you can, push it gently back into its socket and bite on a clean cloth to hold it. If not, keep it in milk or inside your cheek and come straight in. The sooner it's back in place, ideally within the hour, the better its chances. Don't put a baby tooth back in.

**Toothache:** rinse with warm water and gently floss around the tooth in case food is stuck. Take regular pain relief as directed on the pack. Don't put aspirin on the gum, as it can burn.

**Swelling:** hold a cold pack on the outside of your cheek. Don't apply heat. Call us, and if the swelling spreads or you feel unwell, go to the hospital.

**Broken tooth:** keep any pieces, rinse your mouth and use a cold pack for swelling. Cover sharp edges with sugar-free gum or dental wax.

**Lost crown:** keep it safe and bring it with you. Don't glue it back with household glue.

**Bleeding after extraction:** bite firmly on a rolled gauze or clean cloth for 20 minutes without checking.`,
        ar: `بعض الخطوات البسيطة قد تحدث فرقاً كبيراً، خاصة مع السن التي سقطت بسبب إصابة.

**سقوط سن دائمة:** الوقت هو الأهم. أمسك السن من التاج، أي الجزء الأبيض، وليس من الجذر. إذا كانت متسخة فاشطفها سريعاً بالحليب أو باللعاب، ولا تفركها. إن استطعت، أعدها بلطف إلى مكانها واضغط على قطعة قماش نظيفة لتثبيتها. وإن لم تستطع، فاحفظها في الحليب أو داخل خدك وتعال إلينا مباشرة. كلما أُعيدت إلى مكانها أسرع، ويُفضّل خلال ساعة، زادت فرص نجاحها. ولا تُعد السن اللبنية إلى مكانها.

**ألم الأسنان:** تمضمض بماء دافئ، ومرر الخيط بلطف حول السن في حال وجود طعام عالق. تناول مسكناً منتظماً حسب التعليمات على العبوة. ولا تضع الأسبرين على اللثة، فقد يسبب حرقاً.

**التورم:** ضع كمادة باردة على خدك من الخارج، ولا تستخدم الحرارة. اتصل بنا، وإذا امتد التورم أو شعرت بتوعك فتوجه إلى المستشفى.

**السن المكسورة:** احتفظ بأي أجزاء، وتمضمض، واستخدم كمادة باردة للتورم. وغطِّ الحواف الحادة بعلكة خالية من السكر أو شمع الأسنان.

**سقوط التاج:** احتفظ به وأحضره معك، ولا تلصقه بالغراء المنزلي.

**النزيف بعد الخلع:** اضغط بقوة على شاش ملفوف أو قطعة قماش نظيفة لمدة ٢٠ دقيقة دون أن تتفقدها.`,
      },
    },
    {
      heading: {
        en: "Who we can help",
        ar: "من يمكننا مساعدته",
      },
      body: {
        en: `We see emergencies for adults and children, whether or not you're already a patient with us.

**Children:** knocked teeth and toothache are common in children. Baby teeth and adult teeth are handled differently, so call us and we'll advise you. See [pediatric dentistry](/services/pediatric-dentistry) for more about how we care for children.

**People with braces or aligners:** a broken bracket or a poking wire isn't usually urgent, but it can be uncomfortable. Call us, and in the meantime cover the sharp end with orthodontic wax.

**People with implants, crowns or bridges:** if something comes loose or breaks, keep the pieces and bring them in.

**Visitors and new patients:** you don't need to be registered with us to call. Just tell us what's happened and we'll find the earliest time we can see you.

**Anxious patients:** pain makes anxiety worse. Tell us when you call if you're nervous, and we'll take things slowly and explain each step before we do it.

We'll always tell you honestly how urgent your problem is and what can wait.`,
        ar: `نستقبل الحالات الطارئة للبالغين والأطفال، سواء كنت مريضاً لدينا من قبل أم لا.

**الأطفال:** إصابات الأسنان وألمها شائعة لدى الأطفال. ويختلف التعامل مع الأسنان اللبنية عن الدائمة، لذا اتصل بنا وسننصحك. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry) لمعرفة المزيد عن رعايتنا للأطفال.

**من يرتدون التقويم الثابت أو الشفاف:** انكسار حاصرة أو سلك ينغز الفم ليس عاجلاً عادةً، لكنه قد يكون مزعجاً. اتصل بنا، وفي الأثناء غطِّ الطرف الحاد بشمع التقويم.

**من لديهم زراعة أو تيجان أو جسور:** إذا تخلخل شيء أو انكسر، فاحتفظ بالأجزاء وأحضرها معك.

**الزوار والمرضى الجدد:** لا تحتاج إلى أن تكون مسجلاً لدينا لتتصل. فقط أخبرنا بما حدث وسنجد أقرب وقت يمكننا فيه رؤيتك.

**المرضى القلقون:** الألم يزيد القلق. أخبرنا عند الاتصال إن كنت متوتراً، وسنتمهل ونشرح كل خطوة قبل القيام بها.

سنخبرك دائماً بصراحة بمدى إلحاح مشكلتك وما الذي يمكن أن ينتظر.`,
      },
    },
    {
      heading: {
        en: "How we treat common emergencies",
        ar: "كيف نعالج الحالات الطارئة الشائعة",
      },
      body: {
        en: `Treatment depends on what's wrong. These are the most common situations:

**Severe toothache:** usually caused by deep decay or an infected nerve. We'll find the cause with an exam and X-ray, then relieve the pain, often by starting [root canal treatment](/services/root-canal-treatment) or, if the tooth can't be saved, removing it.

**Dental abscess:** we drain the infection where possible and treat the tooth causing it. Antibiotics may be needed if the infection has spread, but they don't fix the tooth on their own.

**Knocked-out or loosened tooth:** we reposition it and splint it to the teeth beside it while it heals. We'll then monitor the tooth over the following months.

**Broken or chipped tooth:** small chips can be smoothed or rebuilt with [tooth bonding](/services/tooth-bonding). Bigger breaks may need a [dental crown](/services/dental-crowns), sometimes after root canal treatment.

**Wisdom tooth pain:** we clean the area, ease the infection and talk about whether [wisdom tooth removal](/services/wisdom-tooth-removal) is needed.

**Lost filling or crown:** we place a temporary or permanent filling, or recement your crown if it's still in good shape.

Sometimes the first visit is about getting you out of pain, with the full repair at a follow-up appointment.`,
        ar: `يعتمد العلاج على المشكلة. هذه أكثر الحالات شيوعاً:

**ألم الأسنان الشديد:** ينتج عادةً عن تسوس عميق أو عصب مصاب بعدوى. نحدد السبب بالفحص والأشعة، ثم نخفف الألم، غالباً ببدء [علاج العصب](/services/root-canal-treatment)، أو بخلع السن إذا لم يكن إنقاذها ممكناً.

**خراج الأسنان:** نصرّف العدوى حيثما أمكن ونعالج السن المسببة لها. وقد تحتاج إلى مضادات حيوية إذا امتدت العدوى، لكنها لا تعالج السن وحدها.

**سن سقطت أو تخلخلت بسبب إصابة:** نعيدها إلى مكانها ونثبتها بالأسنان المجاورة أثناء الشفاء، ثم نتابع السن خلال الأشهر التالية.

**سن مكسورة أو مثلومة:** يمكن تنعيم الكسور الصغيرة أو إعادة بنائها بـ[الترميم التجميلي](/services/tooth-bonding). أما الكسور الأكبر فقد تحتاج إلى [تاج](/services/dental-crowns)، وأحياناً بعد علاج العصب.

**ألم ضرس العقل:** ننظف المنطقة ونهدئ العدوى، ونتحدث عن مدى الحاجة إلى [خلع ضرس العقل](/services/wisdom-tooth-removal).

**سقوط حشوة أو تاج:** نضع حشوة مؤقتة أو دائمة، أو نعيد تثبيت التاج إذا كان ما زال بحالة جيدة.

أحياناً يكون هدف الزيارة الأولى تخفيف الألم، ثم يتم الإصلاح الكامل في موعد متابعة.`,
      },
    },
    {
      heading: {
        en: "What happens when you call Zaytoon",
        ar: "ماذا يحدث عندما تتصل بزيتون",
      },
      body: {
        en: `Here's how an emergency visit usually goes:

- **Call us:** ring +968 9280 0161 during opening hours, Saturday to Thursday, 9 AM to 1 PM and 4:30 PM to 9 PM. Tell us what happened, when it started and how much pain you're in.
- **Advice on the phone:** we'll tell you what to do in the meantime and how soon you need to be seen.
- **Your appointment:** we'll offer the earliest slot we can, often the same day for urgent problems.
- **Exam and X-ray:** we look at the problem and take [digital X-rays](/technology/digital-x-rays) to see what's happening below the surface.
- **Relief first:** we numb the area and treat the immediate problem, whether that's easing pain, draining an infection or fixing a broken tooth.
- **Next steps:** we explain what we've done, what still needs doing and the cost, then book any follow-up.

We're closed on Fridays. If you have a problem on a Friday or outside our hours and it's severe, especially with spreading swelling or trouble breathing or swallowing, go to the nearest hospital emergency department.

Our clinic is in Al Amerat, on Al Ghubra Road, Muscat.`,
        ar: `هكذا تسير زيارة الطوارئ عادةً:

- **اتصل بنا:** على ‎+968 9280 0161‎ خلال ساعات العمل، من السبت إلى الخميس، من ٩ صباحاً إلى ١ ظهراً ومن ٤:٣٠ إلى ٩ مساءً. أخبرنا بما حدث ومتى بدأ ومدى شدة الألم.
- **النصيحة عبر الهاتف:** سنخبرك بما تفعله في الأثناء، ومدى سرعة حاجتك إلى الفحص.
- **موعدك:** سنعرض عليك أقرب موعد ممكن، وغالباً في اليوم نفسه للمشكلات العاجلة.
- **الفحص والأشعة:** نفحص المشكلة ونلتقط [صور أشعة رقمية](/technology/digital-x-rays) لنرى ما يحدث تحت السطح.
- **تخفيف الألم أولاً:** نخدّر المنطقة ونعالج المشكلة الفورية، سواء كان ذلك تخفيف الألم أو تصريف العدوى أو إصلاح سن مكسورة.
- **الخطوات التالية:** نشرح لك ما قمنا به، وما زال يحتاج إلى علاج، والتكلفة، ثم نحجز أي موعد متابعة.

نحن مغلقون يوم الجمعة. إذا واجهت مشكلة شديدة يوم الجمعة أو خارج ساعات العمل، خاصة مع تورم يمتد أو صعوبة في التنفس أو البلع، فتوجه إلى أقرب قسم طوارئ في المستشفى.

تقع عيادتنا في العامرات، على طريق العامرات الغبرة، مسقط.`,
      },
    },
    {
      heading: {
        en: "Preventing emergencies, and why Zaytoon",
        ar: "الوقاية من الحالات الطارئة، ولماذا زيتون",
      },
      body: {
        en: `Many dental emergencies start as small problems that were easy to fix early. A few habits help you avoid them:

- **Keep up your check-ups:** a [dental exam](/services/dental-exam) every 6 months catches decay and cracks before they turn into toothache
- **Don't ignore early signs:** sensitivity, a rough edge or a filling that feels odd are worth getting checked
- **Wear a mouthguard for sport:** especially for football, martial arts and other contact sports
- **Protect against grinding:** a [night guard](/services/night-guards) helps prevent cracked teeth if you clench or grind
- **Don't use your teeth as tools:** opening bottles or packets is a common cause of broken teeth
- **Avoid chewing ice and very hard sweets:** they can crack teeth and fillings

After emergency treatment, follow the aftercare we give you and come back for any follow-up. Leaving a temporary fix in place for too long can cause the problem to return.

Patients come to us in an emergency because we give clear advice on the phone and see urgent problems as soon as we can. We'll get you comfortable first, then explain your options without pressure.

In pain right now? Call us on +968 9280 0161.`,
        ar: `تبدأ كثير من حالات الأسنان الطارئة كمشكلات صغيرة كان من السهل علاجها مبكراً. بعض العادات تساعدك على تجنبها:

- **التزم بالفحوصات:** [فحص الأسنان](/services/dental-exam) كل ٦ أشهر يكتشف التسوس والشروخ قبل أن تتحول إلى ألم
- **لا تتجاهل العلامات المبكرة:** الحساسية أو الحافة الخشنة أو الحشوة التي تشعر بغرابتها تستحق الفحص
- **ارتدِ واقي الفم في الرياضة:** خاصة في كرة القدم والفنون القتالية والرياضات الأخرى التي فيها احتكاك
- **احمِ أسنانك من الصرير:** يساعد [واقي الأسنان الليلي](/services/night-guards) على منع تشقق الأسنان إذا كنت تضغط عليها أو تصر عليها
- **لا تستخدم أسنانك كأداة:** فتح الزجاجات أو العبوات سبب شائع لكسر الأسنان
- **تجنب مضغ الثلج والحلوى الصلبة جداً:** فقد تشق الأسنان والحشوات

بعد علاج الطوارئ، اتبع تعليمات العناية التي نعطيك إياها وعد لأي موعد متابعة. فترك الحل المؤقت مدة طويلة قد يعيد المشكلة.

يأتينا المرضى في الحالات الطارئة لأننا نقدم نصيحة واضحة عبر الهاتف ونرى المشكلات العاجلة في أقرب وقت ممكن. سنخفف ألمك أولاً، ثم نشرح لك خياراتك دون ضغط.

تعاني من ألم الآن؟ اتصل بنا على ‎+968 9280 0161‎.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Can you see me the same day?", ar: "هل يمكنكم رؤيتي في اليوم نفسه؟" },
      answer: {
        en: "For urgent problems we often can. Call us as early as possible during opening hours, and we'll find the earliest slot we have.",
        ar: "في المشكلات العاجلة نستطيع ذلك غالباً. اتصل بنا في أبكر وقت ممكن خلال ساعات العمل، وسنجد أقرب موعد متاح.",
      },
    },
    {
      question: { en: "What should I do with a knocked-out tooth?", ar: "ماذا أفعل مع سن سقطت بسبب إصابة؟" },
      answer: {
        en: "Hold it by the white part, not the root. Rinse briefly in milk if dirty, put it back in the socket if you can, or keep it in milk, and come in straight away. Don't put baby teeth back in.",
        ar: "أمسكها من الجزء الأبيض وليس من الجذر. اشطفها سريعاً بالحليب إذا كانت متسخة، وأعدها إلى مكانها إن استطعت، أو احفظها في الحليب، وتعال إلينا فوراً. ولا تُعد الأسنان اللبنية إلى مكانها.",
      },
    },
    {
      question: { en: "Will antibiotics fix my toothache?", ar: "هل تعالج المضادات الحيوية ألم الأسنان؟" },
      answer: {
        en: "Not on their own. They can help control a spreading infection, but the cause, usually decay or an infected nerve, still needs dental treatment.",
        ar: "ليس وحدها. يمكن أن تساعد في السيطرة على عدوى تنتشر، لكن السبب، وهو عادةً تسوس أو عصب مصاب، يظل بحاجة إلى علاج الأسنان.",
      },
    },
    {
      question: { en: "What if it happens on a Friday?", ar: "ماذا لو حدث ذلك يوم الجمعة؟" },
      answer: {
        en: "We're closed on Fridays. For severe pain, spreading swelling or trouble breathing or swallowing, go to the nearest hospital emergency department. Otherwise, manage at home and call us first thing Saturday.",
        ar: "نحن مغلقون يوم الجمعة. في حالات الألم الشديد أو التورم الممتد أو صعوبة التنفس أو البلع، توجه إلى أقرب قسم طوارئ في المستشفى. وفي غير ذلك، اعتنِ بنفسك في المنزل واتصل بنا صباح السبت.",
      },
    },
    {
      question: { en: "How much does emergency treatment cost?", ar: "كم تكلفة علاج الطوارئ؟" },
      answer: {
        en: "It depends on what's needed. We'll examine you, explain the treatment and give you the price before we start.",
        ar: "تعتمد التكلفة على ما تحتاجه. سنفحصك، ونشرح العلاج، ونعطيك السعر قبل أن نبدأ.",
      },
    },
  ],
};
