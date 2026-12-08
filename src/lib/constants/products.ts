export interface ProductSpec {
  origin: string;
  grainLength: string;
  moisture: string;
  broken: string;
  purity: string;
  foreignMatter: string;
  damagedDiscolored: string;
  chalkyGrains?: string;
  admixture?: string;
  cropYear: string;
  millingProcess: string;
  aroma?: string;
  color?: string;
  cooking?: string;
  texture?: string;
}

export interface Product {
  id: string;
  slug: string;
  legacySlugs?: string[];
  name: string;
  category: "basmati" | "non-basmati";
  categoryDisplayName: string;
  variety: string;
  image: string;
  shortDescription: string;
  longDescription: string;
  hsnCode: string;
  isPopular?: boolean;
  specs: ProductSpec;
  packagingOptions: string[];
  keyFeatures: string[];
  cookingApplications: string[];
}

export const PRODUCTS_DATA: Product[] = [
  // ---------------- BASMATI RICE (6 Core Master Varieties) ----------------
  {
    id: "1121-white-sella",
    slug: "1121-white-sella",
    legacySlugs: ["1121-white-sella-basmati-rice"],
    name: "1121 White Sella Basmati Rice",
    category: "basmati",
    categoryDisplayName: "Premium Basmati Rice",
    variety: "1121 White Sella (Parboiled)",
    image: "/images/products/basmati/1121-white-sella.webp",
    hsnCode: "10063020",
    isPopular: true,
    shortDescription:
      "World-renowned extra-long grain parboiled basmati rice with extraordinary elongation ratio up to 2.5x and pristine white appearance.",
    longDescription:
      "1121 White Sella Basmati Rice is globally acclaimed for having the longest grain length among all rice varieties. Sourced from the fertile Himalayan foothill plains, it undergoes a state-of-the-art parboiling (sella) process that seals in vital nutrients while preserving the pure, pearly white color. Upon cooking, each grain elongates dramatically without sticking, delivering an exquisite texture preferred by commercial chefs and catering operations worldwide.",
    specs: {
      origin: "India (Himalayan Foothills / North Indian Plains)",
      grainLength: "8.35 mm – 8.40 mm (Average)",
      moisture: "12.0% Max",
      broken: "1.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "1.0% Max",
      admixture: "5.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "100% Sortex Cleaned & Parboiled (White Sella)",
      aroma: "Delicate & Natural",
      color: "Creamy White",
      cooking: "Non-sticky, exceptional elongation up to 20-22mm cooked",
      texture: "Firm, slender, distinct separate grains",
    },
    packagingOptions: [
      "25 kg PP / BOPP Bags",
      "50 kg PP / BOPP Bags",
      "10 kg / 20 kg Jute / Non-Woven",
      "Private Label / OEM Packaging",
    ],
    keyFeatures: [
      "Extra-long slender grain (8.35mm+)",
      "High elongation ratio upon cooking (up to 2.5x)",
      "Non-sticky, separate grains with high cooking yield",
      "Nutrient-locked parboiling process",
      "100% Optical Sortex cleaned",
    ],
    cookingApplications: [
      "Biryani",
      "Pilaf / Pulao",
      "Arabic Mandi / Kabsa",
      "Fine Dining & Hospitality",
      "Catering Banquets",
    ],
  },
  {
    id: "1121-golden-sella",
    slug: "1121-golden-sella",
    legacySlugs: ["1121-golden-sella-basmati-rice"],
    name: "1121 Golden Sella Basmati Rice",
    category: "basmati",
    categoryDisplayName: "Premium Basmati Rice",
    variety: "1121 Golden Sella (Parboiled)",
    image: "/images/products/basmati/1121-golden-sella.webp?v=golden2",
    hsnCode: "10063020",
    isPopular: true,
    shortDescription:
      "Hardened golden grain basmati rice specially processed for high heat cooking, outstanding volume expansion, and authentic yellow-golden luster.",
    longDescription:
      "1121 Golden Sella Basmati Rice undergoes a hydrothermal steaming and drying process in its husk, which infuses the bran nutrients into the endosperm and imparts a signature natural golden hue. Highly durable and heat resistant, Golden Sella grains resist breakage during prolonged cooking and warming, making it the supreme choice for large-scale banquet catering, Middle Eastern, and Persian rice preparations.",
    specs: {
      origin: "India",
      grainLength: "8.35 mm – 8.40 mm",
      moisture: "12.0% Max",
      broken: "1.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "Nil",
      admixture: "5.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "Hydrothermally Processed Golden Sella, 100% Sortexed",
      aroma: "Earthy, Rich Nutty Aroma",
      color: "Golden Yellow",
      cooking: "Hardy, retains shape under heavy simmering, non-sticky",
      texture: "Firm, resilient, superior volume yield",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "BOPP Master Bags",
      "Custom Private Label",
    ],
    keyFeatures: [
      "Rich golden color with locked-in bran nutrients",
      "Remarkable resistance to breakage during high-heat cooking",
      "Superior plate presentation and volume expansion",
      "Ideal for commercial food service holding tables",
      "Sortex graded for zero impurities",
    ],
    cookingApplications: [
      "Middle Eastern Mandi",
      "Kabsa",
      "Majboos",
      "Hyderabadi Dum Biryani",
      "Commercial Buffet Services",
    ],
  },
  {
    id: "1121-steam",
    slug: "1121-steam",
    legacySlugs: ["1121-steam-basmati-rice"],
    name: "1121 Steam Basmati Rice",
    category: "basmati",
    categoryDisplayName: "Premium Basmati Rice",
    variety: "1121 Steam",
    image: "/images/products/basmati/1121-steam.webp",
    hsnCode: "10063020",
    isPopular: true,
    shortDescription:
      "Pure steamed 1121 Basmati with authentic royal aroma, slender elongation, pristine snow-white grain, and quick cooking profile.",
    longDescription:
      "1121 Steam Basmati Rice is processed by passing high-pressure steam through paddy before de-husking and polishing. This steaming treatment enhances the natural aromatic compounds of the 1121 variety while maintaining a bright white color and quick cooking time. Grains cook fluffy, aromatic, and distinctly separated, making it a favorite for traditional culinary delicacies.",
    specs: {
      origin: "India",
      grainLength: "8.35 mm – 8.40 mm",
      moisture: "12.0% Max",
      broken: "1.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "1.0% Max",
      admixture: "5.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "Pressurized Steam Processed & Double Polished Sortex",
      aroma: "Distinct, Intense Royal Basmati Fragrance",
      color: "Natural White",
      cooking: "Fluffy, tender elongation, non-sticky",
      texture: "Silky, tender and light",
    },
    packagingOptions: [
      "25 kg PP / BOPP Bags",
      "50 kg PP Bags",
      "Non-Woven Bags",
      "Private Label Packaging",
    ],
    keyFeatures: [
      "Natural royal Basmati fragrance preserved by steam treatment",
      "Bright snow-white grain aesthetic",
      "Fluffy, light cooked grain texture",
      "Quick cooking time compared to raw aged rice",
      "Double polished and Sortex graded",
    ],
    cookingApplications: [
      "Royal Biryani",
      "Aromatic Jeera Rice",
      "Pulao Varieties",
      "Gourmet Home Dining",
      "Hospitality Dining",
    ],
  },
  {
    id: "1509-white-sella",
    slug: "1509-white-sella",
    legacySlugs: ["1509-white-sella-basmati-rice"],
    name: "1509 White Sella Basmati Rice",
    category: "basmati",
    categoryDisplayName: "Premium Basmati Rice",
    variety: "1509 White Sella (Parboiled)",
    image: "/images/products/basmati/1509-white-sella.webp",
    hsnCode: "10063020",
    isPopular: false,
    shortDescription:
      "Cost-effective long-grain basmati with 8.30mm+ raw grain length, smooth white finish, and excellent value for institutional buyers.",
    longDescription:
      "1509 White Sella Basmati Rice provides an attractive economical alternative to 1121 while retaining exceptional grain length (8.30 mm+). Developed through careful agricultural breeding, the 1509 variety cooks fast and provides substantial volume expansion. The white sella parboiling ensures high durability and shelf life, making it highly demanded across international wholesale and retail markets.",
    specs: {
      origin: "India",
      grainLength: "8.30 mm – 8.35 mm",
      moisture: "12.0% Max",
      broken: "1.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "1.5% Max",
      admixture: "5.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "Parboiled White Sella, 100% Sortex Cleaned",
      aroma: "Mild Basmati Aroma",
      color: "Creamy White",
      cooking: "Fast cooking, high expansion, separate grains",
      texture: "Slender, firm, and non-sticky",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "BOPP / Jute Bags",
      "Bulk Containers",
    ],
    keyFeatures: [
      "Superior length-to-cost economic ratio",
      "Raw grain length above 8.30 mm",
      "Fast cooking with high yield",
      "Clean, white polished appearance",
      "100% Sortex quality inspected",
    ],
    cookingApplications: [
      "Daily Biryani",
      "Fried Rice & Pilaf",
      "Restaurant Bulk Cooking",
      "Institutional Food Services",
    ],
  },
  {
    id: "1509-golden-sella",
    slug: "1509-golden-sella",
    legacySlugs: ["1509-golden-sella-basmati-rice"],
    name: "1509 Golden Sella Basmati Rice",
    category: "basmati",
    categoryDisplayName: "Premium Basmati Rice",
    variety: "1509 Golden Sella (Parboiled)",
    image: "/images/products/basmati/1509-golden-sella.webp?v=golden2",
    hsnCode: "10063020",
    isPopular: false,
    shortDescription:
      "Nutrient-enriched golden parboiled basmati with excellent cooking strength, high volume output, and competitive pricing.",
    longDescription:
      "1509 Golden Sella Basmati Rice undergoes hydrothermal processing that locks in the grain's natural goodness and creates an attractive golden color. It is well suited for high-volume commercial catering and restaurants requiring durable long grains that withstand intense cooking without breaking, all at a competitive export price point.",
    specs: {
      origin: "India",
      grainLength: "8.30 mm – 8.35 mm",
      moisture: "12.0% Max",
      broken: "1.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "Nil",
      admixture: "5.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "Hydrothermally Processed Golden Sella, Optical Sortex",
      aroma: "Subtle Earthy Aroma",
      color: "Golden Yellow",
      cooking: "Durable, high holding capability, non-clumping",
      texture: "Firm, resilient, elongated",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "Custom OEM Packaging",
    ],
    keyFeatures: [
      "Golden hue with enhanced grain strength",
      "Cost-efficient solution for large-scale catering",
      "High grain elongation upon cooking",
      "High resistance to overcooking",
      "Triple graded and destoned",
    ],
    cookingApplications: [
      "Commercial Catering",
      "Middle Eastern Dishes",
      "Buffets",
      "Bulk Rice Meals",
    ],
  },
  {
    id: "1509-steam",
    slug: "1509-steam",
    legacySlugs: ["1509-steam-basmati-rice"],
    name: "1509 Steam Basmati Rice",
    category: "basmati",
    categoryDisplayName: "Premium Basmati Rice",
    variety: "1509 Steam",
    image: "/images/products/basmati/1509-steam.webp",
    hsnCode: "10063020",
    isPopular: false,
    shortDescription:
      "Aromatic, slender steamed basmati rice with fast cooking time, brilliant white appearance, and superb elongation.",
    longDescription:
      "1509 Steam Basmati Rice is produced using high-precision steaming technology that preserves the natural sweetness and aroma of the grain. It cooks faster than conventional raw rice and yields long, slender, snow-white grains that separate cleanly on the plate, making it highly desirable for consumer retail and food service brands.",
    specs: {
      origin: "India",
      grainLength: "8.30 mm – 8.35 mm",
      moisture: "12.0% Max",
      broken: "1.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "1.0% Max",
      admixture: "5.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "Steam Treated, Polished & Optical Sortex Cleaned",
      aroma: "Sweet & Aromatic",
      color: "Natural White",
      cooking: "Fast cooking, fluffy, light and distinct",
      texture: "Soft, tender, and elongated",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "BOPP Consumer Bags",
      "Private Label",
    ],
    keyFeatures: [
      "Delicate aromatic profile with quick cooking performance",
      "Impressive elongation post cooking",
      "Bright snow-white presentation",
      "Economical premium basmati choice",
      "Sortex cleaned for maximum purity",
    ],
    cookingApplications: [
      "Daily Household Cooking",
      "Restaurant Curries & Rice",
      "Pulao",
      "Fried Rice",
    ],
  },

  // ---------------- NON-BASMATI RICE (5 Core Varieties) ----------------
  {
    id: "ir64-raw",
    slug: "ir64-raw",
    legacySlugs: ["ir64-raw-rice-5-broken", "ir64-raw-5"],
    name: "IR64 Raw Rice (5% Broken)",
    category: "non-basmati",
    categoryDisplayName: "Premium Non-Basmati Rice",
    variety: "IR64 Raw (5% Broken)",
    image: "/images/products/non-basmati/ir64-raw.webp",
    hsnCode: "10063090",
    isPopular: true,
    shortDescription:
      "High-grade long-grain raw white non-basmati rice with 6.0mm+ length, 5% broken ratio, and clean Sortex finish for global export.",
    longDescription:
      "IR64 Raw Rice (5% Broken) is one of the most widely exported non-basmati rice varieties globally. Sourced from the agricultural heartlands of Maharashtra, Madhya Pradesh, and Andhra Pradesh, this long-grain white rice offers clean Sortex grading, low broken content (under 5%), and versatile cooking characteristics. It is the leading staple for African, Southeast Asian, and Middle Eastern markets.",
    specs: {
      origin: "India (Maharashtra / Central & Southern Plains)",
      grainLength: "6.0 mm – 6.2 mm",
      moisture: "12.0% Max",
      broken: "5.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "4.0% – 5.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "100% Sortex Cleaned & Double Polished Raw White",
      aroma: "Natural Neutral Grain Aroma",
      color: "White",
      cooking: "Fluffy, firm, non-sticky",
      texture: "Firm, versatile staple texture",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "Bulk Container Liner",
      "Private Label OEM",
    ],
    keyFeatures: [
      "Consistent 6.0mm+ long grain size",
      "Strictly controlled 5% broken maximum",
      "Sortex cleaned and destoned for zero foreign matter",
      "High staple volume availability for container shipments",
      "Competitive global CIF pricing",
    ],
    cookingApplications: [
      "Daily Household Staple",
      "Fried Rice",
      "Commercial Rice Dishes",
      "Industrial Food Processing",
    ],
  },
  {
    id: "ir64-parboiled",
    slug: "ir64-parboiled",
    legacySlugs: ["ir64-parboiled-rice-5-broken", "ir64-parboiled-5"],
    name: "IR64 Parboiled Rice (5% Broken)",
    category: "non-basmati",
    categoryDisplayName: "Premium Non-Basmati Rice",
    variety: "IR64 Parboiled (5% Broken)",
    image: "/images/products/non-basmati/ir64-parboiled.webp",
    hsnCode: "10063010",
    isPopular: true,
    shortDescription:
      "Nutrient-dense parboiled non-basmati rice with 5% broken maximum, high tensile grain strength, and excellent cooking yield.",
    longDescription:
      "IR64 Parboiled Rice (5% Broken) is processed through a controlled hydrothermal soaking and steaming method before milling. This process locks in minerals and B-vitamins while gelatinizing the starch, producing firm grains that do not become mushy or sticky during cooking. It is a major staple imported across West Africa, South Africa, and the Middle East.",
    specs: {
      origin: "India",
      grainLength: "6.0 mm – 6.2 mm",
      moisture: "12.0% Max",
      broken: "5.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "Nil",
      cropYear: "Latest Crop",
      millingProcess: "Parboiled & 100% Optical Sortex Cleaned",
      aroma: "Subtle Earthy Aroma",
      color: "White / Creamy Light Golden",
      cooking: "Firm, non-sticky, separate grains, high volume yield",
      texture: "Hearty, firm, satisfying chew",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "BOPP Bags",
      "Bulk Containers",
    ],
    keyFeatures: [
      "Enhanced nutritional profile due to parboiling",
      "Resilient grains with low breakage during cooking",
      "Optical Sortex cleaned for export purity",
      "High cooking yield per kilogram",
      "Long shelf life and high pest resistance in transit",
    ],
    cookingApplications: [
      "Jollof Rice",
      "African Rice Dishes",
      "Commercial Rice Services",
      "Catering & Buffets",
    ],
  },
  {
    id: "kali-mooch",
    slug: "kali-mooch",
    legacySlugs: ["kali-mooch-heritage-rice", "kali-mooch-rice"],
    name: "Kali Mooch Heritage Rice",
    category: "non-basmati",
    categoryDisplayName: "Heritage Non-Basmati Rice",
    variety: "Kali Mooch (Aromatic Medium Grain)",
    image: "/images/products/non-basmati/kali-mooch.webp",
    hsnCode: "10063090",
    isPopular: false,
    shortDescription:
      "Prized heritage non-basmati aromatic rice known for its distinctive black husk awn, sweet fragrance, and soft cooked texture.",
    longDescription:
      "Kali Mooch is a traditional Indian aromatic rice named after the dark black awn ('mooch') of its paddy grain. Cultivated in Madhya Pradesh and Maharashtra, it is celebrated for its tender, easy-to-digest grain and mouthwatering fragrant aroma, making it a favorite for traditional festivities, curries, and daily premium dining.",
    specs: {
      origin: "India (Central Indian Heritage Belt)",
      grainLength: "5.2 mm – 5.4 mm",
      moisture: "12.0% Max",
      broken: "5.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      cropYear: "Latest Crop",
      millingProcess: "Sortex Cleaned & Double Polished",
      aroma: "Rich Traditional Floral Aroma",
      color: "White",
      cooking: "Tender, soft, highly aromatic",
      texture: "Soft and easily digestible",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "Private Label OEM",
    ],
    keyFeatures: [
      "Iconic Central Indian heritage aromatic crop",
      "Subtle sweet fragrance and fluffy texture",
      "High nutritional starch profile",
      "Double polished and Sortex cleaned",
    ],
    cookingApplications: [
      "Specialty Indian Pulao",
      "Festival Banquets",
      "Traditional Daily Meals",
    ],
  },
  {
    id: "sona-masoori",
    slug: "sona-masoori",
    legacySlugs: ["sona-masoori-rice"],
    name: "Sona Masoori Rice",
    category: "non-basmati",
    categoryDisplayName: "Premium Non-Basmati Rice",
    variety: "Sona Masoori (Medium Grain)",
    image: "/images/products/non-basmati/sona-masoori.webp",
    hsnCode: "10063090",
    isPopular: true,
    shortDescription:
      "Lightweight, low-starch aromatic medium-grain rice favored worldwide for healthy everyday dining and South Indian cuisine.",
    longDescription:
      "Sona Masoori is a premium lightweight medium-grain rice variety known for its delicate aroma, low starch content, and easy digestibility. Widely cultivated in Southern and Central India, it is a staple of choice for health-conscious consumers and authentic South Indian cuisine. Double-polished and Sortex cleaned to pristine perfection.",
    specs: {
      origin: "India",
      grainLength: "5.0 mm – 5.2 mm",
      moisture: "12.0% Max",
      broken: "5.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      chalkyGrains: "2.0% Max",
      cropYear: "Latest Crop",
      millingProcess: "Aged & Optical Sortex Cleaned",
      aroma: "Subtle Fragrant Aroma",
      color: "White",
      cooking: "Fluffy, light, distinct grains",
      texture: "Lightweight, soft, non-clumping",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "BOPP Consumer Bags",
      "Private Label OEM",
    ],
    keyFeatures: [
      "Low starch and lightweight everyday staple",
      "Easily digestible with delicate natural aroma",
      "Clean Sortex graded with low broken percentage",
      "High global demand in Indian diaspora markets",
    ],
    cookingApplications: [
      "South Indian Rice Dishes",
      "Curd Rice",
      "Lemon Rice",
      "Daily Healthy Home Meals",
    ],
  },
  {
    id: "swarna-rice",
    slug: "swarna-rice",
    legacySlugs: ["swarna-rice-raw-parboiled"],
    name: "Swarna Rice (Raw & Parboiled)",
    category: "non-basmati",
    categoryDisplayName: "Premium Non-Basmati Rice",
    variety: "Swarna Rice (Short/Medium Grain)",
    image: "/images/products/non-basmati/swarna-rice.webp",
    hsnCode: "10063090",
    isPopular: false,
    shortDescription:
      "High-yielding short-to-medium grain rice offering solid nutritional value and exceptional cost-effectiveness for bulk export.",
    longDescription:
      "Swarna Rice is one of the most widely grown and economical rice varieties across Eastern and Central India. Known for its high energy content, pleasant taste, and versatile cooking capability, Swarna is widely exported in both raw and parboiled formats for institutional feeding and mass distribution.",
    specs: {
      origin: "India",
      grainLength: "5.0 mm – 5.2 mm",
      moisture: "12.0% Max",
      broken: "5.0% Max",
      purity: "95% – 99% Min",
      foreignMatter: "0.2% Max",
      damagedDiscolored: "0.5% Max",
      cropYear: "Latest Crop",
      millingProcess: "Machine Cleaned, Destoned & Polished",
      aroma: "Natural Grain Aroma",
      color: "White",
      cooking: "Soft, satisfying, high expansion",
      texture: "Soft and wholesome",
    },
    packagingOptions: [
      "25 kg PP Bags",
      "50 kg PP Bags",
      "Bulk Containers",
    ],
    keyFeatures: [
      "Very economical pricing for high-volume contracts",
      "Rich in carbohydrates and wholesome nutrients",
      "Available in both raw and parboiled forms",
      "Steady year-round supply capability",
    ],
    cookingApplications: [
      "Daily Home Staple",
      "Industrial Catering",
      "Government Procurement",
      "Food Processing",
    ],
  },
];

export function findProductBySlug(slug: string): Product | undefined {
  return PRODUCTS_DATA.find(
    (p) =>
      p.slug === slug ||
      p.id === slug ||
      (p.legacySlugs && p.legacySlugs.includes(slug))
  );
}
