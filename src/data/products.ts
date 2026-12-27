/**
 * منتجات متجر عالم المكعبات.
 * مصدر الصور: مجلد Google Drive الخاص بالمتجر (46 صورة فريدة، تم استبعاد نسختين مكررتين).
 * ملاحظة: لم تتوفر في المصدر أسعار أو توفر مخزون، لذلك لا تُعرض أسعار مخترعة.
 * أي مواصفة (عدد قطع، عمر، أبعاد، موديل) مأخوذة مما هو مكتوب على الصور/العبوات نفسها.
 */

export type CategorySlug =
  | "landmarks"
  | "stadiums"
  | "vehicles"
  | "characters"
  | "creatures"
  | "mini-city"
  | "decor"
  | "games";

export type Category = {
  slug: CategorySlug;
  name: string;
  tagline: string;
  cover: string;
  color: string;
};

export type Product = {
  slug: string;
  name: string;
  description: string;
  category: CategorySlug;
  images: string[];
  /** السعر بالدينار العراقي — غير متوفر في المصدر */
  price?: number;
  pieces?: number;
  age?: string;
  specs?: { label: string; value: string }[];
  featured?: boolean;
};

const img = (n: string) => `/products/p${n}.webp`;

export const categories: Category[] = [
  {
    slug: "landmarks",
    name: "مباني ومعالم",
    tagline: "قلاع ومعالم عالمية بالمكعبات",
    cover: img("028"),
    color: "bg-sky-100",
  },
  {
    slug: "stadiums",
    name: "ملاعب ثلاثية الأبعاد",
    tagline: "مجسمات ملاعب كرة القدم",
    cover: img("004"),
    color: "bg-emerald-100",
  },
  {
    slug: "vehicles",
    name: "سيارات ومركبات",
    tagline: "سيارات سباق وقطارات وطائرات",
    cover: img("012"),
    color: "bg-red-100",
  },
  {
    slug: "characters",
    name: "شخصيات ومجسمات",
    tagline: "شخصيات وأبطال ولاعبون",
    cover: img("018"),
    color: "bg-violet-100",
  },
  {
    slug: "creatures",
    name: "حيوانات ومخلوقات",
    tagline: "بومة وباندا وديناصورات",
    cover: img("016"),
    color: "bg-amber-100",
  },
  {
    slug: "mini-city",
    name: "بيوت ومتاجر مصغّرة",
    tagline: "مشاهد المدينة والبيوت",
    cover: img("043"),
    color: "bg-pink-100",
  },
  {
    slug: "decor",
    name: "ديكور وزهور",
    tagline: "نباتات وزهور ولوحات للزينة",
    cover: img("050"),
    color: "bg-lime-100",
  },
  {
    slug: "games",
    name: "ألغاز وألعاب",
    tagline: "جيغسو وألعاب ورق ونرد",
    cover: img("034"),
    color: "bg-orange-100",
  },
];

