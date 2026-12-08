import * as XLSX from "xlsx";

export function generateInquiriesExcel(inquiries: any[]): Uint8Array {
  const rows = inquiries.map((item) => ({
    "Inquiry ID": item.inquiryId,
    Date: new Date(item.createdAt).toISOString().split("T")[0],
    "Buyer Name": item.fullName,
    Company: item.companyName,
    Email: item.email,
    Phone: item.phone,
    Country: item.country,
    "Destination Port": item.destinationPort,
    "Business Type": item.businessType,
    "Rice Variety": item.riceVariety,
    "Quantity (MT)": item.quantityMetricTons,
    Incoterm: item.incoterm,
    Packaging: item.packagingType,
    "Target Price (USD/MT)": item.targetPricePerTonUSD || "-",
    "Payment Term": item.paymentTermPreference || "-",
    Status: item.status,
    Priority: item.priority,
    Notes: item.notes || "-",
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Inquiries");
  const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
  return new Uint8Array(buffer);
}

export function generateOrdersExcel(orders: any[]): Uint8Array {
  const rows = orders.map((item) => ({
    "Order ID": item.orderId,
    "Inquiry Ref": item.inquiryId || "-",
    "Buyer Name": item.buyerName,
    Company: item.companyName,
    Email: item.email,
    Phone: item.phone,
    Country: item.country,
    "Destination Port": item.destinationPort,
    "Rice Variety": item.riceVariety,
    "Quantity (MT)": item.quantityMetricTons,
    Incoterm: item.incoterm,
    "Price/Ton (USD)": item.pricePerTonUSD,
    "Total Value (USD)": item.totalValueUSD,
    Packaging: item.packagingType,
    "B/L Number": item.blNumber || "-",
    "Shipping Line": item.shippingLine || "-",
    ETD: item.etd || "-",
    ETA: item.eta || "-",
    "Payment Status": item.paymentStatus,
    "Order Status": item.orderStatus,
    Date: new Date(item.createdAt).toISOString().split("T")[0],
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");
  const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
  return new Uint8Array(buffer);
}

export function generateBuyersExcel(buyers: any[]): Uint8Array {
  const rows = buyers.map((item) => ({
    "Buyer ID": item.buyerId,
    Name: item.fullName,
    Company: item.companyName,
    Email: item.email,
    Phone: item.phone,
    Country: item.country,
    "Destination Port": item.destinationPort,
    "Business Type": item.businessType,
    "Preferred Varieties": (item.preferredRiceVarieties || []).join(", "),
    "Total Inquiries": item.totalInquiries,
    "Total Orders": item.totalOrders,
    "Total Volume (MT)": item.totalVolumeMetricTons,
    Tags: (item.tags || []).join(", "),
    Status: item.status,
    "Last Active": new Date(item.updatedAt).toISOString().split("T")[0],
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Buyers");
  const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
  return new Uint8Array(buffer);
}
