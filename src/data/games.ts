export type GameCategory =
  | 'أكشن'
  | 'سيارات'
  | 'ألغاز'
  | 'رياضة'
  | 'مغامرات';

export type GameSource = 'GameDistribution' | 'GamePix';

export interface GameItem {
  id: string;
  title: string;
  category: GameCategory;
  source: GameSource;
  thumbnail: string;
  embedUrl: string;
  description: string;
}

export const CATEGORIES: Array<'الكل' | GameCategory> = [
  'الكل',
  'أكشن',
  'سيارات',
  'ألغاز',
  'رياضة',
  'مغامرات',
];

export const SOURCES: Array<'الكل' | GameSource> = [
  'الكل',
  'GameDistribution',
  'GamePix',
];

/**
 * قائمة الألعاب الرئيسية (GAMES_DATA)
 * تضم نخبة ألعاب 3D (WebGL / Unity) وأشهر ألعاب المتصفح من GameDistribution و GamePix فقط
 * (جميع الروابط مفحوصة وتعمل بالتضمين المباشر بدون قيود حظر).
 * لإضافة لعبة جديدة: انسخ أحد الكائنات التالية وألصقه في المصفوفة مع تعديل الحقول.
 */
export const GAMES_DATA: GameItem[] = [
  // ================= ألعاب 3D (WebGL / Unity) — سيارات وسباقات Stunt =================
  {
    id: 'gd-hyper-cars-stunt',
    title: 'Hyper Cars Stunt Racing — سيارات الستنت 3D',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/93407da92fe043e7b4b70fcc919ed8a4-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/93407da92fe043e7b4b70fcc919ed8a4/',
    description:
      'محاكي قيادة وحركات بهلوانية ثلاثي الأبعاد في عالم مفتوح ضخم! انطلق بأسرع السيارات الخارقة على المنحدرات العملاقة ونفّذ قفزات وتفحيطاً مذهلاً.',
  },
  {
    id: 'gp-moto-x3m-spooky',
    title: 'Moto X3M: أرض الرعب',
    category: 'سيارات',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/moto-x3m-spooky-land/cover/moto-x3m-spooky-land.png?w=512',
    embedUrl: 'https://play.gamepix.com/moto-x3m-spooky-land/embed?sid=1',
    description:
      'أشهر لعبة سباق دراجات نارية وعقبات على المتصفح! قد دراجتك عبر مسارات مليئة بالمنحدرات والفخاخ المتحركة ونفّذ شقلبات هوائية لتحقيق 3 نجوم.',
  },
  {
    id: 'gd-cool-supercars-stunts',
    title: 'Cool SuperCars Stunts PvP — تحدي السوبركار 3D',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/c0ec7c50918143e8b7ba4b32282ed0e9-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/c0ec7c50918143e8b7ba4b32282ed0e9/',
    description:
      'تحكّم بسيارات السوبر كار الفاخرة في 3 أوضاع لعب مثيرة! استعرض مهارات الدريفت والقفز فوق الحلقات المشتعلة مع إمكانية تعديل السيارة.',
  },
  {
    id: 'gd-epic-stunts-pvp-3d',
    title: 'Epic Stunts PvP 3D — سباقات القفز الملحمية',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/a75b82d28b4b4083bbc8ad4394570d97-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/a75b82d28b4b4083bbc8ad4394570d97/',
    description:
      'استعرض قوتك بسيارات العضلات الأمريكية والرياضية في حلبات قفز ثلاثية الأبعاد! اختر بين 3 أنماط لعب وخصص سيارتك بحرية.',
  },
  {
    id: 'gp-mr-racer',
    title: 'MR RACER — سباق السيارات 3D',
    category: 'سيارات',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/mr-racer-car-racing-game/cover/mr-racer-car-racing-game.png?w=512',
    embedUrl: 'https://play.gamepix.com/mr-racer-car-racing-game/embed?sid=1',
    description:
      'تجربة سباق سيارات ثلاثية الأبعاد سريعة ومليئة بالتحدي! خصّص سيارتك الرياضية وطوّر سرعتها القصوى لتتجاوز المنافسين على الطرق السريعة.',
  },
  {
    id: 'gd-gt-traffic-racer',
    title: 'GT Traffic Racer — سباق GT السريع',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/cecfade6d8ef4fb7a4b1924452da4204-1280x720.jpg',
    embedUrl: 'https://html5.gamedistribution.com/cecfade6d8ef4fb7a4b1924452da4204/',
    description:
      'قد 6 سيارات GT خارقة بسرعات جنونية عبر 3 طرق سريعة ثلاثية الأبعاد وتفادَ الازدحام المروري بدقة دون اصطدام.',
  },
  {
    id: 'gd-downtown-parkour-drive',
    title: 'Downtown Parkour Drive — باركور السيارات 3D',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/88b612dc230a4589bffcfe9dbb963912-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/88b612dc230a4589bffcfe9dbb963912/',
    description:
      'حلبة تدريب وقيادة حرة وسط المدينة! اقفز بالسيارات الرياضية فوق المنصات العالية وتجاوز العقبات الهندسية بمهارة واحترافية.',
  },
  {
    id: 'gd-two-rx7-drifters',
    title: 'Two RX7 Drifters — دريفت RX7 ثنائي',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/f85eee6b515c4aecb0ef6c6563d05e39-1280x720.jpg',
    embedUrl: 'https://html5.gamedistribution.com/f85eee6b515c4aecb0ef6c6563d05e39/',
    description:
      'انطلق بسيارة RX7 الرياضية عبر 3 حلبات دريفت مذهلة! نافس بمفردك أو تحدَّ صديقك وجهاً لوجه في وضع اللاعبين على نفس الجهاز.',
  },
  {
    id: 'gd-bimka-drive',
    title: 'Bimka Drive — تحطيم السيارات بفيزياء 3D',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/b210ded71717487780f38cc96f5d20b4-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/b210ded71717487780f38cc96f5d20b4/',
    description:
      'قيادة حرة بلا قيود تعتمد على فيزياء تحطم السيارات الواقعية! اختبر قوة المركبات على المطبات والمنحدرات وشاهد تأثير التصادم الحقيقي.',
  },
  {
    id: 'gp-demolition-derby-life',
    title: 'Demolition Derby Life — حلبة التصادم 3D',
    category: 'سيارات',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/demolition-derby-life/cover/demolition-derby-life.png?w=512',
    embedUrl: 'https://play.gamepix.com/demolition-derby-life/embed?sid=1',
    description:
      'ادخل حلبة تصادم السيارات ثلاثية الأبعاد! حطّم مركبات المنافسين وابقَ آخر سيارة صامدة في الساحة.',
  },
  {
    id: 'gd-vex-x3m-3',
    title: 'Vex X3M 3 — سباق الدراجات الخارق',
    category: 'سيارات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/ce1b2e5eabe44debb11bf77cd04c0f85-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/ce1b2e5eabe44debb11bf77cd04c0f85/',
    description:
      'تجمع بين سرعة Moto X3M وتحديات سلسلة Vex الشهيرة! اندفع بدراجتك عبر حلبات مليئة بالفخاخ والمنحدرات عبر 30 مستوى متصاعد الصعوبة.',
  },

  // ================= ألعاب تصويب FPS وأكشن 3D =================
  {
    id: 'gp-funny-shooter-2',
    title: 'Funny Shooter 2 — تصويب 3D',
    category: 'أكشن',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/funny-shooter-2/cover/funny-shooter-2.png?w=512',
    embedUrl: 'https://play.gamepix.com/funny-shooter-2/embed?sid=1',
    description:
      'لعبة أكشن وتصويب من منظور الشخص الأول (FPS) ثلاثية الأبعاد عالية الإثارة! واجه موجات متصاعدة من الأعداء والزعماء مع تطوير ترسانة الأسلحة.',
  },
  {
    id: 'gd-stalker-strike',
    title: 'STALKER-Strike — تصويب تكتيكي FPS',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/a4ca6284c30447e79b6fb81223d1c264-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/a4ca6284c30447e79b6fb81223d1c264/',
    description:
      'لعبة تصويب منظور أول (FPS) تكتيكية ثلاثية الأبعاد مستوحاة من CS و Valorant! قاتل في مناطق خطرة وخصص أسلحتك لهزيمة الفرق المنافسة.',
  },
  {
    id: 'gd-strike-zone',
    title: 'Strike Zone — مواجهات 5 ضد 5 التكتيكية',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/d282013140bd440e8a0c85fdfc06651e-1280x720.jpg',
    embedUrl: 'https://html5.gamedistribution.com/d282013140bd440e8a0c85fdfc06651e/',
    description:
      'لعبة تصويب فرق تكتيكية 5 ضد 5! اختر القوات الخاصة أو المهاجمين وخض جولات زرع وإبطال القنابل بذكاء وسرعة رد فعل.',
  },
  {
    id: 'gd-fps-toy-realism',
    title: 'FPS Toy Realism — مواجهات الفرق 12 ضد 12',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/797895eeb73f436b95b8683fafd5a65e-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/797895eeb73f436b95b8683fafd5a65e/',
    description:
      'تجربة تصويب منظور أول (FPS) بفيزياء إطلاق دقيقة ومعارك فرق ضخمة 12 ضد 12 داخل خرائط واسعة مليئة بنقاط التغطية.',
  },
  {
    id: 'gp-vexon',
    title: 'Vexon — تصويب منظور أول سريع 3D',
    category: 'أكشن',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/vexon/cover/vexon.png?w=512',
    embedUrl: 'https://play.gamepix.com/vexon/embed?sid=1',
    description:
      'لعبة تصويب منظور أول (FPS) حديثة برسومات 3D حادة ومواجهات قريبة سريعة الإيقاع داخل ساحات قتال متعددة المستويات.',
  },
  {
    id: 'gd-counter-craft-sniper',
    title: 'Counter Craft Sniper — قناص المكعبات FPS',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/47fe523bf21d4eaa951e1e0998a1b96c-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/47fe523bf21d4eaa951e1e0998a1b96c/',
    description:
      'لعبة تصويب قناص منظور أول (FPS) ثلاثية الأبعاد! احمِ المدينة من موجات الغزاة باستخدام بندقية القنص بعيدة المدى وسرعة التصويب.',
  },
  {
    id: 'gd-battle-shot-elite',
    title: 'Battle Shot Elite — معركة النخبة 3D',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/941884f64e32420fb9791859d7d3fba3-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/941884f64e32420fb9791859d7d3fba3/',
    description:
      'لعبة تصويب وأكشن ثلاثية الأبعاد عالية الحماس! جهّز عتادك القتالي، وافتح المكافآت، وسيطر على ساحة المعركة بالمهارة والاستراتيجية.',
  },
  {
    id: 'gd-mecha-war',
    title: 'Mecha War — قتال الروبوتات العملاقة 3D',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/bdfba23a111a457cb9fe982d4b63d75d-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/bdfba23a111a457cb9fe982d4b63d75d/',
    description:
      'معارك روبوتات قتالية من منظور الشخص الثالث! خصّص أسلحة الذراعين والوحدات الخلفية وخض مواجهات 1 ضد 1 و 2 ضد 2 في الساحة.',
  },
  {
    id: 'gd-revoxel-3d',
    title: 'Revoxel 3D — تصويب RPG مستقبلي',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/a571ac94d1ed4b2e84a3d604856d81e6-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/a571ac94d1ed4b2e84a3d604856d81e6/',
    description:
      'انغمس في مدينة سايبربانك ثلاثية الأبعاد مليئة بالروبوتات والشركات المعادية! طوّر أسلحتك وقدراتك في تجربة أكشن وRPG سريعة.',
  },
  {
    id: 'gd-sniper-wars-criminal',
    title: 'Sniper Wars — مهام القناص المحترف',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/ee89787adb7b4ddcbb3eba00fee19581-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/ee89787adb7b4ddcbb3eba00fee19581/',
    description:
      'مهام قنص ثلاثية الأبعاد تتطلب تركيزاً عالياً! راقب المدينة عبر المنظار، واكتشف الهدف المطلوب وسط الزحام، وأطلق طلقة حاسمة.',
  },
  {
    id: 'gd-ragdoll-knights',
    title: 'Ragdoll Knights — قتال السيوف الفيزيائي 3D',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/e14cba97aa044b869d386eeed2a90807-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/e14cba97aa044b869d386eeed2a90807/',
    description:
      'معارك العصور الوسطى بفيزياء Ragdoll واقعية ثلاثية الأبعاد! اختر السيف أو الفأس أو الرمح وأسقط خصومك في حلبة القتال.',
  },
  {
    id: 'gd-gang-war-strike',
    title: 'حرب العصابات: تصويب 3D',
    category: 'أكشن',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/d2a97a5322cf425b916e30ebed28020d-1280x720.jpg',
    embedUrl: 'https://html5.gamedistribution.com/d2a97a5322cf425b916e30ebed28020d/',
    description:
      'معركة تصويب جماعية ثلاثية الأبعاد سريعة الإيقاع! اختر فريقك واستخدم أسلحة متطورة للسيطرة على مناطق المواجهة.',
  },
  {
    id: 'gp-stickman-street-fighting',
    title: 'Stickman Street Fighting 3D — قتال الشوارع',
    category: 'أكشن',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/stickman-street-fighting/cover/stickman-street-fighting.png?w=512',
    embedUrl: 'https://play.gamepix.com/stickman-street-fighting/embed?sid=1',
    description:
      'لعبة قتال شوارع ثلاثية الأبعاد بأسلوب الستيكمان! وجّه اللكمات والركلات المتتالية وتفوّق على عصابات المدينة.',
  },

  // ================= مغامرات ورياضة وألغاز =================
  {
    id: 'gd-fireboy-watergirl-7',
    title: 'الولد النار والبنت الماء 7',
    category: 'مغامرات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/d4a3629101574bc39bd8f9d1888ca58e-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/d4a3629101574bc39bd8f9d1888ca58e/',
    description:
      'المغامرة التعاونية الأشهر عالمياً! ساعد فتى النار وفتاة الماء في استكشاف المعابد الغامضة، وتفعيل المفاتيح، وتجاوز فخاخ الحمم والمياه.',
  },
  {
    id: 'gp-slope-racing-3d',
    title: 'Slope Racing 3D — المنحدر السريع',
    category: 'مغامرات',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/slope-racing-3d/cover/slope-racing-3d.png?w=512',
    embedUrl: 'https://play.gamepix.com/slope-racing-3d/embed?sid=1',
    description:
      'اختبر سرعة بديهتك في هذا المنحدر الثلاثي الأبعاد اللانهائي! تحكم بالكرة المتدحرجة بسرعة متزايدة وتفادَ السقوط والحواجز الحمراء.',
  },
  {
    id: 'gd-obby-jail-parkour',
    title: 'Obby — باركور الهروب 3D',
    category: 'مغامرات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/3bbe72ba374644f5b7360a993fa8bc46-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/3bbe72ba374644f5b7360a993fa8bc46/',
    description:
      'مغامرة باركور ثلاثية الأبعاد مستوحاة من ألعاب روبلوكس! اقفز فوق المنصات المعلقة وتجاوز الحواجز الليزرية للوصول إلى خط النهاية.',
  },
  {
    id: 'gd-sea-survivor-3d',
    title: 'Sea Survivor 3D — معركة الأساطيل البحرية',
    category: 'مغامرات',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/eb25eb69dac34cf185ec391c93119f28-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/eb25eb69dac34cf185ec391c93119f28/',
    description:
      'اصمد أمام موجات السفن المعادية في معارك بحرية ثلاثية الأبعاد! أطلق المدافع الثقيلة واجمع الغنائم لتطوير سفينتك القتالية.',
  },
  {
    id: 'gp-basketball-stars',
    title: 'Basketball Stars — نجوم السلة',
    category: 'رياضة',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/basketball-stars/cover/basketball-stars.png?w=512',
    embedUrl: 'https://play.gamepix.com/basketball-stars/embed?sid=1',
    description:
      'مباريات كرة سلة حماسية 1 ضد 1 أو 2 ضد 2! نفّذ التسديدات الساحقة والرميات الثلاثية واستخدم المهارات الخاصة لحسم البطولة.',
  },
  {
    id: 'gp-football-masters',
    title: 'Football Masters — أبطال الكرة',
    category: 'رياضة',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/football-masters/cover/football-masters.png?w=512',
    embedUrl: 'https://play.gamepix.com/football-masters/embed?sid=1',
    description:
      'العب البطولة الأوروبية أو المباريات السريعة في واحدة من أشهر ألعاب كرة القدم الكرتونية! راوغ الخصوم وسجّل الأهداف للفوز.',
  },
  {
    id: 'gp-penalty-shooters',
    title: 'Penalty Shooters — ركلات الترجيح',
    category: 'رياضة',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/penalty-shooters/cover/penalty-shooters.png?w=512',
    embedUrl: 'https://play.gamepix.com/penalty-shooters/embed?sid=1',
    description:
      'اختر ناديك المفضل ونافس في بطولة ركلات الترجيح الحاسمة! سدّد الكرة بدقة في الزوايا ثم تحوّل لدور الحارس للتصدي لتسديدات الخصم.',
  },
  {
    id: 'gp-cut-the-rope-2',
    title: 'Cut the Rope 2 — اقطع الحبل 2',
    category: 'ألغاز',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/cut-the-rope-2/cover/cut-the-rope-2.png?w=512',
    embedUrl: 'https://play.gamepix.com/cut-the-rope-2/embed?sid=1',
    description:
      'لعبة الألغاز الفيزيائية العالمية المحبوبة! اقطع الحبال في التوقيت الصحيح، واستعن بالأدوات التفاعلية لجمع النجوم وإيصال الحلوى إلى Om Nom.',
  },
  {
    id: 'gd-hex-mine-3d',
    title: 'Hex Mine 3D — الألغاز السداسية 3D',
    category: 'ألغاز',
    source: 'GameDistribution',
    thumbnail: 'https://img.gamedistribution.com/ff6f755039aa4b3ea9b9c5c5b71b08fd-512x384.jpg',
    embedUrl: 'https://html5.gamedistribution.com/ff6f755039aa4b3ea9b9c5c5b71b08fd/',
    description:
      'لعبة ألغاز استراتيجية ثلاثية الأبعاد على عوالم كروية سداسية! حلل الأرقام بدقة وضع الأعلام على الألغام المخفية.',
  },
  {
    id: 'gp-prism-match-3d',
    title: 'Prism Match 3D — مطابقة المكعبات 3D',
    category: 'ألغاز',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/prism-match-3d/cover/prism-match-3d.png?w=512',
    embedUrl: 'https://play.gamepix.com/prism-match-3d/embed?sid=1',
    description:
      'قم بتدوير مكعبات المنشور ثلاثية الأبعاد والبحث عن الأشكال المتطابقة لتجاوز المراحل الذهنية الممتعة.',
  },
  {
    id: 'gp-tentrix',
    title: 'TenTrix — لغز المكعبات الشهير',
    category: 'ألغاز',
    source: 'GamePix',
    thumbnail: 'https://img.gamepix.com/games/tentrix/cover/tentrix.png?w=512',
    embedUrl: 'https://play.gamepix.com/tentrix/embed?sid=1',
    description:
      'من أكثر ألعاب الألغاز إدماناً وشعبية! اسحب القطع الهندسية ورتبها على شبكة 10×10 لإكمال الصفوف والأعمدة قبل نفاد المساحة.',
  },
];
