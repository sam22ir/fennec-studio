// Source of truth for the games: names, status, copy in Arabic and English, and pictures.
// Games are shown as news only: no downloads and no release dates.

export const gameSlugs = ["revolt", "mountain-legion", "freedom-faith"] as const;
export type GameSlug = (typeof gameSlugs)[number];

export interface GameImage {
  src: string;
  alt: string;
}

export interface LocalizedGame {
  genre: string;
  status: string;
  // One line, used on cards and as the page's lead.
  line: string;
  story: string;
  features: readonly { title: string; text: string; image: GameImage }[];
  facts: readonly (readonly [string, string])[];
  coverAlt: string;
  wideAlt: string;
}

export interface Game {
  // Names stay in Latin letters in both languages.
  name: string;
  workingTitle: boolean;
  cover: string;
  wide: string;
  og: string;
  en: LocalizedGame;
  ar: LocalizedGame;
}

export const games: Record<GameSlug, Game> = {
  revolt: {
    name: "Revolt",
    workingTitle: true,
    cover: "/games/revolt/tamoura.webp",
    wide: "/games/revolt/wide.webp",
    og: "/games/revolt/og.jpg",
    en: {
      genre: "Online strategy",
      status: "Closest to release",
      line: "Build a hidden camp, gather fighters, and free a country we invented, together with other players",
      story:
        "You start with a few tents in the mountains. You build, train fighters, recruit heroes and march with your alliance across one map that every player shares. The enemy is the Iron Crown, the empire that holds the land.",
      features: [
        {
          title: "Three lands, one map",
          text: "Tamoura's mountains, Lanrei's rice fields and Cimarela's coast lie side by side. You pick your home, and armies walk from one land into the next.",
          image: { src: "/games/revolt/map.webp", alt: "The world map: a river, a camp and a column of fighters on the road" },
        },
        {
          title: "Every land has its own camp",
          text: "The houses, the flag and the people change with the land you choose. Every upgrade shows in the camp.",
          image: { src: "/games/revolt/lanrei.webp", alt: "Lanrei's camp: thatched houses above flooded rice terraces" },
        },
        {
          title: "You win together",
          text: "Alliances free the regions one by one, then bring their strength against the capital of the Iron Crown.",
          image: { src: "/games/revolt/cimarela.webp", alt: "Cimarela's camp: a windmill, palm trees and the sea" },
        },
      ],
      facts: [
        ["Genre", "Online strategy"],
        ["Platform", "Android first"],
        ["Languages", "Arabic, French, English"],
        ["Title", "Working title"],
      ],
      coverAlt: "Tamoura's camp on a cliff, with a waterfall, red roofs and a watchtower",
      wideAlt: "A column of fighters and a mule cross a ridge at sunrise",
    },
    ar: {
      genre: "استراتيجية جماعية",
      status: "الأقرب إلى الإصدار",
      line: "ابنِ معسكرًا مخفيًا، واجمع المقاتلين، وحرّر بلدًا من خيالنا مع لاعبين آخرين",
      story:
        "تبدأ ببضع خيام في الجبل. تبني، وتدرّب المقاتلين، وتجنّد الأبطال، ثم تسير مع تحالفك على خريطة واحدة يتقاسمها كل اللاعبين. والعدو هو التاج الحديدي، الإمبراطورية التي تحتل الأرض.",
      features: [
        {
          title: "ثلاث أراضٍ وخريطة واحدة",
          text: "جبال تامورا وحقول أرز لانري وساحل سيماريلا متجاورة على خريطة واحدة. تختار موطنك، وتسير الجيوش من أرض إلى أخرى.",
          image: { src: "/games/revolt/map.webp", alt: "خريطة العالم: نهر ومعسكر ورتل من المقاتلين على الطريق" },
        },
        {
          title: "لكل أرض معسكرها",
          text: "تتغير البيوت والراية والناس حسب الأرض التي تختارها، ويظهر كل تطوير في المعسكر.",
          image: { src: "/games/revolt/lanrei.webp", alt: "معسكر لانري: بيوت من القش فوق حقول الأرز" },
        },
        {
          title: "النصر جماعي",
          text: "تحرر التحالفات المناطق واحدة تلو الأخرى، ثم تجمع قوتها أمام عاصمة التاج الحديدي.",
          image: { src: "/games/revolt/cimarela.webp", alt: "معسكر سيماريلا: طاحونة هواء ونخيل والبحر" },
        },
      ],
      facts: [
        ["النوع", "استراتيجية جماعية"],
        ["المنصة", "أندرويد أولًا"],
        ["اللغات", "العربية والفرنسية والإنجليزية"],
        ["الاسم", "اسم مؤقت"],
      ],
      coverAlt: "معسكر تامورا فوق الجرف، مع شلال وأسقف حمراء وبرج مراقبة",
      wideAlt: "رتل من المقاتلين وبغل يعبرون الجبل عند الشروق",
    },
  },
  "mountain-legion": {
    name: "Mountain Legion",
    workingTitle: true,
    cover: "/games/mountain-legion/cover.webp",
    wide: "/games/mountain-legion/wide.webp",
    og: "/games/mountain-legion/og.jpg",
    en: {
      genre: "Tactical action",
      status: "In development",
      line: "A young shepherd joins the rebels in the mountains. Few bullets, and every step counts",
      story:
        "In an invented colony of the 1950s, soldiers burn Mourad's village. He takes the mountain road and joins the rebels. He has little ammunition, so he waits, hides and chooses his moment.",
      features: [
        {
          title: "Stealth before fire",
          text: "Low walls and bushes hide you, and a shot gives you away. At night, lamps and dogs search the mountain.",
          image: { src: "/games/mountain-legion/night.webp", alt: "A farmhouse on the mountain at night, lit by an explosion" },
        },
        {
          title: "A story told in chapters",
          text: "Two chapters already play from start to finish in the studio, with film scenes and voices in Algerian Darija.",
          image: { src: "/games/mountain-legion/story.webp", alt: "Two fighters listen in the dark, from a film scene" },
        },
        {
          title: "An open land to survive in",
          text: "You land on a shore with an old revolver. You find food, build a hidden camp and free the villages one by one.",
          image: { src: "/games/mountain-legion/land.webp", alt: "A stone mill by the river in the open land" },
        },
      ],
      facts: [
        ["Genre", "Tactical action"],
        ["Platform", "Android first"],
        ["Languages", "Arabic, French, English"],
        ["Title", "Working title"],
      ],
      coverAlt: "Fighters stand around a campfire in the forest at night",
      wideAlt: "An old stone fort on a hill, in the open land",
    },
    ar: {
      genre: "حركة وتكتيك",
      status: "قيد التطوير",
      line: "راعٍ شاب ينضم إلى الثوار في الجبل. الرصاص قليل، ولكل خطوة ثمن",
      story:
        "في مستعمرة خيالية من خمسينيات القرن الماضي، يحرق الجنود قرية مراد، فيسلك طريق الجبل وينضم إلى الثوار. ذخيرته قليلة، لذلك ينتظر ويختبئ ويختار اللحظة المناسبة.",
      features: [
        {
          title: "التخفي قبل الرصاص",
          text: "تخفيك الجدران القصيرة والشجيرات، وتكشفك الطلقة الواحدة. وفي الليل تبحث عنك المصابيح والكلاب في الجبل.",
          image: { src: "/games/mountain-legion/night.webp", alt: "بيت جبلي في الليل يضيئه انفجار" },
        },
        {
          title: "قصة على فصول",
          text: "فصلان يُلعبان اليوم كاملين داخل الاستوديو، مع مشاهد سينمائية وأصوات بالدارجة الجزائرية.",
          image: { src: "/games/mountain-legion/story.webp", alt: "مقاتلان ينصتان في الظلام، من مشهد سينمائي" },
        },
        {
          title: "أرض مفتوحة للنجاة",
          text: "تصل إلى الشاطئ بمسدس قديم. تبحث عن الطعام، وتبني معسكرًا مخفيًا، وتحرر القرى واحدة تلو الأخرى.",
          image: { src: "/games/mountain-legion/land.webp", alt: "طاحونة حجرية قرب النهر في الأرض المفتوحة" },
        },
      ],
      facts: [
        ["النوع", "حركة وتكتيك"],
        ["المنصة", "أندرويد أولًا"],
        ["اللغات", "العربية والفرنسية والإنجليزية"],
        ["الاسم", "اسم مؤقت"],
      ],
      coverAlt: "مقاتلون حول نار المخيم في الغابة ليلًا",
      wideAlt: "حصن حجري قديم فوق تلة في الأرض المفتوحة",
    },
  },
  "freedom-faith": {
    name: "Freedom Faith",
    workingTitle: false,
    cover: "/games/freedom-faith/cover.webp",
    wide: "/games/freedom-faith/wide.webp",
    og: "/games/freedom-faith/og.jpg",
    en: {
      genre: "Squad action",
      status: "In development",
      line: "An invented army takes a modern Algiers. A delivery rider and his friends take it back, street by street",
      story:
        "Yacine delivers parcels. One morning the army of Norvane is in his neighbourhood. He gathers a few friends and starts to free it, from the alley to the flag on the post office. The army, the people and the events are all invented.",
      features: [
        {
          title: "You lead a squad",
          text: "Karim, Amine and Lila fight beside you. You tell them to attack, hold or follow.",
          image: { src: "/games/freedom-faith/squad.webp", alt: "Yacine and his squad in a street of Freedom Faith" },
        },
        {
          title: "Dawn, then night",
          text: "Two missions in the same neighbourhood. What you do at dawn changes what waits for you at night.",
          image: { src: "/games/freedom-faith/night.webp", alt: "The squad takes cover behind a low wall at night" },
        },
        {
          title: "People who move like people",
          text: "Many moves are recorded from a real actor. We made the walks and runs ourselves, so every foot stays where it lands.",
          image: { src: "/games/freedom-faith/move.webp", alt: "The squad moving through the city" },
        },
      ],
      facts: [
        ["Genre", "Squad action"],
        ["Platform", "Android first"],
        ["Languages", "Arabic, French, English"],
        ["Setting", "Alternate history"],
      ],
      coverAlt: "Yacine in the streets of Freedom Faith",
      wideAlt: "The city of Freedom Faith at night",
    },
    ar: {
      genre: "حركة مع فريق",
      status: "قيد التطوير",
      line: "جيش خيالي يحتل مدينة الجزائر في تاريخ بديل، وموزّع طرود وأصدقاؤه يستعيدونها شارعًا بعد شارع",
      story:
        "ياسين يوزّع الطرود. ذات صباح يجد جيش نورفان في حيّه، فيجمع بعض أصدقائه ويبدأ تحريره، من الزقاق إلى العلم فوق مبنى البريد. الجيش والشخصيات والأحداث كلها من الخيال.",
      features: [
        {
          title: "تقود فريقًا",
          text: "كريم وأمين وليلى يقاتلون إلى جانبك، وأنت تأمرهم بالهجوم أو الثبات أو اللحاق بك.",
          image: { src: "/games/freedom-faith/squad.webp", alt: "ياسين وفريقه في أحد شوارع Freedom Faith" },
        },
        {
          title: "الفجر ثم الليل",
          text: "مهمتان في الحي نفسه، وما تفعله عند الفجر يغيّر ما ينتظرك في الليل.",
          image: { src: "/games/freedom-faith/night.webp", alt: "الفريق يحتمي خلف جدار قصير ليلًا" },
        },
        {
          title: "حركة طبيعية",
          text: "حركات كثيرة مسجلة من ممثل حقيقي. أما المشي والجري فصنعناهما بأنفسنا، لتثبت كل قدم حيث تنزل.",
          image: { src: "/games/freedom-faith/move.webp", alt: "الفريق يتحرك داخل المدينة" },
        },
      ],
      facts: [
        ["النوع", "حركة مع فريق"],
        ["المنصة", "أندرويد أولًا"],
        ["اللغات", "العربية والفرنسية والإنجليزية"],
        ["العالم", "تاريخ بديل"],
      ],
      coverAlt: "ياسين في شوارع Freedom Faith",
      wideAlt: "مدينة Freedom Faith ليلًا",
    },
  },
};
