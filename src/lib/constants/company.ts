export interface CompanyProfile {
  legalName: string;
  brandName: string;
  businessType: string;
  natureOfBusiness: string;
  leadership: {
    name: string;
    designation: string;
    company: string;
  };
  officeAddress: {
    line1: string;
    line2: string;
    layout: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    fullFormatted: string;
  };
  contact: {
    whatsapp: string;
    whatsappRaw: string;
    email: string;
    phone?: string;
    businessHours: {
      days: string;
      hours: string;
      sunday: string;
    };
  };
  registrations: {
    udyam: string;
    cin?: string;
    dateOfIncorporation?: string;
    pan?: string;
    tan?: string;
    gstin?: string;
    iec?: string;
    fssai?: string;
    apeda?: string;
    shopAct?: string;
    bankers?: string;
  };
  tagline: string;
  subTagline: string;
  motto: string;
  purityBadge: string;
  aboutText: string;
  mission: string;
  vision: string;
  understandingRice: {
    basmati: {
      title: string;
      description: string;
      regions: string[];
      keyTraits: string[];
      majorDestinations: string[];
    };
    nonBasmati: {
      title: string;
      description: string;
      varieties: string[];
      majorDestinations: string[];
    };
  };
  qualityPillars: Array<{
    title: string;
    subtitle: string;
  }>;
  whyChooseUs: Array<{
    title: string;
    description: string;
  }>;
  exportServices: Array<{
    title: string;
    description: string;
  }>;
  packagingOptions: Array<{
    title: string;
    description: string;
  }>;
  manufacturingSteps: Array<{
    step: string;
    title: string;
    description: string;
  }>;
  infrastructure: {
    processingFacility: string[];
    warehousing: string[];
    laboratory: string[];
  };
  industriesServed: Array<{
    title: string;
    description: string;
  }>;
  sustainability: {
    intro: string;
    farmerPartnerships: string[];
    ecoFriendlyPackaging: string[];
  };
}

