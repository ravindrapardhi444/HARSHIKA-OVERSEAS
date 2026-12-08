import { connectToDatabase } from "./mongodb";
import { Inquiry, IInquiry } from "./models/Inquiry";
import { Counter } from "./models/Counter";
import { Buyer, IBuyer } from "./models/Buyer";
import { Order, IOrder } from "./models/Order";
import { FollowUp, IFollowUp } from "./models/FollowUp";
import { Settings, ISettings } from "./models/Settings";

// In-memory fallback stores
const memoryInquiries: any[] = [
  {
    inquiryId: "XYZ-2026-0001",
    fullName: "Ahmed Al-Mansoor",
    companyName: "Gulf Foodstuff Trading LLC",
    email: "ahmed@gulffoods.ae",
    phone: "+971 50 123 4567",
    country: "United Arab Emirates",
    destinationPort: "Jebel Ali Port (AEJEA)",
    businessType: "Importer / Wholesaler",
    riceVariety: "1121 White Sella Basmati Rice",
    quantityMetricTons: 100,
    incoterm: "CIF",
    packagingType: "25 kg PP Bags",
    targetPricePerTonUSD: 1100,
    paymentTermPreference: "100% Irrevocable Confirmed L/C at Sight",
    specialInstructions: "Requires SGS inspection and Dubai Municipality pre-clearance documents.",
    status: "Under Review",
    priority: "High",
    notes: "High priority buyer for Ramadan stocking. Requested sample dispatch.",
    createdAt: new Date("2026-03-01T10:00:00Z"),
    updatedAt: new Date("2026-03-01T10:00:00Z"),
  },
  {
    inquiryId: "XYZ-2026-0002",
    fullName: "Kwame Mensah",
    companyName: "AfriGold Commodities Ltd",
    email: "kwame@afrigold.com",
    phone: "+233 24 987 6543",
    country: "Ghana",
    destinationPort: "Tema Port (GHTEM)",
    businessType: "Food Distributor",
    riceVariety: "IR64 Parboiled Rice (5% Broken)",
    quantityMetricTons: 250,
    incoterm: "CIF",
    packagingType: "50 kg PP Bags",
    targetPricePerTonUSD: 520,
    paymentTermPreference: "30% Advance + 70% against BL scan",
    specialInstructions: "Bilingual English/French printed bags with expiry date coding.",
    status: "Quote Sent",
    priority: "High",
    notes: "Quote sent via email and WhatsApp. Follow up on Tuesday.",
    createdAt: new Date("2026-03-02T14:30:00Z"),
    updatedAt: new Date("2026-03-02T14:30:00Z"),
  },
  {
    inquiryId: "XYZ-2026-0003",
    fullName: "Elena Rostova",
    companyName: "EuroGrain Sp. z o.o.",
    email: "e.rostova@eurograin.eu",
    phone: "+48 22 555 0192",
    country: "Poland",
    destinationPort: "Gdansk Port (PLGDN)",
    businessType: "Supermarket Supplier",
    riceVariety: "IR64 Parboiled Rice (5% Broken)",
    quantityMetricTons: 25,
    incoterm: "CIF",
    packagingType: "10 kg / 25 kg PP Bags",
    targetPricePerTonUSD: 950,
    paymentTermPreference: "Letter of Credit",
    specialInstructions: "Pesticide residue test report according to EU Regulation.",
    status: "New",
    priority: "Medium",
    notes: "Interested in regional specialty aroma rice.",
    createdAt: new Date("2026-03-03T09:15:00Z"),
    updatedAt: new Date("2026-03-03T09:15:00Z"),
  },
];

