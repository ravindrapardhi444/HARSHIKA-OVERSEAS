"use client";

import { COMPANY_DATA } from "@/lib/constants/company";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloating() {
  const whatsappUrl = `https://wa.me/${COMPANY_DATA.contact.whatsappRaw}?text=${encodeURIComponent(
    `Hello ${COMPANY_DATA.brandName}, I would like to inquire about Indian Rice export prices and availability.`
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group border-2 border-white/20"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-current text-white animate-pulse" />
      <span className="font-semibold text-sm hidden sm:inline-block pr-1">
        Chat with Export Desk
      </span>
    </a>
  );
}