export const COMPANY_DATA: CompanyProfile = {
  legalName: "Harshika Overseas Proprietorship",
  brandName: "Harshika Overseas",
  businessType: "Proprietorship",
  natureOfBusiness: "Exporter | Supplier | Trader",
  leadership: {
    name: "Mr. Ravindra Brijlal Pardhi",
    designation: "CEO & Director",
    company: "Harshika Overseas Proprietorship",
  },
  officeAddress: {
    line1: "Plot No. 30 A, 2nd Floor",
    line2: "Jai Durga Colony",
    layout: "Bhoge Layout",
    area: "Bhamti",
    city: "Nagpur",
    state: "Maharashtra",
    pincode: "440022",
    country: "India",
    fullFormatted:
      "Plot No. 30 A, 2nd Floor, Jai Durga Colony, Bhoge Layout, Bhamti, Nagpur, Maharashtra, Pin - 440022, India",
  },
  contact: {
    whatsapp: "+91 7972548961",
    whatsappRaw: "917972548961",
    email: "harshikaoversas02@gmail.com",
    phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || undefined,
    businessHours: {
      days: "Monday – Saturday",
      hours: "10:00 AM – 6:00 PM (IST)",
      sunday: "Closed (Urgent port inquiries assisted via WhatsApp)",
    },
  },
  registrations: {
    udyam: "UDYAM-MH-20-0353501",
    cin: undefined,
    dateOfIncorporation: undefined,
    pan: undefined,
    tan: undefined,
    gstin: undefined,
    iec: undefined,
    fssai: undefined,
    apeda: undefined,
    shopAct: undefined,
    bankers: "Available on request / Contract stage",
  },
  tagline: "Sourced with Care, Delivered with Trust",
  subTagline: "Delivering Quality. Building Trust. Connecting Global Markets.",
  motto: "From Our Fields To Your Table",
  purityBadge: "Pure • Natural • Nutritious",
  aboutText:
    "Harshika Overseas is a proprietorship firm based in Nagpur, Maharashtra, India, specializing in the sourcing, processing, and export of premium-quality Indian rice and agricultural products. Driven by a commitment to quality, integrity, and customer satisfaction, we deliver export-grade products that meet international standards and fulfill the diverse requirements of global buyers. Our comprehensive rice portfolio includes Premium Basmati Rice varieties such as 1121 White Sella, 1121 Golden Sella, 1121 Steam, 1509 White Sella, 1509 Golden Sella, 1509 Steam, 1401 White Sella, 1401 Golden Sella, and 1401 Steam, along with Premium Non-Basmati Rice including IR64 Raw and Parboiled, Chinnor Rice. Our products are sourced from India's finest farming regions and processed in modern milling facilities equipped with advanced cleaning, grading, polishing, and Sortex technology to ensure superior quality and consistency. Every shipment undergoes rigorous quality inspections to maintain uniform grain size, optimum moisture levels, high purity, excellent cooking performance, and hygienic packaging. We offer customized packaging solutions in 25 kg and 50 kg PP bags, as well as private labeling options to meet the specific needs of importers, wholesalers, distributors, supermarkets, food processors, hospitality businesses, and government procurement agencies. At Harshika Overseas, we focus on building long-term business partnerships through transparent business practices, competitive pricing, reliable sourcing, timely deliveries, and responsive customer service. With efficient logistics and a customer-centric approach, we proudly serve clients across Africa, the Middle East, Asia, Europe, and other international markets.",
  mission:
    "At Harshika Overseas, our mission is to provide premium-quality Basmati and Non-Basmati rice that consistently meets international quality standards and exceeds customer expectations. We are committed to sourcing the finest products from trusted farming regions and processing them using advanced milling, grading, and Sortex technology to ensure superior quality, purity, and freshness. We focus on delivering competitive pricing, customized packaging, timely shipments, and reliable export solutions to importers, wholesalers, distributors, retailers, food processors, and hospitality businesses across the world. By maintaining transparency, integrity, and customer-centric service, we aim to build lasting business relationships while promoting the excellence of Indian agricultural products in global markets.",
  vision:
    "At Harshika Overseas, our vision is to become a globally trusted exporter of premium-quality Indian rice and agricultural products by delivering excellence in quality, reliability, and customer satisfaction. We strive to strengthen India's presence in international markets by offering products that meet the highest global standards of quality, food safety, and sustainability. Through innovation, ethical business practices, and continuous improvement, we aim to build long-term partnerships with customers worldwide and establish Harshika Overseas as a preferred name in the global agricultural export industry.",
  understandingRice: {
    basmati: {
      title: "Understanding Premium Indian Basmati Rice",
      description:
        '"Basmati" is a long-grain aromatic rice grown for centuries in the fertile Himalayan foothills and northern plains of the Indian sub-continent. Renowned for its extra-long slender grains that elongate to nearly twice their size upon cooking, soft and fluffy texture, delicious taste, and distinct aroma — earning it the title "the scented pearl" of rice.',
      regions: [
        "Punjab",
        "Haryana",
        "Uttar Pradesh",
        "Jammu & Kashmir",
        "Uttarakhand",
        "Himachal Pradesh",
        "Delhi",
      ],
      keyTraits: [
        "Extra-long slender grain length",
        "Elongates up to 2x without clumping",
        "Natural sweet floral fragrance",
        "Fluffy and light cooked texture",
      ],
      majorDestinations: ["Saudi Arabia", "Iraq", "Iran", "United Arab Emirates", "Yemen"],
    },
    nonBasmati: {
      title: "Understanding Indian Non-Basmati & Heritage Rice",
      description:
        "India is the world's leading producer and exporter of Non-Basmati rice, cultivating a versatile spectrum of varieties across diverse agro-climatic zones. Known for excellent cooking yield, high energy density, and competitive commercial pricing.",
      varieties: [
        "IR64 Raw Rice (5% Broken)",
        "IR64 Parboiled Rice (5% Broken)",
        "Kali Mooch Heritage Rice",
        "Sona Masoori Rice",
        "Swarna Rice (Raw & Parboiled)",
      ],
      majorDestinations: ["Benin", "Guinea", "Côte d'Ivoire", "Togo", "Bangladesh"],
    },
  },
  qualityPillars: [
    { title: "100% Natural", subtitle: "Direct farmgate procurement" },
    { title: "Ethically Sourced", subtitle: "Fair transparent trade" },
    { title: "Strict Quality Control", subtitle: "Lab verified parameters" },
    { title: "Hygienic Packaging", subtitle: "Moisture-sealed food grade" },
    { title: "Timely Delivery", subtitle: "Efficient ocean freight" },
    { title: "Long Term Partnership", subtitle: "Trusted global supplier" },
  ],
  whyChooseUs: [
    {
      title: "Premium Quality Rice",
      description: "Carefully selected Basmati & Non-Basmati Rice with consistent grain quality, purity, and aroma.",
    },
    {
      title: "Advanced Processing",


      
      description: "Modern cleaning, grading, destoning, and optical Sortex technology for export-grade products.",
    },
    {
      title: "Strict Quality Control",
      description: "Every batch is inspected for moisture, purity, foreign matter, and cooking performance to meet international standards.",
    },
    {
      title: "Competitive Pricing",
      description: "Best value without compromising on quality through direct sourcing and efficient milling.",
    },
    {
      title: "Customized Packaging",
      description: "Flexible packaging options in 25kg, 50kg, bulk container loads, and private labeling as per buyer requirements.",
    },
    {
      title: "Timely Delivery",
      description: "Reliable logistics and on-time global shipments to international ports across the world.",
    },
    {
      title: "Export Expertise",
      description: "Complete documentation support (Bill of Lading, Certificate of Origin, Phytosanitary, Fumigation) for smooth trade.",
    },
    {
      title: "Customer Satisfaction",
      description: "Dedicated service with responsive communication and a focus on long-term international business partnerships.",
    },
  ],
  exportServices: [
    {
      title: "Sea & Air Freight",
      description: "Coordinated containerized ocean freight (FCL/LCL) and expedited air cargo shipments to global seaports and airports.",
    },
    {
      title: "All Export Documentation",
      description: "End-to-end documentation including Commercial Invoice, Packing List, Certificate of Origin, Phytosanitary Certificate, and Fumigation Certification.",
    },
    {
      title: "Flexible Payment Terms",
      description: "Transparent, secure, and internationally recognized commercial payment structures tailored to confirmed buyers.",
    },
    {
      title: "Competitive CIF Prices for All Ports",
      description: "Accurate, competitive CIF, FOB, and CFR price quotations for major global destination ports.",
    },
    {
      title: "Customized Packaging & OEM",
      description: "Tailored bag sizes, custom branding, multi-language labeling, and private label packaging to fit local retail or wholesale markets.",
    },
    {
      title: "Bulk & Container Loads",
      description: "Reliable container-level bulk supply capacity with consistent batch-to-batch quality management.",
    },
  ],
  packagingOptions: [
    {
      title: "25 KG Bags",
      description: "Ideal for retail distribution, supermarkets, restaurants, and catering services.",
    },
    {
      title: "50 KG Bags",
      description: "Standard export format preferred by wholesale distributors, institutional buyers, and bulk repackers.",
    },
    {
      title: "Bulk / Container Loads",
      description: "20ft FCL container loads optimized for large-scale international import and government procurement.",
    },
    {
      title: "PP & BOPP Bags",
      description: "High-tensile, moisture-resistant Polypropylene (PP) and high-definition printed BOPP bags.",
    },
    {
      title: "Non-Woven & Jute Bags",
      description: "Traditional breathable jute bags and eco-friendly non-woven fabric packaging options.",
    },
    {
      title: "Private Label Packaging",
      description: "Custom buyer branding, barcode integration, multilingual text, and artwork tailored to your destination market.",
    },
  ],
  manufacturingSteps: [
    {
      step: "01",
      title: "Raw Material Procurement",
      description: "Sourced directly from trusted farmers and certified mills, inspected for freshness, purity, and moisture content.",
    },
    {
      step: "02",
      title: "Cleaning & Foreign Matter Removal",
      description: "Advanced pre-cleaning machines remove dust, straw, stones, husk, and other natural impurities.",
    },
    {
      step: "03",
      title: "Grading & Sorting",
      description: "Rice is graded by grain length, breadth, colour, and overall quality for consistency in domestic and export markets.",
    },
    {
      step: "04",
      title: "Destoning",
      description: "High-performance specific-gravity destoning machines ensure complete elimination of stones, sand, and heavy impurities.",
    },
    {
      step: "05",
      title: "Colour Sorting",
      description: "Advanced optical colour sorting (Sortex) technology eliminates discoloured, chalky, and damaged grains for a uniform appearance.",
    },
    {
      step: "06",
      title: "Polishing (Optional)",
      description: "Gentle polishing enhances natural grain shine while preserving nutritional integrity, as per buyer specifications.",
    },
    {
      step: "07",
      title: "Quality Inspection & Testing",
      description: "In-house lab tests every batch for moisture percentage, purity levels, broken ratio, and foreign matter before approval.",
    },
    {
      step: "08",
      title: "Hygienic Packaging",
      description: "Food-grade, moisture-resistant packaging preserves freshness and shelf life; OEM and private-label options applied.",
    },
    {
      step: "09",
      title: "Moisture-Controlled Storage",
      description: "Finished goods are stored in clean, well-ventilated, pest-controlled warehouses following FIFO inventory management.",
    },
    {
      step: "10",
      title: "Dispatch & Container Loading",
      description: "Hygienically loaded into export containers and dispatched through efficient logistics networks for on-time port delivery.",
    },
  ],
  infrastructure: {
    processingFacility: [
      "Modern and hygienically maintained processing facility",
      "Cleaning, grading and destoning systems",
      "Advanced optical colour sorting (Sortex) technology",
      "Automatic and semi-automatic packaging machines",
      "Accurate weighing, filling and vacuum/bulk packing options",
    ],
    warehousing: [
      "Spacious, clean and well-ventilated storage areas",
      "Moisture-controlled storage where required",
      "FIFO (First In, First Out) inventory management",
      "Pest control and sanitary maintenance protocols",
    ],
    laboratory: [
      "In-house quality testing for moisture, purity and foreign matter",
      "Batch-wise quality verification and sample retention",
      "Compliance testing for international food safety standards",
    ],
  },
  industriesServed: [
    {
      title: "Importers",
      description: "Reliable bulk supply of export-quality rice with complete international trade documentation and compliance.",
    },
    {
      title: "Exporters",
      description: "Trusted sourcing partner for high-grade rice with customized packaging and competitive pricing.",
    },
    {
      title: "Wholesalers & Distributors",
      description: "Consistent bulk supply, uniform grain quality, and dependable scheduled delivery for wholesale distribution networks.",
    },
    {
      title: "Retail Chains & Supermarkets",
      description: "Consumer-ready packaging, barcode labeling, and private-label OEM solutions ready for supermarket shelves.",
    },
    {
      title: "Food Manufacturers",
      description: "High-quality rice for food blends, ready-to-eat products, puffed rice, flour milling, and food processing industries.",
    },
    {
      title: "Hotels & Restaurants",
      description: "Fresh premium aromatic rice with superior elongation and non-sticky texture for commercial kitchens and hospitality.",
    },
    {
      title: "Government Supply",
      description: "Supplying quality food grains for government procurement and institutional supply in accordance with applicable tender requirements.",
    },
  ],
  sustainability: {
    intro:
      "At Harshika Overseas, we believe that sustainable business practices are essential for delivering high-quality Basmati and Non-Basmati Rice products while protecting the environment and supporting farming communities.",
    farmerPartnerships: [
      "Long-term relationships with trusted farmers and local mills",
      "Direct procurement and fair, transparent sourcing practices",
      "Support for quality-focused agricultural cultivation and sustainable grain handling",
    ],
    ecoFriendlyPackaging: [
      "Recyclable and food-grade packaging materials where applicable",
      "Reduced plastic usage through optimized packaging solutions",
      "Efficient processing and modern milling to minimize product loss and organic waste",
    ],
  },
};