const memoryBuyers: any[] = [
  {
    buyerId: "BUY-001",
    fullName: "Ahmed Al-Mansoor",
    companyName: "Gulf Foodstuff Trading LLC",
    email: "ahmed@gulffoods.ae",
    phone: "+971 50 123 4567",
    country: "United Arab Emirates",
    destinationPort: "Jebel Ali Port (AEJEA)",
    businessType: "Importer / Wholesaler",
    preferredRiceVarieties: ["1121 White Sella Basmati Rice", "1121 Golden Sella Basmati Rice"],
    totalInquiries: 2,
    totalOrders: 1,
    totalVolumeMetricTons: 100,
    tags: ["UAE", "Middle East", "Basmati", "High Volume"],
    status: "Active",
    notes: "Key commercial partner in Dubai.",
    createdAt: new Date("2026-01-15T08:00:00Z"),
    updatedAt: new Date("2026-03-01T10:00:00Z"),
  },
  {
    buyerId: "BUY-002",
    fullName: "Kwame Mensah",
    companyName: "AfriGold Commodities Ltd",
    email: "kwame@afrigold.com",
    phone: "+233 24 987 6543",
    country: "Ghana",
    destinationPort: "Tema Port (GHTEM)",
    businessType: "Food Distributor",
    preferredRiceVarieties: ["IR64 Parboiled Rice (5% Broken)", "IR64 Raw Rice (5% Broken)"],
    totalInquiries: 3,
    totalOrders: 2,
    totalVolumeMetricTons: 500,
    tags: ["West Africa", "Non-Basmati", "Bulk FCL"],
    status: "Active",
    notes: "Regular 50kg bag importer.",
    createdAt: new Date("2026-01-20T11:00:00Z"),
    updatedAt: new Date("2026-03-02T14:30:00Z"),
  },
];

const memoryOrders: any[] = [
  {
    orderId: "ORD-2026-0001",
    inquiryId: "XYZ-2026-0001",
    buyerName: "Ahmed Al-Mansoor",
    companyName: "Gulf Foodstuff Trading LLC",
    email: "ahmed@gulffoods.ae",
    phone: "+971 50 123 4567",
    country: "United Arab Emirates",
    destinationPort: "Jebel Ali Port (AEJEA)",
    riceVariety: "1121 White Sella Basmati Rice",
    quantityMetricTons: 100,
    incoterm: "CIF",
    pricePerTonUSD: 1120,
    totalValueUSD: 112000,
    packagingType: "25 kg PP Bags",
    containerDetails: "4 x 20ft FCL Containers",
    blNumber: "MSCU-DXB-987123",
    shippingLine: "MSC Mediterranean Shipping",
    etd: "2026-03-15",
    eta: "2026-03-22",
    paymentStatus: "LC Opened",
    orderStatus: "Customs Cleared",
    notes: "Stuffing at factory completed. SGS report clean.",
    createdAt: new Date("2026-02-15T09:00:00Z"),
    updatedAt: new Date("2026-03-01T12:00:00Z"),
  },
  {
    orderId: "ORD-2026-0002",
    inquiryId: "XYZ-2026-0002",
    buyerName: "Kwame Mensah",
    companyName: "AfriGold Commodities Ltd",
    email: "kwame@afrigold.com",
    phone: "+233 24 987 6543",
    country: "Ghana",
    destinationPort: "Tema Port (GHTEM)",
    riceVariety: "IR64 Parboiled Rice (5% Broken)",
    quantityMetricTons: 250,
    incoterm: "CIF",
    pricePerTonUSD: 525,
    totalValueUSD: 131250,
    packagingType: "50 kg PP Bags",
    containerDetails: "10 x 20ft FCL Containers",
    blNumber: "MAEU-TEM-456789",
    shippingLine: "Maersk Line",
    etd: "2026-03-20",
    eta: "2026-04-12",
    paymentStatus: "Advance Paid",
    orderStatus: "Processing & Milling",
    notes: "Milling underway at facility. Bag printing proof approved.",
    createdAt: new Date("2026-02-28T15:00:00Z"),
    updatedAt: new Date("2026-03-02T16:00:00Z"),
  },
];

