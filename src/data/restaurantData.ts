export type Language = 'en' | 'si';

export type MenuCategory = 'all' | 'seafood' | 'srilankan' | 'vegetarian' | 'beverages';

export type MenuSectionId =
  | 'kottu'
  | 'rice-curry'
  | 'chopsy'
  | 'fried-rice'
  | 'seafood'
  | 'soup'
  | 'snacks'
  | 'lassi'
  | 'milkshake'
  | 'juices'
  | 'macaroni'
  | 'fried-noodles'
  | 'desserts';

export interface MenuSectionMeta {
  id: MenuSectionId;
  title: Record<Language, string>;
  subtitle?: Record<Language, string>;
}

export interface DishItem {
  id: string;
  section?: MenuSectionId;
  categories: Exclude<MenuCategory, 'all'>[];
  categoryLabel: Record<Language, string>;
  name: Record<Language, string>;
  description: Record<Language, string>;
  priceLkr: number;
  image?: string;
  spiceLevel?: Record<Language, string>;
  originNote?: Record<Language, string>;
  pairing?: Record<Language, string>;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: Record<Language, string>;
  caption: Record<Language, string>;
  image: string;
}

export interface GuestReview {
  id: string;
  author: string;
  origin: Record<Language, string>;
  rating: number;
  date: string;
  dishOrdered: Record<Language, string>;
  quote: Record<Language, string>;
  photos?: string[];
}

export const IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCobScY8nVspgJ2cTJ_-oaWwJA0Tytl-CJD0NQnoPvCItnnQo8cYoOimJjQTPYbJWGFvcHCkETAjRomVwmNV42gS8vpltNIAg4pRoJEpIQjYw6OdcPA964s3nNGaP6uruahbRe_xPs3Xk0iSpmId4BG7WfBip_urLndhj_SMcqDra3dd_mkct1y7lLGLqNSFEFhAsio2pgkCbUZrOG6NXoKcfedTIyPtzQ10drB75MM',
  aboutInterior:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDTUATVV1OgYGxplwDDtpYNUBikz6lGCVoG8Cw6uA6zeqvef21kx0oUvF8VO72QU8YNJWJe7HElcUSMoz_diFqUKeqvEekwaIFpCxrGNMaueq5HfY7V-IYnUXzksMX8q7pcBC3-I-xYp1q62eizpKVRo9qpyBjRrc3-qDakpzJuo0_qaebcdZCYAWUcmdAxLY2cOGm_Dob3VlT5h0oqQluGrMPwE3qOFn_2UdLyKGDx',
  map: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnhm1nKVbP3vu9D-KWVilGxORyEX-lF6ofDudfuLurj6dIYDagFU_BTgA8zXMrTuF7JdIp9U1KJyPxPXRmKkFOKmpf2wcICywZ7ho3hDWCU1pWfvqLefl0aq0rJ4uxr3V3FMLkTcaOfIlDZxSvwK7R1sl1gw9-su-GO2VMfAoaqRv6USXObR7nmJHMcOJCDmmtxPuPW70RI3T2E5H1xMPTmT1BwTMGkV8WEgRlB06h',
};

