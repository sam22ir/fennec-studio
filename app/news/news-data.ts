import type { GameSlug } from "../games/game-data";

// Studio news, newest first. To add a post: put its picture in public/news/ (1600x900 .webp,
// plus a 1200x630 .jpg with the same name for link previews) and add an entry at the top.

export interface LocalizedPost {
  title: string;
  // One or two sentences, shown in lists and link previews.
  summary: string;
  body: readonly string[];
  imageAlt: string;
}

export interface NewsPost {
  slug: string;
  // ISO date.
  date: string;
  // Game the post is about; leave out for studio news.
  game?: GameSlug;
  image: string;
  og: string;
  en: LocalizedPost;
  ar: LocalizedPost;
}

const picture = (slug: string) => ({ image: `/news/${slug}.webp`, og: `/news/${slug}.jpg` });

export const news: readonly NewsPost[] = [
  {
    slug: "fennec-makes-games",
    date: "2027-01-01",
    ...picture("fennec-makes-games"),
    ar: {
      title: "Fennec يدخل عالم الألعاب",
      summary: "إلى جانب تطبيقاتنا، نعمل الآن على ثلاث ألعاب: Revolt وMountain Legion وFreedom Faith.",
      body: [
        "بدأ Fennec بتطبيقات تسهّل الحياة اليومية، وهي مستمرة. واليوم نعرض لأول مرة ما نبنيه إلى جانبها: ثلاث ألعاب للهاتف.",
        "Revolt لعبة استراتيجية جماعية، وهي الأقرب إلى الإصدار. Mountain Legion لعبة تخفٍّ وتكتيك في الجبل. Freedom Faith لعبة حركة مع فريق في مدينة حديثة.",
        "لا يوجد تحميل بعد. سننشر هنا كل تقدّم، مع صور من داخل الألعاب نفسها.",
      ],
      imageAlt: "رتل من المقاتلين يعبر الجبل عند الشروق، من لعبة Revolt",
    },
    en: {
      title: "Fennec is making games",
      summary: "Alongside our apps, we are now working on three games: Revolt, Mountain Legion and Freedom Faith.",
      body: [
        "Fennec started with apps that make everyday life easier, and those continue. Today we are showing what we build beside them for the first time: three games for phones.",
        "Revolt is an online strategy game, and the closest to release. Mountain Legion is a game of stealth and tactics in the mountains. Freedom Faith is a squad action game in a modern city.",
        "There is nothing to download yet. We will post our progress here, with pictures taken inside the games themselves.",
      ],
      imageAlt: "A column of fighters crosses a ridge at sunrise, from Revolt",
    },
  },
  {
    slug: "mountain-legion-companions",
    date: "2027-01-01",
    game: "mountain-legion",
    ...picture("mountain-legion-companions"),
    ar: {
      title: "مراد لم يعد وحده",
      summary: "رفاق ينضمون إليه من القرى المحررة، وضباط لهم أسماء يعودون للبحث عنه، وصيد وطبخ حول النار.",
      body: [
        "يستطيع مراد الآن أن يجمع رجالًا من القرى المحررة في الأرض المفتوحة: مسعف وكشّاف ورامٍ. يهاجمون معه، أو يغطّونه، أو يمسكون عن إطلاق النار حتى يأمرهم.",
        "وفي المقابل، صار للجيش ثلاثة ضباط لهم أسماء، يعودون إليك إن نجوا منك.",
        "وأضفنا الصيد البري وصيد السمك والطبخ، لأن النجاة في الجبل تحتاج إلى طعام أيضًا.",
      ],
      imageAlt: "أحد رفاق مراد في الغابة ليلًا",
    },
    en: {
      title: "Mourad is no longer alone",
      summary: "Companions join him from the villages he frees, officers with names come back for him, and there is food to hunt and cook.",
      body: [
        "In the open land, Mourad can now gather men from the villages he has freed: a medic, a scout and a gunner. They attack with him, cover him, or hold their fire until he says so.",
        "The army answers with three officers who have names, and who come back for you if they get away.",
        "We also added hunting, fishing and cooking, because surviving in the mountains takes food too.",
      ],
      imageAlt: "One of Mourad's companions in the forest at night",
    },
  },
  {
    slug: "freedom-faith-motion",
    date: "2027-01-01",
    game: "freedom-faith",
    ...picture("freedom-faith-motion"),
    ar: {
      title: "خطوات أصدق في Freedom Faith",
      summary: "حركات مسجلة من ممثل حقيقي، ومشي وجري صنعناهما بأنفسنا لتثبت كل قدم في مكانها.",
      body: [
        "التصويب والسقوط والكلام ومساعدة الجرحى حركات مسجلة الآن من ممثل حقيقي.",
        "أما المشي والجري فصنعناهما بأنفسنا في كل الاتجاهات: تثبت القدم حيث تنزل، ويأتي صوت الخطوة في وقتها. وللجندي الثقيل ولعمي السعيد مشية خاصة بكل منهما.",
      ],
      imageAlt: "ياسين وفريقه يتحركون في أحد شوارع المدينة",
    },
    en: {
      title: "Truer steps in Freedom Faith",
      summary: "Moves recorded from a real actor, and walks and runs we made ourselves so every foot stays put.",
      body: [
        "Aiming, falling, talking and helping the wounded are now moves recorded from a real actor.",
        "We made the walks and runs ourselves, in every direction: the foot stays where it lands, and the sound of each step comes on time. The heavy soldier and Uncle Said each have a walk of their own.",
      ],
      imageAlt: "Yacine and his squad moving through a city street",
    },
  },
  {
    slug: "revolt-living-camps",
    date: "2026-12-31",
    game: "revolt",
    ...picture("revolt-living-camps"),
    ar: {
      title: "معسكرات Revolt تدبّ فيها الحياة",
      summary: "كل تطوير يظهر في المعسكر، ومعه القوارب والطاحونة والطيور والمطر، ولكل أرض رايتها.",
      body: [
        "عندما تطوّر مبنى في Revolt، تراه يكبر أمامك. والمعسكر نفسه لم يعد صورة ثابتة: قوارب تمر، وطاحونة تدور، وطيور تعبر السماء، ومطر ينزل.",
        "ولكل أرض الآن رايتها وناسها وبيوتها، من جبال تامورا إلى ساحل سيماريلا.",
      ],
      imageAlt: "معسكر سيماريلا مع طاحونة هواء والبحر في الخلف",
    },
    en: {
      title: "Revolt's camps come alive",
      summary: "Every upgrade shows in the camp, with boats, a mill, birds and rain, and each land has its own flag.",
      body: [
        "When you upgrade a building in Revolt, you see it grow. The camp itself is no longer a still picture: boats pass, a mill turns, birds cross the sky and rain falls.",
        "Each land now has its own flag, people and houses, from Tamoura's mountains to Cimarela's coast.",
      ],
      imageAlt: "Cimarela's camp with a windmill and the sea behind it",
    },
  },
  {
    slug: "mountain-legion-open-land",
    date: "2026-12-31",
    game: "mountain-legion",
    ...picture("mountain-legion-open-land"),
    ar: {
      title: "أرض جديدة في Mountain Legion",
      summary: "خمس مناطق لكل منها تربتها ونباتها، وأماكن تستحق الاكتشاف: حصن قديم وشلال وكهف ومنارة.",
      body: [
        "أعدنا رسم الأرض المفتوحة من البداية: جروف وقمم وأودية ضيقة وحقول مدرّجة، في خمس مناطق تختلف تربتها ونباتاتها.",
        "وصارت فيها أماكن تستحق الطريق إليها: حصن قديم فيه أسرى، ومحجر، وطاحونة ماء، وشلال يخفي شيئًا خلفه، وكهف، ومنارة ترى منها الساحل.",
      ],
      imageAlt: "حصن حجري قديم فوق تلة",
    },
    en: {
      title: "A new land in Mountain Legion",
      summary: "Five regions with their own ground and plants, and places worth finding: an old fort, a waterfall, a cave and a lighthouse.",
      body: [
        "We drew the open land again from the start: cliffs, ridges, narrow valleys and stepped fields, in five regions that differ in ground and plants.",
        "It now has places worth the walk: an old fort with prisoners, a quarry, a watermill, a waterfall that hides something, a cave, and a lighthouse that looks over the coast.",
      ],
      imageAlt: "An old stone fort on a hill",
    },
  },
  {
    slug: "revolt-three-lands",
    date: "2026-12-30",
    game: "revolt",
    ...picture("revolt-three-lands"),
    ar: {
      title: "ثلاث أراضٍ على خريطة واحدة في Revolt",
      summary: "تامورا ولانري وسيماريلا متجاورة الآن على الخريطة نفسها، ويلتقي لاعبوها في حرب واحدة.",
      body: [
        "تختار عند البداية موطنك: تامورا الجبلية، أو لانري بحقول الأرز، أو سيماريلا على الساحل.",
        "الأراضي الثلاث على خريطة واحدة. تتغير الأرض عند الحدود، وتعبرها الطرق والأنهار، وتسير الجيوش من أرض إلى أخرى. ولاعبو الأراضي الثلاث في صف واحد ضد التاج الحديدي.",
      ],
      imageAlt: "معسكر لانري فوق حقول الأرز",
    },
    en: {
      title: "Three lands on one map in Revolt",
      summary: "Tamoura, Lanrei and Cimarela now lie side by side on the same map, and their players meet in one war.",
      body: [
        "You choose a home when you start: mountainous Tamoura, Lanrei with its rice fields, or Cimarela on the coast.",
        "All three are on one map. The ground changes along the borders, roads and rivers cross them, and armies walk from one land into the next. Players of all three stand on the same side against the Iron Crown.",
      ],
      imageAlt: "Lanrei's camp above the rice fields",
    },
  },
  {
    slug: "freedom-faith-night",
    date: "2026-12-30",
    game: "freedom-faith",
    ...picture("freedom-faith-night"),
    ar: {
      title: "المهمة الثانية في Freedom Faith: الليل",
      summary: "الحي نفسه بلا ضوء، مع قنّاصة على الشرفات وكشّاف يبحث عنك. وما فعلته عند الفجر يُحسب.",
      body: [
        "بعد مهمة الفجر تعود إلى الحي نفسه ليلًا. انطفأت الأضواء، والقنّاصة على الشرفات، وكشّاف ضوئي يمسح الشوارع.",
        "ما تفعله عند الفجر يبقى أثره: إن عطّلت أجهزة اتصالهم فلن يأتيهم أحد، ومن حرّرتهم يقفون معك.",
      ],
      imageAlt: "الفريق يحتمي خلف جدار قصير ليلًا",
    },
    en: {
      title: "Freedom Faith's second mission: Night",
      summary: "The same neighbourhood without light, with marksmen on the balconies and a searchlight. What you did at dawn counts.",
      body: [
        "After the dawn mission you go back to the same neighbourhood at night. The lights are out, marksmen wait on the balconies, and a searchlight sweeps the streets.",
        "What you do at dawn stays with you: break their radio and nobody comes to help them, and the people you freed stand with you.",
      ],
      imageAlt: "The squad takes cover behind a low wall at night",
    },
  },
];

export const findPost = (slug: string) => news.find((post) => post.slug === slug);

export function formatDate(iso: string, locale: "ar" | "en"): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-DZ" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