const memoryFollowUps: any[] = [
  {
    followUpId: "FOL-001",
    inquiryId: "XYZ-2026-0002",
    buyerId: "BUY-002",
    buyerName: "Kwame Mensah",
    companyName: "AfriGold Commodities Ltd",
    scheduledDate: "2026-03-30",
    reminderType: "WhatsApp",
    subject: "Follow up on Tema Port quote & production timeline",
    notes: "Share photos of packaging mockup and Sortex laboratory report.",
    isCompleted: false,
    createdAt: new Date("2026-03-02T16:00:00Z"),
    updatedAt: new Date("2026-03-02T16:00:00Z"),
  },
  {
    followUpId: "FOL-002",
    inquiryId: "XYZ-2026-0003",
    buyerName: "Elena Rostova",
    companyName: "EuroGrain Sp. z o.o.",
    scheduledDate: "2026-03-31",
    reminderType: "Email",
    subject: "Send Chinnor Rice lab COA and EU pesticide compliance sheet",
    notes: "Send updated lab sheet.",
    isCompleted: false,
    createdAt: new Date("2026-03-03T10:00:00Z"),
    updatedAt: new Date("2026-03-03T10:00:00Z"),
  },
];

let memorySettings: any = {
  key: "company_settings",
  brandName: "Harshika Overseas",
  legalCompanyName: "Harshika Overseas Proprietorship",
  email: "harshikaoversas02@gmail.com",
  phone: "+91 7972548961",
  whatsapp: "+91 7972548961",
  officeAddress:
    "Plot No. 30 A, 2nd Floor, Jai Durga Colony, Bhoge Layout, Bhamti, Nagpur, Maharashtra, Pin - 440022, India",
  gstin: "",
  iec: "",
  pan: "",
  fssai: "",
  apeda: "",
  udyam: "UDYAM-MH-20-0353501",
  updatedAt: new Date(),
};

let memoryCounterSequence = 3;

// Atomic Inquiry ID Generator: HO-YYYY-NNNN
export async function generateNextInquiryId(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const db = await connectToDatabase();

  if (db) {
    try {
      const counter = await Counter.findOneAndUpdate(
        { year: currentYear },
        { $inc: { sequence: 1 } },
        { new: true, upsert: true }
      );
      const seqStr = String(counter.sequence).padStart(4, "0");
      return `HO-${currentYear}-${seqStr}`;
    } catch (e) {
      console.warn("Error using MongoDB counter, using fallback:", e);
    }
  }

  memoryCounterSequence += 1;
  const seqStr = String(memoryCounterSequence).padStart(4, "0");
  return `HO-${currentYear}-${seqStr}`;
}

// INQUIRIES STORE
export async function getInquiries(filter: any = {}): Promise<any[]> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const results = await Inquiry.find(filter).sort({ createdAt: -1 }).lean();
      if (results && results.length > 0) return results;
    } catch (e) {
      console.warn("DB find error, returning memory inquiries:", e);
    }
  }
  return [...memoryInquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createInquiry(data: any): Promise<any> {
  const inquiryId = await generateNextInquiryId();
  const newInquiry = {
    ...data,
    inquiryId,
    status: data.status || "New",
    priority: data.priority || "Medium",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const db = await connectToDatabase();
  if (db) {
    try {
      const created = await Inquiry.create(newInquiry);
      // Also upsert buyer
      await upsertBuyerFromInquiry(newInquiry);
      return created.toObject();
    } catch (e) {
      console.warn("DB inquiry create error, saving in memory:", e);
    }
  }

  memoryInquiries.unshift(newInquiry);
  upsertMemoryBuyerFromInquiry(newInquiry);
  return newInquiry;
}

export async function updateInquiry(inquiryId: string, updates: any): Promise<any> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const updated = await Inquiry.findOneAndUpdate(
        { inquiryId },
        { ...updates, updatedAt: new Date() },
        { new: true }
      ).lean();
      if (updated) return updated;
    } catch (e) {
      console.warn("DB inquiry update error:", e);
    }
  }

  const idx = memoryInquiries.findIndex((i) => i.inquiryId === inquiryId);
  if (idx !== -1) {
    memoryInquiries[idx] = { ...memoryInquiries[idx], ...updates, updatedAt: new Date() };
    return memoryInquiries[idx];
  }
  return null;
}