export const MENU_ITEMS: DishItem[] = [
  {
    id: 'tiger-prawns',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: {
      en: 'Grilled Jumbo Tiger Prawns',
      si: 'ග්‍රිල් කළ ටයිගර් ඉස්සන්',
    },
    description: {
      en: 'Char-grilled Indian Ocean prawns brushed with garlic-lime butter and roasted southern spices.',
      si: 'සුදුළූණු, දෙහි බටර් සහ දකුණු පළාත් කුළුබඩු තවරා අඟුරු මත පිළිස්සූ ඉන්දියන් සාගරයේ නැවුම් ටයිගර් ඉස්සන්.',
    },
    priceLkr: 4850,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAxrpCdL6fpNy7fI57Shyp-1Z9Qserm5P2Uu1d3IksOD0InbVCqy6PLCHjy2nB_5kIOxM7w-Ccm8U05e7amb7D-iU9q4ZgB9PhVl25J658e0wHO8vdLoQN7mFgssFrjTTLk6QHjxgojTG3yCA-z5CDoIT0A8SEtX6CFpGcYB-ENdI2C6RG_WKKoI_goGeUeogPiAQT_opikFZq51ZASh-78TEFmoq_i_FdYv1Rnvn5C',
    spiceLevel: { en: 'Mild · Aromatic Pepper', si: 'මධ්‍යම සැර · ගම්මිරිස් සුවඳ' },
    originNote: {
      en: 'Landed daily at Mirissa & Matara fishery harbours.',
      si: 'මිරිස්ස සහ මාතර ධීවර වරායන්ගෙන් දිනපතා ගෙන එන ලදී.',
    },
    pairing: {
      en: 'King Coconut & Passionfruit Cooler',
      si: 'තැඹිලි සහ වැල් දොඩම් පානය',
    },
    featured: true,
  },
  {
    id: 'lagoon-crab',
    categories: ['seafood', 'srilankan'],
    categoryLabel: { en: 'Seafood • Sri Lankan', si: 'මුහුදු ආහාර • ශ්‍රී ලාංකික' },
    name: {
      en: 'Matara Lagoon Crab Curry',
      si: 'මාතර කලපු කකුළු ව්‍යංජනය',
    },
    description: {
      en: 'Fresh whole lagoon crab simmered in roasted curry spices, tamarind, and creamy coconut milk.',
      si: 'බැදපු තුනපහ, සියඹලා සහ නැවුම් පොල් කිරි සමඟ මැටි හට්ටියේ පිසූ සම්පූර්ණ කලපු කකුළුවන්.',
    },
    priceLkr: 5400,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsZ9K1NwmQwcmEh0tFYc6dqsfFNldCHlGz7cC5wFMn8ywB9Yr5FHeukp3NQ-bRdQhfUTLeAUUE7R21a2ZDMdjypcmk9-7dD6j22ELUWSQqAKAHUQS7CZu8eGW8Sl5RcKNnb8AQ5R6qba33i8KQ2BelMyWTrYcGvcJoJbSjXUkJMwVlH0LX0mBpA9-2H6NTkdDFX6q-f-VmjfA1lqGbfUSlQCEi_gxixQLEmwjbJnwC',
    spiceLevel: { en: 'Medium-Hot · Traditional Roast', si: 'සැර · සාම්ප්‍රදායික බැදපු තුනපහ' },
    originNote: {
      en: 'Served in a seasoned clay pot with steamed red kekulu or basmati rice & roast paan.',
      si: 'රතු කැකුළු හෝ බාස්මතී බත් සහ රෝස් පාන් සමඟ මැටි හට්ටියෙන් පිළිගන්වනු ලැබේ.',
    },
    pairing: {
      en: 'Chilled Lime & Ginger Soda',
      si: 'දෙහි සහ ඉඟුරු සිසිල් පානය',
    },
    featured: true,
  },
  {
    id: 'red-snapper',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: {
      en: 'Pan-Seared Red Snapper',
      si: 'පෑන්-සියර් කළ රෙඩ් ස්නැපර්',
    },
    description: {
      en: 'Line-caught southern snapper fillet with lemongrass-coconut velouté and herb-roasted potatoes.',
      si: 'සේර සහ පොල් කිරි සෝස් සමඟ රන්වන් පැහැයට බැදගත් දකුණු මුහුදේ නැවුම් රෙඩ් ස්නැපර් මාළු.',
    },
    priceLkr: 4200,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5L2jNb1J_zfe8vFYAKx3-VwkkinMiro67tUz96QBW1eOg8faAtQGdfnRRIugSRNKtK0nYKWgvBHbU2ntkPkIqLk0iumGxOI6miaZ514m8oAtfcmTXC5kw3Cml_yg2bLkTtP35jU5pTtFFr6Hl_VU4zwVaKhkTwS-qHRcC4CTVX7BkdYYnCbQ8wtiPsnyp9ArKI0ppbk4PaDyjuj-h8SkW4UTZ5gTUt0EkRmAxSLBE',
    spiceLevel: { en: 'Gentle · Citrus & Saffron', si: 'මෘදු රසය · සේර සහ කුංකුම' },
    originNote: {
      en: 'Hook-and-line caught off Dondra Head.',
      si: 'දෙවුන්දර තුඩුව ආසන්න මුහුදෙන් බිලී පිත්තෙන් අල්ලා ගන්නා ලදී.',
    },
    pairing: {
      en: 'Ceylon Iced Tea with Mint',
      si: 'මින්ට් මිශ්‍ර සිලෝන් අයිස් තේ',
    },
    featured: true,
  },
  {
    id: 'coastal-rice-curry',
    categories: ['srilankan'],
    categoryLabel: { en: 'Sri Lankan', si: 'ශ්‍රී ලාංකික' },
    name: {
      en: 'Southern Coastal Rice & Curry',
      si: 'දකුණු වෙරළබඩ බත් සහ ව්‍යංජන',
    },
    description: {
      en: 'Steamed fragrant rice served with five traditional accompaniments, pol sambol, and your choice of curry.',
      si: 'සාම්ප්‍රදායික ව්‍යංජන පහක්, පොල් සම්බෝල, පපඩම් සහ ඔබ කැමති මාළු හෝ මස් ව්‍යංජනයක් සමඟ.',
    },
    priceLkr: 2650,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeBHqEsGE7G-tgs5CbNloN983EFua8MI_GHxrgHJxcYmmecqWwWwRm4eWyTVN5HwPLfqX9kbL61osIzdCYxigVnUm4LDaBb0rbPUv1tHD0OgEHPqNVG2f47BfSsj-KnCDvx-Vf6PuS7B7-lFBCx0-Oc0NPDSHy9eTVIgyhYvhB5XnNptACZZe3vt96RbTXx1lq-HIF6Ay4Yy39DkHOG5zHfLn6RWsjmP8flDFOkFS-',
    spiceLevel: { en: 'Customizable · Classic Southern', si: 'ඔබේ රස අනුව · සාම්ප්‍රදායික' },
    originNote: {
      en: 'Presented on woven cane with fresh banana leaf.',
      si: 'නැවුම් කෙසෙල් කොළයක තබා වේවැල් වට්ටියක පිළිගන්වනු ලැබේ.',
    },
    pairing: {
      en: 'Woodapple & Jaggery Cream Cooler',
      si: 'දිවුල් සහ හකුරු පානය',
    },
    featured: true,
  },
  {
    id: 'jackfruit-cashew',
    categories: ['vegetarian', 'srilankan'],
    categoryLabel: { en: 'Vegetarian', si: 'නිර්මාංශ' },
    name: {
      en: 'Spiced Young Jackfruit & Cashew',
      si: 'පොළොස් සහ කජු ව්‍යංජනය',
    },
    description: {
      en: 'Tender polos slow-cooked in coconut milk, Ceylon cinnamon, and roasted local cashews.',
      si: 'කුරුඳු, පොල් කිරි සහ බැදපු දේශීය කජු සමඟ මද ගින්නේ පිසූ රසවත් පොළොස් ඇඹුල.',
    },
    priceLkr: 2100,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBThngHoZ0ef0-LAqBHpZdc1Ji6vxN4wBpYgqu3dgEqwARbtElbnYGtKLO0HJkD7LMiZzZGhD4JY7D-X4pYkkwRQpmS0WlUtcZGFuK89U68KY75TssACaG2Zva0-9lxxjcvjyujJwA16PL_qKxKTdZvPJXC2lI6clnsCoRXEAmsYx8jBax0AEHTHd63fmrmpDdaAbmpKqXz6zScE4i0vnGqB_Ov2PDV5NCO2fZBdgDP',
    spiceLevel: { en: 'Medium · Warm Cinnamon & Clove', si: 'මධ්‍යම · කුරුඳු සහ කරාබුනැටි' },
    originNote: {
      en: '100% plant-based, served with flaky artisanal godamba roti.',
      si: 'සම්පූර්ණයෙන්ම නිර්මාංශ වන අතර උණුසුම් ගෝදම්බා රොටී සමඟ පිළිගන්වයි.',
    },
    pairing: {
      en: 'Fresh Watermelon & Basil Crush',
      si: 'කොමඩු සහ මින්ට් පානය',
    },
    featured: true,
  },
  {
    id: 'king-coconut-cooler',
    categories: ['beverages'],
    categoryLabel: { en: 'Beverages', si: 'පාන වර්ග' },
    name: {
      en: 'King Coconut & Passionfruit Cooler',
      si: 'තැඹිලි සහ වැල් දොඩම් පානය',
    },
    description: {
      en: 'Chilled Matara king coconut water infused with fresh passionfruit pulp and garden mint.',
      si: 'නැවුම් වැල් දොඩම් යුෂ සහ මින්ට් කොළ මුසු කළ සිසිල් මාතර තැඹිලි පානය.',
    },
    priceLkr: 950,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB-2wXaVVrN_Ag1yqifR2-Ty9nWhvNyvLIcRIMf-mzE1ZhsmrhAH36iLehTgggQr-dYIdvRH3sJSIZemBwaVicalklPk-y2A-35V56lH5MhzO55kOSxCU2VSYxsyqpMOINTGup-iE2f_AxBQ8c8mY6bX7rUOOxO0SgphaHNiwIxNnhVG8Fgy90gNISx_ptgRTuzUNQ6_RsluBiORih5rhFyOIJyHpw1UzgFs-pPjGBP',
    spiceLevel: { en: 'Chilled · Zero Refined Sugar', si: 'සිසිල් · ස්වභාවික රසය' },
    originNote: {
      en: 'Harvested from local Matara home gardens every morning.',
      si: 'මාතර ගෙවතු වලින් දිනපතා නෙළාගත් නැවුම් තැඹිලි.',
    },
    pairing: {
      en: 'Ideal with Grilled Tiger Prawns',
      si: 'ග්‍රිල් කළ ඉස්සන් සමඟ ඉතා රසවත්ය',
    },
    featured: true,
  },
  // --- Kottu ---
  {
    id: 'kottu-vegetables',
    section: 'kottu',
    categories: ['vegetarian', 'srilankan'],
    categoryLabel: { en: 'Kottu', si: 'කොත්තු' },
    name: { en: 'Vegetables Kottu', si: 'එළවළු කොත්තු' },
    description: {
      en: 'Sri Lankan flat bread stir-fry with fresh seasonal vegetables and aromatic spices.',
      si: 'නැවුම් එළවළු සහ කුළුබඩු සමඟ පිසූ ශ්‍රී ලාංකික කොත්තු රොටි.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'kottu-veg-egg',
    section: 'kottu',
    categories: ['srilankan'],
    categoryLabel: { en: 'Kottu', si: 'කොත්තු' },
    name: { en: 'Vegetables & Egg Kottu', si: 'එළවළු සහ බිත්තර කොත්තු' },
    description: {
      en: 'Sri Lankan flat bread stir-fry with garden vegetables and scrambled farm eggs.',
      si: 'එළවළු සහ බිත්තර මුසු කළ රසවත් කොත්තු.',
    },
    priceLkr: 1300,
    featured: false,
  },
  {
    id: 'kottu-roasted-chicken',
    section: 'kottu',
    categories: ['srilankan'],
    categoryLabel: { en: 'Kottu', si: 'කොත්තු' },
    name: { en: 'Roasted Chicken Kottu', si: 'රෝස්ට් කුකුළු මස් කොත්තු' },
    description: {
      en: 'Sri Lankan flat bread stir-fry with spiced roasted chicken and curry gravy.',
      si: 'රෝස්ට් කුකුළු මස් සහ හොදි සමඟ පිසූ කොත්තු.',
    },
    priceLkr: 1800,
    featured: false,
  },
  {
    id: 'kottu-cheese',
    section: 'kottu',
    categories: ['vegetarian', 'srilankan'],
    categoryLabel: { en: 'Kottu', si: 'කොත්තු' },
    name: { en: 'Cheese Kottu', si: 'චීස් කොත්තු' },
    description: {
      en: 'Sri Lankan flat bread stir-fry with rich melted cheese and crisp vegetables.',
      si: 'උණුසුම් චීස් සහ එළවළු මුසු කළ ක්‍රීම් කොත්තු.',
    },
    priceLkr: 2000,
    featured: false,
  },
  {
    id: 'kottu-seafood',
    section: 'kottu',
    categories: ['seafood', 'srilankan'],
    categoryLabel: { en: 'Kottu · Seafood', si: 'කොත්තු · මුහුදු ආහාර' },
    name: { en: 'Seafood Kottu', si: 'මුහුදු ආහාර කොත්තු' },
    description: {
      en: 'Sri Lankan flat bread stir-fry with prawns, cuttlefish, and fresh southern fish.',
      si: 'ඉස්සන්, දැල්ලන් සහ මාළු සමඟ පිසූ මුහුදු ආහාර කොත්තු.',
    },
    priceLkr: 2800,
    featured: false,
  },
  {
    id: 'kottu-chicken-cheese',
    section: 'kottu',
    categories: ['srilankan'],
    categoryLabel: { en: 'Kottu', si: 'කොත්තු' },
    name: { en: 'Chicken Cheese Kottu', si: 'චිකන් චීස් කොත්තු' },
    description: {
      en: 'Sri Lankan flat bread stir-fry with tender roasted chicken and creamy melted cheese.',
      si: 'රෝස්ට් කුකුළු මස් සහ චීස් එක්කළ විශේෂ කොත්තු.',
    },
    priceLkr: 2500,
    featured: false,
  },

  // --- Rice & Curry ---
  {
    id: 'rc-vegetable',
    section: 'rice-curry',
    categories: ['vegetarian', 'srilankan'],
    categoryLabel: { en: 'Rice & Curry', si: 'බත් සහ ව්‍යංජන' },
    name: { en: 'Vegetable Curry', si: 'එළවළු බත් සහ ව්‍යංජන' },
    description: {
      en: 'Steamed rice served with assorted seasonal Sri Lankan vegetable curries and sambol.',
      si: 'දේශීය එළවළු ව්‍යංජන කිහිපයක් සහ සම්බෝල සමඟ පිළිගන්වන බත්.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'rc-egg',
    section: 'rice-curry',
    categories: ['srilankan'],
    categoryLabel: { en: 'Rice & Curry', si: 'බත් සහ ව්‍යංජන' },
    name: { en: 'Egg Curry', si: 'බිත්තර ව්‍යංජනය සහ බත්' },
    description: {
      en: 'Traditional spiced egg curry served with steamed rice and vegetable accompaniments.',
      si: 'සාම්ප්‍රදායික බිත්තර ව්‍යංජනය, එළවළු සහ බත්.',
    },
    priceLkr: 1200,
    featured: false,
  },
  {
    id: 'rc-chicken',
    section: 'rice-curry',
    categories: ['srilankan'],
    categoryLabel: { en: 'Rice & Curry', si: 'බත් සහ ව්‍යංජන' },
    name: { en: 'Chicken Curry', si: 'කුකුළු මස් ව්‍යංජනය සහ බත්' },
    description: {
      en: 'Slow-simmered Sri Lankan chicken curry paired with rice and classic coastal sides.',
      si: 'ශ්‍රී ලාංකික කුළුබඩු යොදා පිසූ කුකුළු මස් ව්‍යංජනය සහ බත්.',
    },
    priceLkr: 1400,
    featured: false,
  },
  {
    id: 'rc-fish',
    section: 'rice-curry',
    categories: ['seafood', 'srilankan'],
    categoryLabel: { en: 'Rice & Curry', si: 'බත් සහ ව්‍යංජන' },
    name: { en: 'Fish Curry', si: 'මාළු ව්‍යංජනය සහ බත්' },
    description: {
      en: 'Fresh southern catch simmered in coastal spices, served with rice and daily curries.',
      si: 'දකුණු මුහුදේ නැවුම් මාළු ව්‍යංජනය සහ බත්.',
    },
    priceLkr: 1400,
    featured: false,
  },
  {
    id: 'rc-prawn',
    section: 'rice-curry',
    categories: ['seafood', 'srilankan'],
    categoryLabel: { en: 'Rice & Curry', si: 'බත් සහ ව්‍යංජන' },
    name: { en: 'Prawn Curry', si: 'ඉස්සන් ව්‍යංජනය සහ බත්' },
    description: {
      en: 'Rich coconut prawn curry served with fragrant rice and traditional accompaniments.',
      si: 'පොල් කිරි මුසු කළ රසවත් ඉස්සන් ව්‍යංජනය සහ බත්.',
    },
    priceLkr: 1600,
    featured: false,
  },

  // --- Chopsy ---
  {
    id: 'chopsy-veg-rice',
    section: 'chopsy',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Chopsy', si: 'චොප්සි' },
    name: { en: 'Vegetable Chopsy Rice', si: 'එළවළු චොප්සි රයිස්' },
    description: {
      en: 'Steamed rice topped with wok-tossed crisp vegetables in savoury chopsy sauce.',
      si: 'රසවත් චොප්සි සෝස් සමඟ පිසූ එළවළු සහ බත්.',
    },
    priceLkr: 1600,
    featured: false,
  },
  {
    id: 'chopsy-chicken-rice-egg',
    section: 'chopsy',
    categories: ['srilankan'],
    categoryLabel: { en: 'Chopsy', si: 'චොප්සි' },
    name: { en: 'Chicken Chopsy Rice & Egg', si: 'චිකන් චොප්සි රයිස් සහ බිත්තර' },
    description: {
      en: 'Stir-fried chicken and vegetables in rich chopsy gravy served over rice with fried egg.',
      si: 'කුකුළු මස්, එළවළු චොප්සි සහ බිත්තර සමඟ රයිස්.',
    },
    priceLkr: 2500,
    featured: false,
  },
  {
    id: 'chopsy-seafood-rice',
    section: 'chopsy',
    categories: ['seafood'],
    categoryLabel: { en: 'Chopsy · Seafood', si: 'චොප්සි · මුහුදු ආහාර' },
    name: { en: 'Seafood Chopsy Rice', si: 'මුහුදු ආහාර චොප්සි රයිස්' },
    description: {
      en: 'Fresh seafood medley and crunchy vegetables glazed in chopsy sauce over fragrant rice.',
      si: 'නැවුම් මුහුදු ආහාර සහ එළවළු චොප්සි සමඟ රයිස්.',
    },
    priceLkr: 2750,
    featured: false,
  },
  {
    id: 'chopsy-veg-noodles',
    section: 'chopsy',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Chopsy', si: 'චොප්සි' },
    name: { en: 'Vegetable Chopsy Noodles', si: 'එළවළු චොප්සි නූඩ්ල්ස්' },
    description: {
      en: 'Golden noodles crowned with fresh vegetable chopsy in aromatic garlic-soy glaze.',
      si: 'එළවළු චොප්සි සමඟ පිළිගන්වන රසවත් නූඩ්ල්ස්.',
    },
    priceLkr: 1600,
    featured: false,
  },
  {
    id: 'chopsy-chicken-noodles-egg',
    section: 'chopsy',
    categories: ['srilankan'],
    categoryLabel: { en: 'Chopsy', si: 'චොප්සි' },
    name: { en: 'Chicken Chopsy Noodles And Egg', si: 'චිකන් චොප්සි නූඩ්ල්ස් සහ බිත්තර' },
    description: {
      en: 'Tender chicken and vegetable chopsy served over wok-tossed noodles with egg.',
      si: 'කුකුළු මස් චොප්සි, බිත්තර සහ නූඩ්ල්ස්.',
    },
    priceLkr: 2500,
    featured: false,
  },
  {
    id: 'chopsy-seafood-noodles-egg',
    section: 'chopsy',
    categories: ['seafood'],
    categoryLabel: { en: 'Chopsy · Seafood', si: 'චොප්සි · මුහුදු ආහාර' },
    name: { en: 'Seafood Chopsy Noodles And Egg', si: 'මුහුදු ආහාර චොප්සි නූඩ්ල්ස් සහ බිත්තර' },
    description: {
      en: 'Prawns, cuttlefish, and fish in chopsy sauce paired with noodles and egg.',
      si: 'මුහුදු ආහාර චොප්සි, බිත්තර සහ නූඩ්ල්ස්.',
    },
    priceLkr: 2750,
    featured: false,
  },

  // --- Fried Rice ---
  {
    id: 'fr-vegetable',
    section: 'fried-rice',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Fried Rice', si: 'ෆ්‍රයිඩ් රයිස්' },
    name: { en: 'Vegetable Rice', si: 'එළවළු ෆ්‍රයිඩ් රයිස්' },
    description: {
      en: 'Wok-fried basmati rice tossed with carrots, leeks, cabbage, and mild coastal seasoning.',
      si: 'නැවුම් එළවළු මුසු කර බැදගත් බාස්මතී ෆ්‍රයිඩ් රයිස්.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'fr-egg',
    section: 'fried-rice',
    categories: ['srilankan'],
    categoryLabel: { en: 'Fried Rice', si: 'ෆ්‍රයිඩ් රයිස්' },
    name: { en: 'Egg Rice', si: 'බිත්තර ෆ්‍රයිඩ් රයිස්' },
    description: {
      en: 'Fragrant fried rice stir-fried with fluffy scrambled eggs and spring onions.',
      si: 'බිත්තර සහ ළූණු කොළ එක්කළ රසවත් ෆ්‍රයිඩ් රයිස්.',
    },
    priceLkr: 1300,
    featured: false,
  },
  {
    id: 'fr-chicken',
    section: 'fried-rice',
    categories: ['srilankan'],
    categoryLabel: { en: 'Fried Rice', si: 'ෆ්‍රයිඩ් රයිස්' },
    name: { en: 'Chicken Rice', si: 'චිකන් ෆ්‍රයිඩ් රයිස්' },
    description: {
      en: 'Classic Sri Lankan fried rice with tender seasoned chicken and crisp vegetables.',
      si: 'කුකුළු මස් සහ එළවළු එක්කළ චිකන් ෆ්‍රයිඩ් රයිස්.',
    },
    priceLkr: 1800,
    featured: false,
  },
  {
    id: 'fr-seafood',
    section: 'fried-rice',
    categories: ['seafood'],
    categoryLabel: { en: 'Fried Rice · Seafood', si: 'ෆ්‍රයිඩ් රයිස් · මුහුදු ආහාර' },
    name: { en: 'Seafood Rice', si: 'මුහුදු ආහාර ෆ්‍රයිඩ් රයිස්' },
    description: {
      en: 'Wok-tossed rice brimming with prawns, cuttlefish, and diced ocean fish.',
      si: 'ඉස්සන්, දැල්ලන් සහ මාළු මුසු කළ ෆ්‍රයිඩ් රයිස්.',
    },
    priceLkr: 2800,
    featured: false,
  },
  {
    id: 'fr-mixed',
    section: 'fried-rice',
    categories: ['seafood', 'srilankan'],
    categoryLabel: { en: 'Fried Rice', si: 'ෆ්‍රයිඩ් රයිස්' },
    name: { en: 'Chicken, Seafood, Egg Rice', si: 'චිකන්, මුහුදු ආහාර සහ බිත්තර ෆ්‍රයිඩ් රයිස්' },
    description: {
      en: 'Signature mixed fried rice loaded with roasted chicken, fresh seafood, and egg.',
      si: 'කුකුළු මස්, මුහුදු ආහාර සහ බිත්තර එක්කළ මිශ්‍ර ෆ්‍රයිඩ් රයිස්.',
    },
    priceLkr: 3000,
    featured: false,
  },

  // --- Seafood ---
  {
    id: 'sf-grilled-seafood',
    section: 'seafood',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: { en: 'Grilled Seafood', si: 'ග්‍රිල් කළ මුහුදු ආහාර' },
    description: {
      en: 'With garlic rice & boiled vegetables.',
      si: 'සුදුළූණු බත් සහ තැම්බූ එළවළු සමඟ.',
    },
    priceLkr: 3000,
    featured: false,
  },
  {
    id: 'sf-lemon-garlic-prawns',
    section: 'seafood',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: { en: 'Lemon Garlic Prawns', si: 'ලෙමන් ගාලික් ඉස්සන්' },
    description: {
      en: 'With yellow rice & fried baby potatoes.',
      si: 'කහ බත් සහ බැදපු කුඩා අල සමඟ.',
    },
    priceLkr: 2800,
    featured: false,
  },
  {
    id: 'sf-fish-fingers',
    section: 'seafood',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: { en: 'Home Made Fish Fingers', si: 'ගෙදර සෑදූ ෆිෂ් ෆින්ගර්ස්' },
    description: {
      en: 'With french fries & salad.',
      si: 'ෆ්‍රෙන්ච් ෆ්‍රයිස් සහ සලාද සමඟ.',
    },
    priceLkr: 2500,
    featured: false,
  },
  {
    id: 'sf-platter',
    section: 'seafood',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: { en: 'Seafood Platter', si: 'මුහුදු ආහාර ප්ලැටරය' },
    description: {
      en: 'With fresh fish, cuttle fish, prawns, crab, french fries, salad, bbq sauce & mayo.',
      si: 'නැවුම් මාළු, දැල්ලන්, ඉස්සන්, කකුළුවන්, ෆ්‍රෙන්ච් ෆ්‍රයිස්, සලාද, BBQ සෝස් සහ මයෝ සමඟ.',
    },
    priceLkr: 7000,
    featured: false,
  },
  {
    id: 'sf-grilled-prawns',
    section: 'seafood',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: { en: 'Grilled Prawns', si: 'ග්‍රිල් කළ ඉස්සන්' },
    description: {
      en: 'Flame-grilled Indian Ocean prawns brushed with coastal herb butter and lime.',
      si: 'දෙහි සහ බටර් තවරා ග්‍රිල් කළ නැවුම් ඉස්සන්.',
    },
    priceLkr: 3000,
    featured: false,
  },
  {
    id: 'sf-grilled-fish',
    section: 'seafood',
    categories: ['seafood'],
    categoryLabel: { en: 'Seafood', si: 'මුහුදු ආහාර' },
    name: { en: 'Grilled Fish', si: 'ග්‍රිල් කළ මාළු' },
    description: {
      en: 'Catch-of-the-day reef fish fillet grilled over charcoal with crushed pepper and lime.',
      si: 'ගම්මිරිස් සහ දෙහි යොදා අඟුරු මත ග්‍රිල් කළ නැවුම් මාළු.',
    },
    priceLkr: 3000,
    featured: false,
  },

  // --- Homemade Soup ---
  {
    id: 'soup-vegetables',
    section: 'soup',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Homemade Soup', si: 'ගෙදර සෑදූ සුප්' },
    name: { en: 'Homemade Soup With Vegetables', si: 'එළවළු සුප්' },
    description: {
      en: 'Warm, comforting broth simmered with fresh garden vegetables and herbs.',
      si: 'නැවුම් එළවළු වලින් පිසූ උණුසුම් ගෙදර සුප්.',
    },
    priceLkr: 600,
    featured: false,
  },
  {
    id: 'soup-chicken',
    section: 'soup',
    categories: ['srilankan'],
    categoryLabel: { en: 'Homemade Soup', si: 'ගෙදර සෑදූ සුප්' },
    name: { en: 'Homemade Soup With Chicken', si: 'කුකුළු මස් සුප්' },
    description: {
      en: 'Slow-simmered chicken and vegetable broth finished with cracked black pepper.',
      si: 'කුකුළු මස් සහ ගම්මිරිස් එක්කළ රසවත් උණුසුම් සුප්.',
    },
    priceLkr: 800,
    featured: false,
  },

  // --- Snacks ---
  {
    id: 'snack-fries',
    section: 'snacks',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Snacks', si: 'කෙටි ආහාර' },
    name: { en: 'French Fries', si: 'ෆ්‍රෙන්ච් ෆ්‍රයිස්' },
    description: {
      en: 'Golden crisp hand-cut potato fries lightly dusted with sea salt.',
      si: 'මුහුදු ලුණු ඉසූ රන්වන් ෆ්‍රෙන්ච් ෆ්‍රයිස්.',
    },
    priceLkr: 1200,
    featured: false,
  },
  {
    id: 'snack-mango-prawn-salad',
    section: 'snacks',
    categories: ['seafood'],
    categoryLabel: { en: 'Snacks · Seafood', si: 'කෙටි ආහාර · මුහුදු ආහාර' },
    name: { en: 'Mango Prawn Salad', si: 'අඹ සහ ඉස්සන් සලාදය' },
    description: {
      en: 'Sweet ripe southern mango tossed with poached prawns, crisp greens, and lime dressing.',
      si: 'මිහිරි අඹ සහ තැම්බූ ඉස්සන් සමඟ දෙහි රසැති සලාදය.',
    },
    priceLkr: 1700,
    featured: false,
  },
  {
    id: 'snack-butter-prawns',
    section: 'snacks',
    categories: ['seafood'],
    categoryLabel: { en: 'Snacks · Seafood', si: 'කෙටි ආහාර · මුහුදු ආහාර' },
    name: { en: 'Butter Fried Prawns', si: 'බටර් ෆ්‍රයිඩ් ඉස්සන්' },
    description: {
      en: 'Crispy golden prawns wok-tossed in spiced garlic butter and spring onion.',
      si: 'සුදුළූණු බටර් සමඟ බැදගත් රසවත් ඉස්සන්.',
    },
    priceLkr: 2000,
    featured: false,
  },

  // --- Lassi ---
  {
    id: 'lassi-banana',
    section: 'lassi',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Lassi', si: 'ලස්සි' },
    name: { en: 'Banana Lassi', si: 'කෙසෙල් ලස්සි' },
    description: {
      en: 'Chilled creamy yogurt blended with ripe Sri Lankan banana.',
      si: 'නැවුම් යෝගට් සහ ඉදුණු කෙසෙල් මිශ්‍ර සිසිල් ලස්සි පානය.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'lassi-mango',
    section: 'lassi',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Lassi', si: 'ලස්සි' },
    name: { en: 'Mango Lassi', si: 'අඹ ලස්සි' },
    description: {
      en: 'Velvety chilled yogurt smoothie blended with sweet tropical mango.',
      si: 'නැවුම් යෝගට් සහ මිහිරි අඹ මිශ්‍ර සිසිල් ලස්සි පානය.',
    },
    priceLkr: 1300,
    featured: false,
  },
  {
    id: 'lassi-passionfruit',
    section: 'lassi',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Lassi', si: 'ලස්සි' },
    name: { en: 'Passion Fruit Lassi', si: 'වැල් දොඩම් ලස්සි' },
    description: {
      en: 'Tangy southern passion fruit swirled into smooth chilled yogurt.',
      si: 'නැවුම් වැල් දොඩම් සහ යෝගට් මිශ්‍ර ලස්සි පානය.',
    },
    priceLkr: 1300,
    featured: false,
  },
  {
    id: 'lassi-mix-fruit',
    section: 'lassi',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Lassi', si: 'ලස්සි' },
    name: { en: 'Mix Fruit Lassi', si: 'මිශ්‍ර පළතුරු ලස්සි' },
    description: {
      en: 'Island fruit medley blended with chilled creamy yogurt.',
      si: 'විවිධ පළතුරු සහ යෝගට් එක්කළ රසවත් ලස්සි පානය.',
    },
    priceLkr: 1600,
    featured: false,
  },

  // --- Milkshake ---
  {
    id: 'ms-vanilla',
    section: 'milkshake',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Milkshake', si: 'මිල්ක්ෂේක්' },
    name: { en: 'Vanilla Milkshake', si: 'වැනිලා මිල්ක්ෂේක්' },
    description: {
      en: 'Classic chilled vanilla ice cream spun with fresh milk.',
      si: 'වැනිලා අයිස් ක්‍රීම් සහ නැවුම් කිරි මිශ්‍ර මිල්ක්ෂේක්.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'ms-chocolate',
    section: 'milkshake',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Milkshake', si: 'මිල්ක්ෂේක්' },
    name: { en: 'Chocolate Milkshake', si: 'චොකලට් මිල්ක්ෂේක්' },
    description: {
      en: 'Rich dark chocolate ice cream blended smooth and chilled.',
      si: 'රසවත් චොකලට් අයිස් ක්‍රීම් මිල්ක්ෂේක්.',
    },
    priceLkr: 1200,
    featured: false,
  },
  {
    id: 'ms-mango',
    section: 'milkshake',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Milkshake', si: 'මිල්ක්ෂේක්' },
    name: { en: 'Mango Milkshake', si: 'අඹ මිල්ක්ෂේක්' },
    description: {
      en: 'Fresh ripe mango blended with chilled milk and creamy ice cream.',
      si: 'නැවුම් අඹ සහ අයිස් ක්‍රීම් මිශ්‍ර මිල්ක්ෂේක්.',
    },
    priceLkr: 1500,
    featured: false,
  },

  // --- Juices ---
  {
    id: 'juice-watermelon',
    section: 'juices',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Juices', si: 'පළතුරු බීම' },
    name: { en: 'Watermelon Juice', si: 'කොමඩු යුෂ' },
    description: {
      en: 'Freshly pressed chilled southern watermelon juice.',
      si: 'නැවුම් කොමඩු වලින් සැකසූ සිසිල් පානය.',
    },
    priceLkr: 700,
    featured: false,
  },
  {
    id: 'juice-lime',
    section: 'juices',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Juices', si: 'පළතුරු බීම' },
    name: { en: 'Lime Juice', si: 'දෙහි යුෂ' },
    description: {
      en: 'Crisp freshly squeezed Sri Lankan lime over ice.',
      si: 'නැවුම් දෙහි වලින් සැකසූ සිසිල් පානය.',
    },
    priceLkr: 800,
    featured: false,
  },
  {
    id: 'juice-pineapple',
    section: 'juices',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Juices', si: 'පළතුරු බීම' },
    name: { en: 'Pineapple Juice', si: 'අන්නාසි යුෂ' },
    description: {
      en: 'Sweet freshly juiced local pineapple served chilled.',
      si: 'මිහිරි දේශීය අන්නාසි යුෂ.',
    },
    priceLkr: 800,
    featured: false,
  },
  {
    id: 'juice-lime-soda',
    section: 'juices',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Juices', si: 'පළතුරු බීම' },
    name: { en: 'Lime Soda', si: 'ලයිම් සෝඩා' },
    description: {
      en: 'Sparkling soda water with freshly squeezed lime and a hint of salt or sugar.',
      si: 'නැවුම් දෙහි සහ සෝඩා මුසු කළ ප්‍රබෝධමත් පානය.',
    },
    priceLkr: 800,
    featured: false,
  },
  {
    id: 'juice-passionfruit',
    section: 'juices',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Juices', si: 'පළතුරු බීම' },
    name: { en: 'Passionfruit Juice', si: 'වැල් දොඩම් යුෂ' },
    description: {
      en: 'Aromatic fresh passionfruit pulp served chilled over ice.',
      si: 'නැවුම් වැල් දොඩම් යුෂ.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'juice-mango',
    section: 'juices',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Juices', si: 'පළතුරු බීම' },
    name: { en: 'Mango Juice', si: 'අඹ යුෂ' },
    description: {
      en: 'Smooth freshly blended tropical mango juice.',
      si: 'නැවුම් අඹ යුෂ.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'juice-mixed',
    section: 'juices',
    categories: ['beverages', 'vegetarian'],
    categoryLabel: { en: 'Juices', si: 'පළතුරු බීම' },
    name: { en: 'Mixed Juice', si: 'මිශ්‍ර පළතුරු යුෂ' },
    description: {
      en: 'Refreshing blend of seasonal Sri Lankan tropical fruits.',
      si: 'විවිධ නැවුම් පළතුරු මිශ්‍ර කළ යුෂ.',
    },
    priceLkr: 1300,
    featured: false,
  },

  // --- Macaroni ---
  {
    id: 'mac-vegetable',
    section: 'macaroni',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Macaroni', si: 'මැකරෝනි' },
    name: { en: 'Vegetable Macaroni', si: 'එළවළු මැකරෝනි' },
    description: {
      en: 'Stir-fried macaroni pasta with fresh vegetables and subtle herbs.',
      si: 'එළවළු සමඟ පිසූ රසවත් මැකරෝනි.',
    },
    priceLkr: 1500,
    featured: false,
  },
  {
    id: 'mac-egg',
    section: 'macaroni',
    categories: ['srilankan'],
    categoryLabel: { en: 'Macaroni', si: 'මැකරෝනි' },
    name: { en: 'Egg Macaroni', si: 'බිත්තර මැකරෝනි' },
    description: {
      en: 'Savory macaroni tossed with scrambled egg and crisp vegetables.',
      si: 'බිත්තර සහ එළවළු මුසු කළ මැකරෝනි.',
    },
    priceLkr: 1700,
    featured: false,
  },
  {
    id: 'mac-chicken',
    section: 'macaroni',
    categories: ['srilankan'],
    categoryLabel: { en: 'Macaroni', si: 'මැකරෝනි' },
    name: { en: 'Chicken Macaroni', si: 'චිකන් මැකරෝනි' },
    description: {
      en: 'Tender chicken strips sautéed with macaroni and aromatic garlic sauce.',
      si: 'කුකුළු මස් සහ එළවළු සමඟ පිසූ මැකරෝනි.',
    },
    priceLkr: 2200,
    featured: false,
  },
  {
    id: 'mac-seafood',
    section: 'macaroni',
    categories: ['seafood'],
    categoryLabel: { en: 'Macaroni · Seafood', si: 'මැකරෝනි · මුහුදු ආහාර' },
    name: { en: 'Seafood Macaroni', si: 'මුහුදු ආහාර මැකරෝනි' },
    description: {
      en: 'Prawns, cuttlefish, and fish sautéed with macaroni in coastal seasoning.',
      si: 'නැවුම් මුහුදු ආහාර සමඟ පිසූ මැකරෝනි.',
    },
    priceLkr: 2800,
    featured: false,
  },
  {
    id: 'mac-chicken-cheese',
    section: 'macaroni',
    categories: ['srilankan'],
    categoryLabel: { en: 'Macaroni', si: 'මැකරෝනි' },
    name: { en: 'Chicken Cheese Macaroni', si: 'චිකන් චීස් මැකරෝනි' },
    description: {
      en: 'Creamy melted cheese and roasted chicken tossed with golden macaroni.',
      si: 'කුකුළු මස් සහ චීස් මුසු කළ ක්‍රීම් මැකරෝනි.',
    },
    priceLkr: 3000,
    featured: false,
  },

  // --- Fried Noodles ---
  {
    id: 'fn-vegetables',
    section: 'fried-noodles',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Fried Noodles', si: 'ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    name: { en: 'Fried Noodles With Vegetables', si: 'එළවළු ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    description: {
      en: 'Wok-tossed noodles with julienned carrots, cabbage, and leeks.',
      si: 'නැවුම් එළවළු සමඟ බැදගත් නූඩ්ල්ස්.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'fn-veg-egg',
    section: 'fried-noodles',
    categories: ['srilankan'],
    categoryLabel: { en: 'Fried Noodles', si: 'ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    name: { en: 'Fried Noodles With Vegetables & Egg', si: 'එළවළු සහ බිත්තර ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    description: {
      en: 'Golden fried noodles with garden vegetables and fluffy egg.',
      si: 'එළවළු සහ බිත්තර එක්කළ ෆ්‍රයිඩ් නූඩ්ල්ස්.',
    },
    priceLkr: 1300,
    featured: false,
  },
  {
    id: 'fn-chicken',
    section: 'fried-noodles',
    categories: ['srilankan'],
    categoryLabel: { en: 'Fried Noodles', si: 'ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    name: { en: 'Fried Noodles With Roasted Chicken', si: 'රෝස්ට් චිකන් ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    description: {
      en: 'Stir-fried noodles tossed with tender slices of spiced roasted chicken.',
      si: 'රෝස්ට් කුකුළු මස් සමඟ පිසූ ෆ්‍රයිඩ් නූඩ්ල්ස්.',
    },
    priceLkr: 1500,
    featured: false,
  },
  {
    id: 'fn-seafood',
    section: 'fried-noodles',
    categories: ['seafood'],
    categoryLabel: { en: 'Fried Noodles · Seafood', si: 'ෆ්‍රයිඩ් නූඩ්ල්ස් · මුහුදු ආහාර' },
    name: { en: 'Fried Noodles With Seafood', si: 'මුහුදු ආහාර ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    description: {
      en: 'Wok-seared noodles loaded with fresh ocean prawns, cuttlefish, and fish.',
      si: 'ඉස්සන්, දැල්ලන් සහ මාළු එක්කළ ෆ්‍රයිඩ් නූඩ්ල්ස්.',
    },
    priceLkr: 2500,
    featured: false,
  },
  {
    id: 'fn-mixed',
    section: 'fried-noodles',
    categories: ['seafood', 'srilankan'],
    categoryLabel: { en: 'Fried Noodles', si: 'ෆ්‍රයිඩ් නූඩ්ල්ස්' },
    name: {
      en: 'Fried Noodles With Chicken, Seafood & Egg',
      si: 'චිකන්, මුහුදු ආහාර සහ බිත්තර ෆ්‍රයිඩ් නූඩ්ල්ස්',
    },
    description: {
      en: 'Generous mixed fried noodles with chicken, seafood, egg, and crisp greens.',
      si: 'කුකුළු මස්, මුහුදු ආහාර සහ බිත්තර එක්කළ මිශ්‍ර නූඩ්ල්ස්.',
    },
    priceLkr: 2800,
    featured: false,
  },

  // --- Desserts ---
  {
    id: 'des-curd-honey',
    section: 'desserts',
    categories: ['vegetarian', 'srilankan'],
    categoryLabel: { en: 'Desserts', si: 'අතුරුපස' },
    name: { en: 'Curd And Honey', si: 'මී කිරි සහ කිතුල් පැණි' },
    description: {
      en: 'Traditional creamy southern buffalo curd drizzled with pure kithul treacle.',
      si: 'දකුණු පළාතේ නැවුම් මී කිරි සහ පිරිසිදු කිතුල් පැණි.',
    },
    priceLkr: 500,
    featured: false,
  },
  {
    id: 'des-fruit-salad-icecream',
    section: 'desserts',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Desserts', si: 'අතුරුපස' },
    name: { en: 'Fruit Salad With Vanilla Ice Cream', si: 'පළතුරු සලාද සහ වැනිලා අයිස් ක්‍රීම්' },
    description: {
      en: 'Chilled tropical fruit medley topped with a scoop of creamy vanilla ice cream.',
      si: 'නැවුම් පළතුරු සලාදය සහ වැනිලා අයිස් ක්‍රීම්.',
    },
    priceLkr: 1000,
    featured: false,
  },
  {
    id: 'des-brownie-icecream',
    section: 'desserts',
    categories: ['vegetarian'],
    categoryLabel: { en: 'Desserts', si: 'අතුරුපස' },
    name: { en: 'Brownie With Vanilla Ice Cream', si: 'බ්‍රවුනි සහ වැනිලා අයිස් ක්‍රීම්' },
    description: {
      en: 'Warm fudgy chocolate brownie served alongside velvety vanilla ice cream.',
      si: 'උණුසුම් චොකලට් බ්‍රවුනි සහ වැනිලා අයිස් ක්‍රීම්.',
    },
    priceLkr: 1000,
    featured: false,
  },
];

export const MENU_SECTIONS: MenuSectionMeta[] = [
  {
    id: 'kottu',
    title: { en: 'Kottu', si: 'කොත්තු' },
    subtitle: {
      en: 'Sri Lankan flat bread stir-fry with:',
      si: 'ශ්‍රී ලාංකික කොත්තු රොටි:',
    },
  },
  {
    id: 'rice-curry',
    title: { en: 'Rice & Curry', si: 'බත් සහ ව්‍යංජන' },
  },
  {
    id: 'chopsy',
    title: { en: 'Chopsy', si: 'චොප්සි' },
  },
  {
    id: 'fried-rice',
    title: { en: 'Fried Rice', si: 'ෆ්‍රයිඩ් රයිස්' },
  },
  {
    id: 'seafood',
    title: { en: 'Seafood', si: 'මුහුදු ආහාර' },
  },
  {
    id: 'soup',
    title: { en: 'Homemade Soup', si: 'ගෙදර සෑදූ සුප්' },
  },
  {
    id: 'snacks',
    title: { en: 'Snacks', si: 'කෙටි ආහාර' },
  },
  {
    id: 'lassi',
    title: { en: 'Lassi', si: 'ලස්සි' },
  },
  {
    id: 'milkshake',
    title: { en: 'Milkshake', si: 'මිල්ක්ෂේක්' },
  },
  {
    id: 'juices',
    title: { en: 'Juices', si: 'පළතුරු බීම' },
  },
  {
    id: 'macaroni',
    title: { en: 'Macaroni', si: 'මැකරෝනි' },
  },
  {
    id: 'fried-noodles',
    title: { en: 'Fried Noodles', si: 'ෆ්‍රයිඩ් නූඩ්ල්ස්' },
  },
  {
    id: 'desserts',
    title: { en: 'Desserts', si: 'අතුරුපස' },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'ext',
    title: { en: 'Restaurant Exterior', si: 'අවන්හලේ බාහිර පෙනුම' },
    caption: {
      en: 'Warm dusk lighting along Pubudu Mawatha, Matara.',
      si: 'මාතර පුබුදු මාවතේ සැන්දෑ ආලෝකයෙන් හැඩවූ අවන්හල.',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDXPxBQInQ46FQ_zXMIQKAIoUV4HXpho0Br91QxYt-S9CQJqpJ0qL0h2-nbKLYp7Tl5t4EfYxR1mVHG1QKES-gzmouD6mlFFao7yp0WEteUXGzpwo4jENhRRXA1nxkfQJp7JB40fwmN2xoaE85Qy25U8lb0xmf9XD4I2HHrMSHvzDNuuIGhhsz6b5ccON0pzLor_svDDon40WW4a1FI1Heho2j6ZAInWyVMitGtpgDt',
  },
  {
    id: 'platter',
    title: { en: 'Signature Seafood Platter', si: 'විශේෂ මුහුදු ආහාර ප්ලැටරය' },
    caption: {
      en: 'Grilled lobster, tiger prawns, and calamari crafted for sharing.',
      si: 'පොකිරිස්සන්, ටයිගර් ඉස්සන් සහ දැල්ලන්ගෙන් සමන්විත ප්ලැටරය.',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAAeqiJq0gJ5Tr1XeClCaQjghwvtpiwG7rVBT9wtePXawMYwqjuDX3eIUC8JqhXlxjwHKILakL8TvP4g045MWClNCACzVjkLTHvM5V218pdeR5mJ24Z7jbrZZevVYQKTE9CxVcpF7gpzMRqdcERhV4jk5ODUTBhlXI-99vgqvYA2dO1U64PFsvh7oQFOgORwriRD_AaTNIaX3Zj8a8KqN7UcTIop2CNgdKRVLFDxe7Z',
  },
  {
    id: 'evening-table',
    title: { en: 'Evening Dining Table', si: 'සැන්දෑ භෝජන මේසය' },
    caption: {
      en: 'Brass lantern ambiance, crisp linen, and ocean-teal glassware.',
      si: 'පිත්තල පහන් එළියෙන් සහ අලංකාර වීදුරු භාණ්ඩ වලින් සැරසුණු මේසය.',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJCaFRDDy9XV9oSRXaMmUR8pma_RONA4usJxYO8KzBU5oFZ7cz1nmIKHOIMDQB0rrfAwn7Ae8rFKwViISS2pa936IMgiPLGlxZ69MIkoSmf8dH_ZJW-YoX9xy0ehMtg14V8SkSAAL4H2kqFH2xg390dj6-meu_Xl8iJT2SYv4rlH8KyMo5vogpatLHcDRbTiDNThvXWyAJ9lHFafWR7mpgWBCb4QdSxsSCEPGAOTDR',
  },
  {
    id: 'tropical',
    title: { en: 'Tropical Surroundings', si: 'නිවර්තන උද්‍යාන පරිසරය' },
    caption: {
      en: 'Lush coastal garden courtyard framing our open-air pavilion.',
      si: 'විවෘත භෝජනාගාරය වටා ඇති සුන්දර නිවර්තන උද්‍යානය.',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBgw4EanBHaGSmoJiHuQusNBkOtBgLgKCbCjz1UyHHGKaAtjb81O67XDEgQHIDQAVlOzs9M-xkxXfXiZ9DY2YfZzRTyEuvjVjctPbBOaiVX8641qmRwmf53JSPFuJfeJpff635CJ5n6rA6Th-WCg9u364HNTKfgjmp62M27gYpyIQCNArmr9GH1RZ6kHJXJLXdpggKeOFZUyERdi0Hy1P6GVzKGJ9Djliga4QF2WwAU',
  },
  {
    id: 'plating',
    title: { en: 'Culinary Craft & Plating', si: 'ආහාර සැකසුම් කලාව' },
    caption: {
      en: 'Every dish finished to order with garden herbs and southern spices.',
      si: 'නැවුම් ඖෂධ පැළෑටි සහ දකුණු පළාත් කුළුබඩු වලින් හැඩගැන්වූ ආහාර.',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCHoySuukUGRRofFZEXXe7EN-g1Iqn0gTnzOCwGKkFHLqHSSJJs-aSiH9qoRLTZiZLIJYRh7xwVJXUCiid8C6-BEujwKVQIFOuO_vRSjrijAAS-khlyHAwBwkh0sgonEOPZT1uH2g2F61jXieQzUpzwUQJWJo_Iqj3K05OLa-4fAyKpfkrnrVtalO5ihgYkGUce1XZ0kiiXwzbynv8KoaBUWAjXh30YfxnMC2NBdWNX',
  },
  {
    id: 'interior',
    title: { en: 'Dining Room Interior', si: 'ප්‍රධාන භෝජන ශාලාව' },
    caption: {
      en: 'High timber ceilings, woven pendant lamps, and warm sandstone tones.',
      si: 'උස් දැව සිවිලිම් සහ වේවැල් පහන් වලින් අලංකාර වූ අභ්‍යන්තරය.',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBNPrdWXzXcqQqaxHs_IUtTiqjPd8gDFq7r3FwN3sszYVZHJFW-Vfq8y1yJ0bBsLNviC3Rm400XGkUA5BrKBVGUlHLuISmHm3V__AmKA7Z3y3ZA1ljoM-U2apX-7u4Nb_1-9_1xwHEaq_ZQShryKmr90wFoV8lKiMj0vNUncBgge8PZaHU9mw_Tk7-PXhGckCC0tYGP6Mk6xZ1kooiHTvHnqJI4i8I9i6yiIz0YEQm',
  },
];

export const INITIAL_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Kavinda Perera',
    origin: { en: 'Colombo, Sri Lanka', si: 'කොළඹ, ශ්‍රී ලංකාව' },
    rating: 5,
    date: 'February 2026',
    dishOrdered: { en: 'Matara Lagoon Crab Curry', si: 'මාතර කලපු කකුළු ව්‍යංජනය' },
    quote: {
      en: 'We drove down from Colombo specifically for the lagoon crab curry and it exceeded every expectation. The spice balance is deeply authentic, the prawns were smoky and sweet, and the evening breeze off the courtyard made it unforgettable.',
      si: 'කලපු කකුළු ව්‍යංජනය රස විඳීමට අපි කොළඹ සිට පැමිණියෙමු. කුළුබඩු රසය ඉතාම සුවිශේෂී වූ අතර ආගන්තුක සත්කාරයද ඉහළම මට්ටමක පැවතුණි.',
    },
    photos: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsZ9K1NwmQwcmEh0tFYc6dqsfFNldCHlGz7cC5wFMn8ywB9Yr5FHeukp3NQ-bRdQhfUTLeAUUE7R21a2ZDMdjypcmk9-7dD6j22ELUWSQqAKAHUQS7CZu8eGW8Sl5RcKNnb8AQ5R6qba33i8KQ2BelMyWTrYcGvcJoJbSjXUkJMwVlH0LX0mBpA9-2H6NTkdDFX6q-f-VmjfA1lqGbfUSlQCEi_gxixQLEmwjbJnwC',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJCaFRDDy9XV9oSRXaMmUR8pma_RONA4usJxYO8KzBU5oFZ7cz1nmIKHOIMDQB0rrfAwn7Ae8rFKwViISS2pa936IMgiPLGlxZ69MIkoSmf8dH_ZJW-YoX9xy0ehMtg14V8SkSAAL4H2kqFH2xg390dj6-meu_Xl8iJT2SYv4rlH8KyMo5vogpatLHcDRbTiDNThvXWyAJ9lHFafWR7mpgWBCb4QdSxsSCEPGAOTDR',
    ],
  },
  {
    id: 'rev-2',
    author: 'Hannah Lindqvist',
    origin: { en: 'Stockholm, Sweden', si: 'ස්ටොක්හෝම්, ස්වීඩනය' },
    rating: 5,
    date: 'January 2026',
    dishOrdered: { en: 'Grilled Jumbo Tiger Prawns', si: 'ග්‍රිල් කළ ටයිගර් ඉස්සන්' },
    quote: {
      en: 'Easily the highlight of our week in Matara. Calm, unhurried service without feeling formal, and the pan-seared red snapper with lemongrass coconut sauce was world-class. Make sure to try the passionfruit king coconut cooler.',
      si: 'මාතර සංචාරයේදී අප ලද හොඳම අත්දැකීමයි. රෙඩ් ස්නැපර් මාළු සහ තැඹිලි පානය ඉතා රසවත්. නිස්කලංක පරිසරය සිතට සුවයක් ගෙන දෙයි.',
    },
    photos: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAxrpCdL6fpNy7fI57Shyp-1Z9Qserm5P2Uu1d3IksOD0InbVCqy6PLCHjy2nB_5kIOxM7w-Ccm8U05e7amb7D-iU9q4ZgB9PhVl25J658e0wHO8vdLoQN7mFgssFrjTTLk6QHjxgojTG3yCA-z5CDoIT0A8SEtX6CFpGcYB-ENdI2C6RG_WKKoI_goGeUeogPiAQT_opikFZq51ZASh-78TEFmoq_i_FdYv1Rnvn5C',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5L2jNb1J_zfe8vFYAKx3-VwkkinMiro67tUz96QBW1eOg8faAtQGdfnRRIugSRNKtK0nYKWgvBHbU2ntkPkIqLk0iumGxOI6miaZ514m8oAtfcmTXC5kw3Cml_yg2bLkTtP35jU5pTtFFr6Hl_VU4zwVaKhkTwS-qHRcC4CTVX7BkdYYnCbQ8wtiPsnyp9ArKI0ppbk4PaDyjuj-h8SkW4UTZ5gTUt0EkRmAxSLBE',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB-2wXaVVrN_Ag1yqifR2-Ty9nWhvNyvLIcRIMf-mzE1ZhsmrhAH36iLehTgggQr-dYIdvRH3sJSIZemBwaVicalklPk-y2A-35V56lH5MhzO55kOSxCU2VSYxsyqpMOINTGup-iE2f_AxBQ8c8mY6bX7rUOOxO0SgphaHNiwIxNnhVG8Fgy90gNISx_ptgRTuzUNQ6_RsluBiORih5rhFyOIJyHpw1UzgFs-pPjGBP',
    ],
  },
  {
    id: 'rev-3',
    author: 'Dilshan & Nethmi Jayasuriya',
    origin: { en: 'Galle, Sri Lanka', si: 'ගාල්ල, ශ්‍රී ලංකාව' },
    rating: 5,
    date: 'January 2026',
    dishOrdered: { en: 'Southern Coastal Rice & Curry', si: 'දකුණු වෙරළබඩ බත් සහ ව්‍යංජන' },
    quote: {
      en: 'Celebrated our parents’ anniversary here with a table of eight. The staff arranged everything thoughtfully, accommodated vegetarian elders effortlessly, and served every plate piping hot.',
      si: 'අපගේ දෙමව්පියන්ගේ සංවත්සරය සඳහා පවුලේ අට දෙනෙකු සමඟ පැමිණියෙමු. නිර්මාංශ ආහාර ඇතුළු සියලු දේ ඉතා උණුසුම්ව සහ කාරුණිකව පිළිගන්වන ලදී.',
    },
  },
  {
    id: 'rev-4',
    author: 'Claire Beaumont',
    origin: { en: 'Lyon, France', si: 'ලියොන්, ප්‍රංශය' },
    rating: 5,
    date: 'December 2025',
    dishOrdered: { en: 'Spiced Young Jackfruit & Cashew', si: 'පොළොස් සහ කජු ව්‍යංජනය' },
    quote: {
      en: 'I am vegetarian while my partner eats seafood, and both of us left thrilled. The young jackfruit curry with roasted cashews and flaky godamba roti was one of the best meals of my trip across Sri Lanka.',
      si: 'මම නිර්මාංශ වුවත් මගේ සහකරු මුහුදු ආහාර ප්‍රිය කරයි. අප දෙදෙනාටම ඉතා රසවත් ආහාර වේලක් මෙහිදී ලැබුණි.',
    },
  },
  {
    id: 'rev-5',
    author: 'Tharushi Wickramasinghe',
    origin: { en: 'Matara, Sri Lanka', si: 'මාතර, ශ්‍රී ලංකාව' },
    rating: 5,
    date: 'November 2025',
    dishOrdered: { en: 'Hot Butter Cuttlefish', si: 'හොට් බටර් දැල්ලන්' },
    quote: {
      en: 'As a local from Matara, this is always where we bring visiting friends. Consistent quality, spotlessly clean open kitchen, and the warm brass lantern ambience at night feels truly special.',
      si: 'මාතර පදිංචිකරුවන් ලෙස පිටතින් පැමිණෙන මිතුරන්ව අප නිතරම රැගෙන එන තැන මෙයයි. පිරිසිදුකම සහ රසය සැමදා එකම ඉහළ මට්ටමක ඇත.',
    },
  },
  {
    id: 'rev-6',
    author: 'Marcus Chen',
    origin: { en: 'Singapore', si: 'සිංගප්පූරුව' },
    rating: 4,
    date: 'November 2025',
    dishOrdered: { en: 'Grand Seafood Platter', si: 'විශේෂ මුහුදු ආහාර ප්ලැටරය' },
    quote: {
      en: 'Freshness you can taste immediately. The seafood platter easily fed the two of us with generous lobster and tiger prawns. Worth reserving ahead for sunset dinner.',
      si: 'ඉතා නැවුම් මුහුදු ආහාර. දෙදෙනෙකුට ප්‍රමාණවත් තරම් විශාල ප්ලැටරය සැන්දෑ කාලයේ ආහාර වේලක් සඳහා කදිමයි.',
    },
  },
];

export const COPY = {
  en: {
    brand: 'Southern Wave Restaurant',
    nav: {
      home: 'Home',
      about: 'About Us',
      menu: 'Our Menu',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      reserve: 'Reserve a Table',
    },
    hero: {
      rating: 'Google 4.8★ (203 Reviews) • Matara, Sri Lanka',
      headline: 'Taste the Ocean. Experience the South.',
      subcopy: "Discover the flavours of Sri Lanka's southern coast at Southern Wave Restaurant, Matara.",
      ctaPrimary: 'Explore Our Menu',
      ctaSecondary: 'Reserve a Table',
    },
    about: {
      badgeTitle: 'Fresh Daily Catch',
      badgeBody: "Sourced every morning from Matara's local fishermen.",
      kicker: 'Our Heritage & Craft',
      heading: "A Taste of Sri Lanka's Southern Coast",
      p1: "Nestled along Pubudu Mawatha in Matara, Southern Wave Restaurant celebrates the timeless culinary traditions of Sri Lanka's southern shoreline. Every dish is a tribute to the Indian Ocean—prepared with hand-selected spices, cold-pressed coconut milk, and the freshest morning catch.",
      p2: 'Whether you are joining us for a sunlit family lunch or an intimate evening under the coastal breeze, our team welcomes you with genuine Sri Lankan warmth and unhurried, attentive hospitality.',
      cta: 'Discover Our Story',
    },
    menu: {
      kicker: 'Curated Coastal Dining',
      heading: 'Fresh Flavours from the Ocean',
      subcopy:
        'Explore our signature seafood specialities, authentic Sri Lankan curries, vibrant vegetarian plates, and tropical refreshments.',
      tabs: {
        all: 'All',
        seafood: 'Seafood',
        srilankan: 'Sri Lankan',
        vegetarian: 'Vegetarian',
        beverages: 'Beverages',
      },
      viewFull: 'View Full Menu',
      tapHint: 'Click dish for spice & origin notes',
    },
    why: {
      kicker: 'The Southern Wave Promise',
      heading: 'Why Choose Us',
      items: [
        {
          title: 'Seafood Specialities',
          desc: 'Daily ocean-to-table catches prepared with authentic coastal spices.',
        },
        {
          title: 'Sri Lankan Hospitality',
          desc: 'Warm, attentive service rooted in southern island generosity.',
        },
        {
          title: 'Relaxing Dining Experience',
          desc: 'Breezy, tranquil spaces designed for unhurried coastal evenings.',
        },
        {
          title: 'Highly Rated by Guests',
          desc: '4.8★ across 203 Google Reviews from travelers and locals alike.',
        },
      ],
    },
    gallery: {
      kicker: 'Visual Journey',
      heading: 'Restaurant Gallery',
      subcopy:
        'Click any photograph to view in full screen—from our coastal exterior and dining room to signature seafood platters.',
    },
    reviews: {
      kicker: 'Guest Experiences',
      heading: 'Loved by Our Guests',
      countLabel: '203 Google Reviews',
      readMore: 'Read More Reviews',
      showLess: 'Show Fewer Reviews',
      writeReview: 'Write a Google Review',
    },
    reserve: {
      kicker: 'Reservations',
      heading: 'Your Table Awaits',
      subcopy:
        'Join us for lunch or dinner in Matara. Submit your reservation request below, and our host team will confirm your table promptly.',
      notePrefix: 'Please Note:',
      noteBody:
        'Submitting this form sends a reservation request. Your booking is only finalized once confirmed by our team via phone or WhatsApp.',
      callBtn: 'Call to Reserve (+94 71 514 5500)',
      whatsappBtn: 'WhatsApp (Subject to Confirmation)',
      labels: {
        fullName: 'Full Name',
        phone: 'Phone Number',
        email: 'Email Address',
        date: 'Reservation Date',
        time: 'Preferred Time',
        guests: 'Number of Guests',
        requests: 'Special Requests',
        submit: 'Request Reservation',
      },
      placeholders: {
        fullName: 'Your full name',
        phone: '+94 71 XXX XXXX',
        email: 'you@example.com',
        selectTime: 'Select time',
        requests: 'Allergies, celebration, seating...',
      },
      feedbackTitle: 'Reservation Request Received',
      feedbackBody:
        'Thank you! Your reservation request has been received. Our team will contact you shortly via phone or WhatsApp to confirm.',
    },
    contact: {
      kicker: 'Visit Us',
      heading: 'Opening Hours & Location',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Monday – Sunday: 12:00 PM – 10:00 PM',
      addressLabel: 'Address',
      addressValue: 'Pubudu Mawatha, Matara, Sri Lanka (WGQ6+Q8)',
      phoneLabel: 'Phone',
      phoneValue: '+94 71 514 5500',
      directions: 'Get Directions',
      callNow: 'Call Now',
      mapTitle: 'Pubudu Mawatha, Matara',
      mapPlus: 'Plus Code: WGQ6+Q8',
    },
    footer: {
      desc: 'Luxury coastal Sri Lankan seafood dining in Matara. Celebrating the flavours of the Indian Ocean with warm island hospitality.',
      quickLinks: 'Quick Links',
      hoursContact: 'Opening Hours & Contact',
      copyright: '© 2026 Southern Wave Restaurant, Matara. All rights reserved.',
      location: 'Matara, Sri Lanka',
      privacy: 'Privacy Policy',
    },
  },
  si: {
    brand: 'සදර්න් වේව් අවන්හල',
    nav: {
      home: 'මුල් පිටුව',
      about: 'අප ගැන',
      menu: 'මෙනුව',
      gallery: 'ඡායාරූප',
      reviews: 'අදහස්',
      contact: 'සම්බන්ධ වන්න',
      reserve: 'මේසයක් වෙන්කරන්න',
    },
    hero: {
      rating: 'Google 4.8★ (සමාලෝචන 203) • මාතර, ශ්‍රී ලංකාව',
      headline: 'සාගරයේ රසය. දකුණේ අත්දැකීම.',
      subcopy: 'මාතර සදර්න් වේව් අවන්හලෙන් ශ්‍රී ලංකාවේ දකුණු වෙරළේ අව්‍යාජ රසය විඳගන්න.',
      ctaPrimary: 'අපගේ මෙනුව බලන්න',
      ctaSecondary: 'මේසයක් වෙන්කරන්න',
    },
    about: {
      badgeTitle: 'දිනපතා නැවුම් මත්ස්‍ය අස්වැන්න',
      badgeBody: 'සෑම උදෑසනකම මාතර දේශීය ධීවරයින්ගෙන් සෘජුවම ලබාගනී.',
      kicker: 'අපගේ උරුමය සහ කලාව',
      heading: 'ශ්‍රී ලංකාවේ දකුණු වෙරළේ අපූර්ව රසය',
      p1: 'මාතර පුබුදු මාවතේ පිහිටි සදර්න් වේව් අවන්හල, ශ්‍රී ලංකාවේ දකුණු වෙරළබඩ සාම්ප්‍රදායික ආහාර සංස්කෘතිය අගයයි. සෑම ආහාරයක්ම ඉන්දියන් සාගරයේ නැවුම් අස්වැන්න, දේශීය කුළුබඩු සහ පිරිසිදු පොල් කිරි යොදා ඉතා ආදරයෙන් පිළියෙළ කෙරේ.',
      p2: 'පවුලේ දිවා ආහාරයක් හෝ වෙරළ සුළඟ මැද සැන්දෑ රාත්‍රී භෝජනයක් සඳහා පැමිණෙන ඔබව, සැබෑ ශ්‍රී ලාංකික ආගන්තුක සත්කාරයෙන් පිළිගැනීමට අපි සැදී පැහැදී සිටිමු.',
      cta: 'අපගේ කතාව කියවන්න',
    },
    menu: {
      kicker: 'විශේෂිත වෙරළබඩ භෝජන',
      heading: 'සාගරයෙන් ලැබෙන නැවුම් රසයන්',
      subcopy:
        'අපගේ විශේෂ මුහුදු ආහාර, අව්‍යාජ ශ්‍රී ලාංකික ව්‍යංජන, නිර්මාංශ ආහාර සහ නිවර්තන පාන වර්ග රස විඳින්න.',
      tabs: {
        all: 'සියල්ල',
        seafood: 'මුහුදු ආහාර',
        srilankan: 'ශ්‍රී ලාංකික',
        vegetarian: 'නිර්මාංශ',
        beverages: 'පාන වර්ග',
      },
      viewFull: 'සම්පූර්ණ මෙනුව බලන්න',
      tapHint: 'විස්තර බැලීමට ක්ලික් කරන්න',
    },
    why: {
      kicker: 'සදර්න් වේව් පොරොන්දුව',
      heading: 'අපව තෝරාගත යුත්තේ ඇයි',
      items: [
        {
          title: 'මුහුදු ආහාර විශේෂත්වය',
          desc: 'දේශීය කුළුබඩු සමඟ දිනපතා සාගරයෙන් ලැබෙන නැවුම් මත්ස්‍ය ආහාර.',
        },
        {
          title: 'ශ්‍රී ලාංකික ආගන්තුක සත්කාරය',
          desc: 'දකුණු ලක සුහදශීලී බවින් පිරුණු උණුසුම් සහ කාරුණික සේවාව.',
        },
        {
          title: 'නිස්කලංක භෝජන අත්දැකීම',
          desc: 'වෙරළ සුළඟ මැද නිදහසේ ආහාර ගැනීමට සැකසූ සුන්දර අවකාශය.',
        },
        {
          title: 'අමුත්තන්ගේ ඉහළම ඇගයීම',
          desc: 'Google සමාලෝචන 203ක් පුරා තරු 4.8★ ක ඉහළ විශ්වාසයක්.',
        },
      ],
    },
    gallery: {
      kicker: 'දෘශ්‍ය චාරිකාව',
      heading: 'අවන්හල් ඡායාරූප එකතුව',
      subcopy:
        'විශාල කර බැලීමට ඕනෑම ඡායාරූපයක් මත ක්ලික් කරන්න—අපගේ අවන්හල් පරිසරයේ සිට විශේෂ මුහුදු ආහාර දක්වා.',
    },
    reviews: {
      kicker: 'අමුත්තන්ගේ අත්දැකීම්',
      heading: 'අපගේ අමුත්තන්ගේ ආදරය',
      countLabel: 'Google සමාලෝචන 203',
      readMore: 'තවත් අදහස් බලන්න',
      showLess: 'අඩුවෙන් පෙන්වන්න',
      writeReview: 'ඔබේ අදහස එක් කරන්න',
    },
    reserve: {
      kicker: 'මේස වෙන්කිරීම්',
      heading: 'ඔබේ මේසය සූදානම්',
      subcopy:
        'මාතරදී දිවා හෝ රාත්‍රී ආහාරය සඳහා අප හා එක්වන්න. පහත පෝරමය පුරවා එවන්න; අපගේ කණ්ඩායම ඉක්මනින් තහවුරු කරනු ඇත.',
      notePrefix: 'කරුණාකර සලකන්න:',
      noteBody:
        'මෙම පෝරමය යැවීමෙන් වෙන්කිරීමේ ඉල්ලීමක් සිදුවේ. දුරකථන හෝ WhatsApp මගින් අපගේ කණ්ඩායම තහවුරු කළ පසු පමණක් වෙන්කිරීම සම්පූර්ණ වේ.',
      callBtn: 'අමතා වෙන්කරන්න (+94 71 514 5500)',
      whatsappBtn: 'WhatsApp පණිවිඩයක් (තහවුරු කිරීමට යටත්ව)',
      labels: {
        fullName: 'සම්පූර්ණ නම',
        phone: 'දුරකථන අංකය',
        email: 'විද්‍යුත් තැපෑල',
        date: 'දිනය',
        time: 'වේලාව',
        guests: 'අමුත්තන් ගණන',
        requests: 'විශේෂ ඉල්ලීම්',
        submit: 'වෙන්කිරීම ඉල්ලන්න',
      },
      placeholders: {
        fullName: 'ඔබේ සම්පූර්ණ නම',
        phone: '+94 71 XXX XXXX',
        email: 'you@example.com',
        selectTime: 'වේලාව තෝරන්න',
        requests: 'ආසාත්මිකතා, සැමරුම්, ආසන විස්තර...',
      },
      feedbackTitle: 'වෙන්කිරීමේ ඉල්ලීම ලැබුණි',
      feedbackBody:
        'ස්තුතියි! ඔබගේ වෙන්කිරීමේ ඉල්ලීම අප වෙත ලැබුණි. තහවුරු කිරීම සඳහා අපගේ කණ්ඩායම ඉක්මනින් ඔබව සම්බන්ධ කරගනු ඇත.',
    },
    contact: {
      kicker: 'අප වෙත පිවිසෙන්න',
      heading: 'විවෘත වේලාවන් සහ ස්ථානය',
      hoursLabel: 'විවෘත වේලාවන්',
      hoursValue: 'සඳුදා – ඉරිදා: ප.ව. 12:00 – රාත්‍රී 10:00',
      addressLabel: 'ලිපිනය',
      addressValue: 'පුබුදු මාවත, මාතර, ශ්‍රී ලංකාව (WGQ6+Q8)',
      phoneLabel: 'දුරකථන',
      phoneValue: '+94 71 514 5500',
      directions: 'මාර්ගය බලන්න',
      callNow: 'දැන්ම අමතන්න',
      mapTitle: 'පුබුදු මාවත, මාතර',
      mapPlus: 'Plus Code: WGQ6+Q8',
    },
    footer: {
      desc: 'මාතර සුඛෝපභෝගී වෙරළබඩ ශ්‍රී ලාංකික මුහුදු ආහාර අවන්හල. ඉන්දියන් සාගරයේ රසය උණුසුම් ආගන්තුක සත්කාරය සමඟින්.',
      quickLinks: 'ක්ෂණික සබැඳි',
      hoursContact: 'විවෘත වේලාවන් සහ සම්බන්ධතා',
      copyright: '© 2026 සදර්න් වේව් අවන්හල, මාතර. සියලුම හිමිකම් ඇවිරිණි.',
      location: 'මාතර, ශ්‍රී ලංකාව',
      privacy: 'රහස්‍යතා ප්‍රතිපත්තිය',
    },
  },
};

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
