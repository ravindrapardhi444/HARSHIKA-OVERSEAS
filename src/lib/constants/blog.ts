export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "understanding-basmati-rice-varieties",
    title: "Understanding Basmati Rice Varieties: 1121, 1509 & Processing Methods",
    category: "Grain Science",
    date: "October 12, 2026",
    readTime: "5 min read",
    image: "/images/blog/understanding-basmati.webp",
    excerpt:
      "A comprehensive guide for commercial importers on the distinctive characteristics of 1121 and 1509 Basmati, along with White Sella, Golden Sella, and Steam variants.",
    content: [
      "Indian Basmati rice is internationally celebrated for its unique elongation ratio, non-sticky cooking profile, and delicate floral aroma. However, commercial buyers frequently need to navigate key cultivar differences when placing container orders.",
      "The 1121 Basmati cultivar holds the distinction of offering the longest raw grain length, typically averaging 8.35 mm to 8.40 mm, elongating up to 2.5 times its original size upon cooking. This makes it the premier choice for luxury hospitality, banquets, and high-end Biryani preparations.",
      "Meanwhile, the 1509 Basmati variety delivers an exceptional economic balance. With an average raw length above 8.30 mm, it provides comparable visual presentation at a competitive price point, favored across high-volume foodservice and retail sectors.",
      "Beyond genetics, processing determines performance: White Sella (parboiled) offers high breakage resistance while retaining pearly white color; Golden Sella undergoes extended hydrothermal soaking to enrich grain durability for buffet steam tables; and Steam Basmati preserves intense natural aroma with tender elongation.",
    ],
  },
  {
    id: "2",
    slug: "basmati-vs-non-basmati-rice",
    title: "Basmati vs Non-Basmati Rice: Sourcing the Right Grade for Your Market",
    category: "Market Insights",
    date: "October 05, 2026",
    readTime: "4 min read",
    image: "/images/blog/basmati-vs-non-basmati.webp",
    excerpt:
      "Comparing consumer demographics, culinary applications, and commercial pricing dynamics between aromatic Basmati and volume staple Non-Basmati varieties.",
    content: [
      "While Basmati commands high culinary acclaim in Middle Eastern, European, and North American retail markets, Non-Basmati rice forms the fundamental dietary staple across major populations in West Africa, Southern Africa, and Southeast Asia.",
      "Non-Basmati varieties like IR64 (available in Raw and Parboiled forms with 5% broken tolerance) offer high starch resilience and dense caloric value, making them indispensable for bulk food security and everyday dining.",
      "Regional heritage varieties such as Sona Masoori offer lightweight, low-starch everyday meals popular in South Indian diaspora markets, while Swarna Rice provides cost-effective mass distribution solutions.",
      "Determining the right variety depends on your destination consumer habits, port customs duties, and distribution channels.",
    ],
  },
  {
    id: "3",
    slug: "how-rice-is-prepared-for-export",
    title: "How Rice Is Prepared for Export: The 10-Step Milling & Quality Cycle",
    category: "Processing & Quality",
    date: "September 28, 2026",
    readTime: "6 min read",
    image: "/images/blog/rice-export-preparation.webp",
    excerpt:
      "An insider look at raw material procurement, destoning, optical Sortex color grading, and moisture-controlled loading for ocean transit.",
    content: [
      "Exporting food grains internationally requires strict adherence to sanitary, phytosanitary, and physical quality parameters. At Harshika Overseas, raw paddy undergoes a rigorous multi-stage preparation cycle before stuffing into shipping containers.",
      "The process begins with farmgate quality assessment, verifying optimum moisture levels below 12.0% to prevent fungal growth during ocean voyage.",
      "Advanced vibratory pre-cleaners and specific-gravity destoners remove straw, dust, and heavy foreign matter. The rice then passes through high-definition optical Sortex color sorters, which reject discolored, chalky, or damaged grains at millisecond speeds.",
      "Prior to dispatch, laboratory testing confirms purity, foreign matter tolerance, and broken percentage. Finished grains are hygienically packed in breathable or moisture-sealed food-grade bags.",
    ],
  },
  {
    id: "4",
    slug: "rice-packaging-for-international-markets",
    title: "Rice Packaging for International Markets: PP, BOPP, Jute & Private Label",
    category: "Packaging & Logistics",
    date: "September 20, 2026",
    readTime: "4 min read",
    image: "/images/blog/packaging-guide.webp",
    excerpt:
      "Choosing the optimal export packaging format to preserve grain freshness, protect against transit humidity, and maximize shelf visibility.",
    content: [
      "Packaging is the critical barrier that preserves milled rice quality across thousands of nautical miles. Importers must select bag types that match both climatic realities and destination retail requirements.",
      "Standard 50 kg Polypropylene (PP) bags remain the most cost-effective export standard for wholesale merchants and re-packers.",
      "For premium consumer branding, Biaxially Oriented Polypropylene (BOPP) bags provide photographic-quality printing, high tensile tear resistance, and barrier protection against ambient moisture.",
      "Traditional Jute and non-woven fabric bags offer natural breathability, particularly suited for aged aromatic Basmati stored in well-ventilated dry warehouses.",
    ],
  },
  {
    id: "5",
    slug: "indian-rice-export-guide",
    title: "The Importer's Guide to Indian Rice Trade: Documentation & Incoterms",
    category: "Export Trade",
    date: "September 12, 2026",
    readTime: "5 min read",
    image: "/images/blog/indian-rice-guide.webp",
    excerpt:
      "A practical checklist covering Phytosanitary Certificates, Certificate of Origin, Fumigation, and CIF vs FOB contracting.",
    content: [
      "Navigating international grain trade requires clear commercial understanding of maritime shipping documents and standard Incoterms.",
      "Under CIF (Cost, Insurance, and Freight), the exporter arranges ocean transit to the buyer's destination port, simplifying customs clearance and logistical overhead for the importer.",
      "Under FOB (Free on Board), the buyer nominates their shipping line from Indian ports such as JNPT, Mundra, or Chennai.",
      "Essential documentation includes the Commercial Invoice, Packing List, Clean On-Board Bill of Lading, Certificate of Origin, Government Phytosanitary Certificate, and Third-Party Fumigation Certificate.",
    ],
  },
  {
    id: "6",
    slug: "quality-control-in-rice-processing",
    title: "Quality Control in Rice Processing: Managing Moisture, Purity & Broken Ratios",
    category: "Quality Assurance",
    date: "September 02, 2026",
    readTime: "5 min read",
    image: "/images/blog/quality-control.webp",
    excerpt:
      "How precision grading parameters ensure consistency and prevent spoilage in commercial bulk rice shipments.",
    content: [
      "Quality assurance in the rice export industry is governed by measurable physical and biochemical specifications. Even slight deviations in moisture content or broken kernel percentages can affect contractual compliance.",
      "Moisture is strictly maintained under 12.0% to 12.5% max. Excess moisture causes mold development during container shipping, while under-moisture causes kernel brittleness during cooking.",
      "Purity levels are verified to ensure that only the specified cultivar is present, minimizing unintended admixture.",
      "Batch retention and pre-shipment sampling give overseas buyers complete confidence before containers depart Indian shores.",
    ],
  },
];