// BUYERS STORE
export async function getBuyers(): Promise<any[]> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const results = await Buyer.find().sort({ updatedAt: -1 }).lean();
      if (results && results.length > 0) return results;
    } catch (e) {
      console.warn("DB buyer find error:", e);
    }
  }
  return [...memoryBuyers].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function createBuyer(data: any): Promise<any> {
  const buyerId = `BUY-${String(Math.floor(100 + Math.random() * 900))}`;
  const newBuyer = {
    ...data,
    buyerId,
    totalInquiries: data.totalInquiries || 1,
    totalOrders: data.totalOrders || 0,
    totalVolumeMetricTons: data.totalVolumeMetricTons || 0,
    tags: data.tags || [],
    status: data.status || "Lead",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const db = await connectToDatabase();
  if (db) {
    try {
      const created = await Buyer.create(newBuyer);
      return created.toObject();
    } catch (e) {
      console.warn("DB buyer create error:", e);
    }
  }

  memoryBuyers.unshift(newBuyer);
  return newBuyer;
}

export async function updateBuyer(buyerId: string, updates: any): Promise<any> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const updated = await Buyer.findOneAndUpdate(
        { buyerId },
        { ...updates, updatedAt: new Date() },
        { new: true }
      ).lean();
      if (updated) return updated;
    } catch (e) {
      console.warn("DB buyer update error:", e);
    }
  }

  const idx = memoryBuyers.findIndex((b) => b.buyerId === buyerId);
  if (idx !== -1) {
    memoryBuyers[idx] = { ...memoryBuyers[idx], ...updates, updatedAt: new Date() };
    return memoryBuyers[idx];
  }
  return null;
}

