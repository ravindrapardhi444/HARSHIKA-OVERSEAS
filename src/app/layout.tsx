import type { Metadata } from "next";
import "./globals.css";
import { COMPANY_DATA } from "@/lib/constants/company";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";

export const metadata: Metadata = {
  title: {
    default: "Harshika Overseas | Indian Rice Exporter & Supplier",
    template: `%s | ${COMPANY_DATA.brandName}`,
  },
  description:
    "Harshika Overseas supplies export-quality Basmati and Non-Basmati rice from India with dependable sourcing, quality-focused processing, flexible packaging and international trade support.",
  keywords: [
    "Harshika Overseas",
    "Harshika Overseas Nagpur",
    "Ravindra Brijlal Pardhi",
    "Indian rice exporter",
    "Basmati rice export",
    "1121 White Sella Basmati",
    "1121 Golden Sella Basmati",
    "1121 Steam Basmati",
    "1509 White Sella",
    "1509 Golden Sella",
    "1509 Steam Basmati",
    "IR64 Parboiled Rice 5% broken",
    "IR64 Raw Rice",
    "Kali Mooch Heritage Rice",
    "Sona Masoori Rice",
    "Swarna Rice",
    "Rice exporter India",
    "Rice CIF FOB price quotation",
  ],
  authors: [{ name: COMPANY_DATA.brandName }],
  creator: COMPANY_DATA.brandName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://harshikaoverseas.com",
    title: "Harshika Overseas | Indian Rice Exporter & Supplier",
    description:
      "Harshika Overseas supplies export-quality Basmati and Non-Basmati rice from India with flexible packaging and buyer-focused sourcing.",
    siteName: COMPANY_DATA.brandName,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-[#f7f3ec] text-[#2c3f16] flex flex-col selection:bg-[#cda110]/30 selection:text-[#1d2e11]">
        {children}
        <WhatsAppFloating />
      </body>
    </html>
  );
}