// مرتبة من الأحدث إلى الأقدم حسب تاريخ رفع الصور في المجلد
export const products: Product[] = [
  {
    slug: "stamford-bridge-stadium-3d",
    name: "ملعب ستامفورد بريدج – مجسم ثلاثي الأبعاد",
    description:
      "مجسم تركيب ثلاثي الأبعاد لملعب ستامفورد بريدج في علبة أنيقة مع حافلة صغيرة، مناسب لمحبي كرة القدم.",
    category: "stadiums",
    images: [img("003")],
    specs: [
      { label: "العلامة على العبوة", value: "Unitedream" },
      { label: "النوع", value: "بازل ثلاثي الأبعاد" },
    ],
  },
  {
    slug: "yellow-pylons-stadium-3d",
    name: "ملعب بأبراج صفراء – مجسم ثلاثي الأبعاد",
    description:
      "مجسم ملعب كرة قدم ثلاثي الأبعاد بتفاصيل المدرجات والأبراج الصفراء وأرضية خضراء.",
    category: "stadiums",
    images: [img("004")],
    specs: [{ label: "النوع", value: "بازل ثلاثي الأبعاد" }],
  },
  {
    slug: "etihad-stadium-3d",
    name: "ملعب الاتحاد (Etihad) – مجسم ثلاثي الأبعاد",
    description:
      "مجسم تركيب ثلاثي الأبعاد لملعب الاتحاد بمدرجاته الدائرية وقاعدته الخضراء.",
    category: "stadiums",
    images: [img("005")],
    specs: [
      { label: "العلامة على العبوة", value: "Unitedream" },
      { label: "النوع", value: "بازل ثلاثي الأبعاد" },
    ],
  },
  {
    slug: "gingerbread-candy-house",
    name: "بيت الحلوى الوردي",
    description:
      "بيت مزخرف بالحلويات والمصاصات مع عربة صغيرة وماكينة علكة، قطعة ملونة تضيف البهجة لأي رف.",
    category: "mini-city",
    images: [img("006")],
  },
  {
    slug: "red-white-stadium-3d",
    name: "ملعب أحمر وأبيض – مجسم ثلاثي الأبعاد",
    description:
      "مجسم ملعب كرة قدم ثلاثي الأبعاد بحافة حمراء وسقف أبيض مع حافلة صغيرة بجانبه.",
    category: "stadiums",
    images: [img("008")],
    specs: [{ label: "النوع", value: "بازل ثلاثي الأبعاد" }],
  },
  {
    slug: "guardian-spider-set",
    name: "مجسم العنكبوت الحارس (Guardian)",
    description:
      "مجموعة تركيب لمخلوق حارس بثماني أرجل مفصلية وعين مركزية، تأتي مع عبوتها ودليل التركيب.",
    category: "creatures",
    images: [img("010"), img("015")],
    age: "+6",
    specs: [
      { label: "الاسم على العبوة", value: "Guardian" },
      { label: "العمر المكتوب على العبوة", value: "+6" },
    ],
  },
  {
    slug: "statue-of-liberty",
    name: "تمثال الحرية",
    description:
      "مجسم معماري لتمثال الحرية بقاعدة رمادية وتفاصيل دقيقة، تحفة مميزة للعرض.",
    category: "landmarks",
    images: [img("011")],
  },
  {
    slug: "classic-black-muscle-car",
    name: "سيارة كلاسيكية سوداء",
    description:
      "سيارة سوداء بتفاصيل المحرك الظاهر والعجلات العريضة، من سلسلة السيارات التقنية.",
    category: "vehicles",
    images: [img("012")],
    featured: true,
  },
  {
    slug: "pompompurin-carousel",
    name: "دوّارة الألعاب بشخصية بومبومبورين",
    description:
      "مجسم ملوّن لدوّارة ملاهي بأقواس حمراء وزرقاء وشخصية كرتونية لطيفة في المنتصف.",
    category: "characters",
    images: [img("013")],
  },
  {
    slug: "magic-school-castle",
    name: "قلعة المدرسة السحرية (Magic School)",
    description:
      "قلعة ضخمة بأبراج مدببة وتفاصيل معمارية كثيرة، تُعرض بعبوتها وبنسخة مضاءة ليلاً.",
    category: "landmarks",
    images: [img("014")],
    featured: true,
    specs: [{ label: "الاسم على العبوة", value: "Magic School" }],
  },
  {
    slug: "white-owl-model",
    name: "مجسم البومة البيضاء مع الرسالة",
    description:
      "بومة بيضاء بجناحين مفرودين على قاعدة خشبية الشكل، تحمل رسالة مختومة بالشمع الأحمر.",
    category: "creatures",
    images: [img("016")],
    featured: true,
  },
  {
    slug: "magic-castle-micro",
    name: "القلعة السحرية (Magic Castle)",
    description:
      "قلعة سحرية صغيرة التفاصيل بأبراج وساحات، مع صور توضح الزوايا المختلفة للمجسم.",
    category: "landmarks",
    images: [img("017")],
    featured: true,
    specs: [{ label: "الاسم على الصورة", value: "Magic Castle" }],
  },
  {
    slug: "magic-book-minifigures",
    name: "كتاب السحر مع ثلاث شخصيات",
    description:
      "كتاب سحري مزخرف يُفتح على مشهد صغير، ومعه ثلاث شخصيات مصغّرة بأزيائها.",
    category: "characters",
    images: [img("018")],
  },
  {
    slug: "ice-cream-truck",
    name: "شاحنة الآيس كريم",
    description:
      "شاحنة آيس كريم زرقاء بألوان فاتحة وقمة على شكل كوز آيس كريم، مع دمية واحدة.",
    category: "mini-city",
    images: [img("019")],
    pieces: 184,
    specs: [
      { label: "عدد القطع", value: "184 قطعة" },
      { label: "الملحقات", value: "دمية واحدة (+1 doll)" },
      { label: "التغليف", value: "بدون علبة ملونة" },
    ],
  },
  {
    slug: "footballer-de-bruyne",
    name: "شخصية لاعب كرة قدم – De Bruyne",
    description:
      "شخصية مصغّرة للاعب بقميص أحمر يلعب بالكرة، مع قاعدة سوداء للعرض.",
    category: "characters",
    images: [img("020")],
    specs: [{ label: "الاسم على القاعدة", value: "De Bruyne" }],
  },
  {
    slug: "christmas-santa-frame",
    name: "لوحة بابا نويل بالمكعبات",
    description:
      "إطار ثلاثي الأبعاد مزين ببابا نويل وسماء مرصعة بالنجوم، مناسب كهدية وديكور الأعياد.",
    category: "decor",
    images: [img("021"), img("033")],
    pieces: 1079,
    age: "+10",
    featured: true,
    specs: [
      { label: "عدد القطع", value: "1079 قطعة" },
      { label: "العمر المكتوب على العبوة", value: "+10" },
      { label: "رقم الموديل", value: "88014" },
    ],
  },
  {
    slug: "ss7c-electric-locomotive",
    name: "قطار القاطرة الكهربائية SS7C",
    description:
      "طقم قاطرة كهربائية مع عربات ركاب، مكتوب على العبوة أنه يسير في الاتجاهين ويحتوي على أضواء وصوت.",
    category: "vehicles",
    images: [img("022")],
    featured: true,
    specs: [
      { label: "العلامة", value: "KUKATOYS" },
      { label: "الموديل", value: "SS7C" },
      { label: "الميزات المكتوبة", value: "سير بالاتجاهين، أضواء وصوت" },
    ],
  },
  {
    slug: "yellow-family-house",
    name: "البيت العائلي الأصفر",
    description:
      "بيت بسقف أخضر وواجهة صفراء مع سيارة صغيرة، ويُفتح ليكشف عن الغرف الداخلية المؤثثة.",
    category: "mini-city",
    images: [img("023")],
  },
  {
    slug: "unlock-card-game",
    name: "لعبة الورق Unlock!",
    description:
      "لعبة ألغاز وورق للمغامرات تحتوي على بطاقات ودليل، مناسبة لجلسات العائلة والأصدقاء.",
    category: "games",
    images: [img("024")],
    specs: [{ label: "الاسم على العبوة", value: "Unlock!" }],
  },
  {
    slug: "london-impress-puzzle-1000",
    name: "بازل جيغسو – لندن (1000 قطعة)",
    description:
      "لوحة بازل برسمة تفصيلية لمعالم مدينة لندن، مقاس كبير مناسب لوقت الهدوء والتركيز.",
    category: "games",
    images: [img("025")],
    pieces: 1000,
    age: "+14",
    specs: [
      { label: "عدد القطع", value: "1000 قطعة" },
      { label: "العمر المكتوب على العبوة", value: "+14" },
      { label: "المقاس", value: "70 × 50 سم" },
      { label: "العلامة", value: "Amazqi" },
    ],
  },
  {
    slug: "succulent-bricks-planter",
    name: "نبتة الصبّار والأزهار بالمكعبات",
    description:
      "تنسيق نباتي بالمكعبات يضم أزهاراً صفراء ووردية في حوض أزرق، لا يحتاج سقاية أبداً.",
    category: "decor",
    images: [img("026")],
  },
  {
    slug: "white-sports-car-911",
    name: "سيارة رياضية بيضاء (911)",
    description:
      "سيارة سباق بيضاء بخطوط حمراء وجناح خلفي كبير وتفاصيل هيكل واقعية.",
    category: "vehicles",
    images: [img("027")],
  },
  {
    slug: "eiffel-tower-micro",
    name: "برج إيفل – مكعبات مصغّرة",
    description:
      "برج إيفل رمادي بقطع صغيرة جداً على قاعدة خضراء بأشجار، مجسم مثالي للمكتب.",
    category: "landmarks",
    images: [img("028")],
  },
  {
    slug: "dinosaur-island-set",
    name: "مجموعة الديناصورات والجزيرة",
    description:
      "ديناصورات مع كوخ استكشاف ونخيل وكرة شفافة بشخصية صغيرة، لمحبي مغامرات ما قبل التاريخ.",
    category: "creatures",
    images: [img("029")],
  },
  {
    slug: "panda-micro-bricks",
    name: "مجسم الباندا بالمكعبات الصغيرة",
    description:
      "باندا لطيفة بتعبير حزين مصنوعة من مكعبات صغيرة، تأتي في علبة خضراء أنيقة.",
    category: "creatures",
    images: [img("030")],
    specs: [{ label: "أبعاد العبوة", value: "14 × 7 × 18 سم" }],
  },
  {
    slug: "chinese-pagoda-garden",
    name: "حديقة الباغودا الصينية",
    description:
      "مشهد حديقة صينية بأبراج الباغودا وجسور وأشجار مزهرة على قاعدة زرقاء.",
    category: "landmarks",
    images: [img("031")],
  },
  {
    slug: "swat-police-6in1",
    name: "شرطة النمر الخاصة – 6 في 1",
    description:
      "مجموعة شرطة تتحول إلى ست مركبات صغيرة تشمل شاحنة وطائرة هليكوبتر وقارباً مع شخصيات.",
    category: "vehicles",
    images: [img("032")],
    specs: [
      { label: "العلامة", value: "Lelebrother" },
      { label: "الرقم", value: "8732-7" },
      { label: "النظام", value: "6 في 1" },
    ],
  },
  {
    slug: "merry-christmas-puzzle-1000",
    name: "بازل جيغسو – ميلاد مجيد (1000 قطعة)",
    description:
      "لوحة جيغسو دافئة لغرفة الميلاد مع شجرة وبابا نويل ومدفأة وهدايا.",
    category: "games",
    images: [img("034")],
    pieces: 1000,
    age: "+14",
    featured: true,
    specs: [
      { label: "عدد القطع", value: "1000 قطعة" },
      { label: "العمر المكتوب على العبوة", value: "+14" },
      { label: "المقاس", value: "70 × 50 سم" },
      { label: "العلامة", value: "Oddwaxs" },
    ],
  },
  {
    slug: "orange-formula-one-car",
    name: "سيارة فورمولا 1 برتقالية",
    description:
      "سيارة سباق فورمولا بلون برتقالي وأزرق وتفاصيل أجنحة وعجلات واسعة.",
    category: "vehicles",
    images: [img("035")],
  },
  {
    slug: "ambulance-airplane",
    name: "طائرة الإسعاف مع سيارة الإسعاف",
    description:
      "طائرة إسعاف بيضاء بخطوط حمراء مع سيارة إسعاف وشخصيات الطاقم الطبي والمريض.",
    category: "vehicles",
    images: [img("036")],
    specs: [{ label: "الرقم على العبوة", value: "0370" }],
  },
  {
    slug: "mini-carousel-6in1",
    name: "الملاهي المصغّرة – دوّارة 6 في 1",
    description:
      "مجموعة ملاهي ملونة تضم دوّارة وألعاباً أخرى مع شخصيتين، يمكن تركيبها بست طرق.",
    category: "mini-city",
    images: [img("037")],
    featured: true,
    specs: [{ label: "النظام", value: "6 في 1" }],
  },
  {
    slug: "waterfall-pavilion-garden",
    name: "جناح الشلال والحديقة المصغّرة",
    description:
      "مشهد صغير لجناح تقليدي بجانب شلال مائي وأشجار مزهرة على قاعدة زرقاء.",
    category: "landmarks",
    images: [img("038")],
    specs: [{ label: "الأبعاد المكتوبة", value: "13 × 13.5 × 9.5 سم" }],
  },
  {
    slug: "black-formula-one-car",
    name: "سيارة فورمولا 1 سوداء",
    description:
      "سيارة سباق فورمولا سوداء بخطوط انسيابية وأجنحة أمامية وخلفية واضحة.",
    category: "vehicles",
    images: [img("039")],
    featured: true,
  },
  {
    slug: "green-dice-set",
    name: "طقم نرد أخضر لامع",
    description:
      "مجموعة نرد متعدد الأوجه بلون أخضر لامع وأرقام ذهبية، تناسب ألعاب الطاولة وأدوار اللعب.",
    category: "games",
    images: [img("040")],
    specs: [{ label: "المعروض في الصورة", value: "7 نرد" }],
  },
  {
    slug: "warship-8in1",
    name: "السفينة الحربية – 8 في 1",
    description:
      "مجموعة بحرية تتحول إلى ثماني مركبات صغيرة بينها سفن وطائرات وجنود.",
    category: "vehicles",
    images: [img("041")],
    pieces: 926,
    specs: [
      { label: "عدد القطع", value: "926 قطعة" },
      { label: "النظام", value: "8 في 1" },
    ],
  },
  {
    slug: "blue-orange-sports-car",
    name: "سيارة سباق زرقاء وبرتقالية",
    description:
      "سيارة رياضية بألوان زرقاء وبرتقالية جريئة وجناح خلفي كبير.",
    category: "vehicles",
    images: [img("042")],
  },
  {
    slug: "candy-shop-street",
    name: "متجر الحلويات – مشهد الشارع",
    description:
      "واجهة متجر حلويات وردية بمصاصة كبيرة وشخصية صغيرة، من سلسلة مشاهد الشارع.",
    category: "mini-city",
    images: [img("043")],
    specs: [{ label: "العلامة على العبوة", value: "LOZ" }],
  },
  {
    slug: "mario-bullet-bill-set",
    name: "مجموعة ماريو مع القذيفة",
    description:
      "مشهد مغامرة صغير بشخصية ماريو وقذائف سوداء وفطر أحمر وشخصية مقنعة.",
    category: "characters",
    images: [img("044")],
  },
  {
    slug: "footballer-lewandowski",
    name: "شخصية لاعب كرة قدم – Lewandowski",
    description:
      "شخصية مصغّرة للاعب بقميص أبيض يلعب بالكرة، مع قاعدة سوداء للعرض.",
    category: "characters",
    images: [img("045")],
    specs: [{ label: "الاسم على القاعدة", value: "Lewandowski" }],
  },
  {
    slug: "mystery-machine-van",
    name: "الحافلة الغامضة مع الشخصيات",
    description:
      "حافلة خضراء وزرقاء بزخارف مميزة مع كلب وشخصيات ومخلوقات الغابة المخيفة.",
    category: "characters",
    images: [img("046")],
  },
  {
    slug: "rail-transit-high-speed-train",
    name: "القطار السريع – Rail Transit",
    description:
      "قطار سريع أبيض وأزرق مع شخصيات ومشاهد داخلية للمحطة، ضمن سلسلة النقل بالسكك.",
    category: "vehicles",
    images: [img("047")],
    featured: true,
    specs: [{ label: "الرقم على العبوة", value: "QL0318" }],
  },
  {
    slug: "halloween-cottage",
    name: "كوخ الهالوين",
    description:
      "كوخ مزخرف بأجواء الهالوين مع قبور وقرع وقطط سوداء وأشباح صغيرة.",
    category: "mini-city",
    images: [img("048")],
    featured: true,
    specs: [{ label: "العلامة على العبوة", value: "LOZ" }],
  },
  {
    slug: "footballer-raul-jimenez",
    name: "شخصية لاعب كرة قدم – Raúl Jiménez",
    description:
      "شخصية مصغّرة للاعب بقميص أخضر وكرة، بتصميم المنتخب المكسيكي.",
    category: "characters",
    images: [img("049")],
    specs: [{ label: "الاسم على الصورة", value: "Raúl Jiménez" }],
  },
  {
    slug: "orchid-flower-pot",
    name: "أصيص زهور الأوركيد",
    description:
      "زهور أوركيد بالمكعبات في أصيص أزرق، تبدو كنبتة حقيقية وتدوم طويلاً.",
    category: "decor",
    images: [img("050")],
  },
];

export const hasPrices = products.some((p) => typeof p.price === "number");

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function countInCategory(slug: CategorySlug) {
  return products.filter((p) => p.category === slug).length;
}

export function formatPrice(price?: number) {
  if (typeof price !== "number") return null;
  return `${price.toLocaleString("ar-IQ")} د.ع`;
}

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/1DTBqd4W3A/",
  map: "https://www.bing.com/maps/search?q=33.535854%2C44.434799&cp=33.535854~44.434799&lvl=16",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=44.4248%2C33.5288%2C44.4448%2C33.5428&layer=mapnik&marker=33.535854%2C44.434799",
};