// ORDERS STORE
export async function getOrders(): Promise<any[]> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const results = await Order.find().sort({ createdAt: -1 }).lean();
      if (results && results.length > 0) return results;
    } catch (e) {
      console.warn("DB order find error:", e);
    }
  }
  return [...memoryOrders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createOrder(data: any): Promise<any> {
  const year = new Date().getFullYear();
  const orderId = `ORD-${year}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  const totalValueUSD = Number(data.quantityMetricTons || 0) * Number(data.pricePerTonUSD || 0);

  const newOrder = {
    ...data,
    orderId,
    totalValueUSD,
    paymentStatus: data.paymentStatus || "Pending",
    orderStatus: data.orderStatus || "Order Confirmed",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const db = await connectToDatabase();
  if (db) {
    try {
      const created = await Order.create(newOrder);
      return created.toObject();
    } catch (e) {
      console.warn("DB order create error:", e);
    }
  }

  memoryOrders.unshift(newOrder);
  return newOrder;
}

export async function updateOrder(orderId: string, updates: any): Promise<any> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const updated = await Order.findOneAndUpdate(
        { orderId },
        { ...updates, updatedAt: new Date() },
        { new: true }
      ).lean();
      if (updated) return updated;
    } catch (e) {
      console.warn("DB order update error:", e);
    }
  }

  const idx = memoryOrders.findIndex((o) => o.orderId === orderId);
  if (idx !== -1) {
    memoryOrders[idx] = { ...memoryOrders[idx], ...updates, updatedAt: new Date() };
    return memoryOrders[idx];
  }
  return null;
}

// FOLLOW UPS STORE
export async function getFollowUps(): Promise<any[]> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const results = await FollowUp.find().sort({ scheduledDate: 1 }).lean();
      if (results && results.length > 0) return results;
    } catch (e) {
      console.warn("DB followup find error:", e);
    }
  }
  return [...memoryFollowUps].sort(
    (a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()
  );
}

export async function createFollowUp(data: any): Promise<any> {
  const followUpId = `FOL-${String(Math.floor(100 + Math.random() * 900))}`;
  const newFollowUp = {
    ...data,
    followUpId,
    isCompleted: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const db = await connectToDatabase();
  if (db) {
    try {
      const created = await FollowUp.create(newFollowUp);
      return created.toObject();
    } catch (e) {
      console.warn("DB followup create error:", e);
    }
  }

  memoryFollowUps.push(newFollowUp);
  return newFollowUp;
}

export async function updateFollowUp(followUpId: string, updates: any): Promise<any> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const updated = await FollowUp.findOneAndUpdate(
        { followUpId },
        { ...updates, updatedAt: new Date() },
        { new: true }
      ).lean();
      if (updated) return updated;
    } catch (e) {
      console.warn("DB followup update error:", e);
    }
  }

  const idx = memoryFollowUps.findIndex((f) => f.followUpId === followUpId);
  if (idx !== -1) {
    memoryFollowUps[idx] = { ...memoryFollowUps[idx], ...updates, updatedAt: new Date() };
    return memoryFollowUps[idx];
  }
  return null;
}

// SETTINGS STORE
export async function getSettings(): Promise<any> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const result = await Settings.findOne({ key: "company_settings" }).lean();
      if (result) return result;
    } catch (e) {
      console.warn("DB settings find error:", e);
    }
  }
  return { ...memorySettings };
}

export async function updateSettings(updates: any): Promise<any> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const updated = await Settings.findOneAndUpdate(
        { key: "company_settings" },
        { ...updates, updatedAt: new Date() },
        { new: true, upsert: true }
      ).lean();
      if (updated) return updated;
    } catch (e) {
      console.warn("DB settings update error:", e);
    }
  }

  memorySettings = { ...memorySettings, ...updates, updatedAt: new Date() };
  return memorySettings;
}

// CRM Helper functions
async function upsertBuyerFromInquiry(inquiry: any) {
  try {
    const existing = await Buyer.findOne({ email: inquiry.email });
    if (existing) {
      existing.totalInquiries += 1;
      if (!existing.preferredRiceVarieties.includes(inquiry.riceVariety)) {
        existing.preferredRiceVarieties.push(inquiry.riceVariety);
      }
      existing.updatedAt = new Date();
      await existing.save();
    } else {
      const buyerId = `BUY-${String(Math.floor(100 + Math.random() * 900))}`;
      await Buyer.create({
        buyerId,
        fullName: inquiry.fullName,
        companyName: inquiry.companyName,
        email: inquiry.email,
        phone: inquiry.phone,
        country: inquiry.country,
        destinationPort: inquiry.destinationPort,
        businessType: inquiry.businessType,
        preferredRiceVarieties: [inquiry.riceVariety],
        totalInquiries: 1,
        totalOrders: 0,
        totalVolumeMetricTons: 0,
        tags: [inquiry.country, inquiry.businessType],
        status: "Lead",
      });
    }
  } catch (e) {
    console.warn("Error auto-upserting buyer:", e);
  }
}

function upsertMemoryBuyerFromInquiry(inquiry: any) {
  const existing = memoryBuyers.find((b) => b.email === inquiry.email);
  if (existing) {
    existing.totalInquiries += 1;
    if (!existing.preferredRiceVarieties.includes(inquiry.riceVariety)) {
      existing.preferredRiceVarieties.push(inquiry.riceVariety);
    }
    existing.updatedAt = new Date();
  } else {
    const buyerId = `BUY-${String(Math.floor(100 + Math.random() * 900))}`;
    memoryBuyers.push({
      buyerId,
      fullName: inquiry.fullName,
      companyName: inquiry.companyName,
      email: inquiry.email,
      phone: inquiry.phone,
      country: inquiry.country,
      destinationPort: inquiry.destinationPort,
      businessType: inquiry.businessType,
      preferredRiceVarieties: [inquiry.riceVariety],
      totalInquiries: 1,
      totalOrders: 0,
      totalVolumeMetricTons: 0,
      tags: [inquiry.country, inquiry.businessType],
      status: "Lead",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
}
