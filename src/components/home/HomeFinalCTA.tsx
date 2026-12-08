import Link from "next/link";
import { COMPANY_DATA } from "@/lib/constants/company";
import { Send, MessageCircle, Sparkles } from "lucide-react";

export function HomeFinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#141e0c] via-[#1d2e11] to-[#141e0c] text-white relative overflow-hidden border-t border-[#344622]">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#cda110]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-widest shadow-md">
          <Sparkles className="w-3.5 h-3.5" />
          Direct Export Inquiries
        </span>

        <h2 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#fcf5e5]">
          Looking for a Reliable Rice Supply Partner?
        </h2>

        <p className="text-base sm:text-lg text-[#98b5a3] max-w-2xl mx-auto leading-relaxed font-light">
          Share your product, quantity and destination requirements with our team.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/inquire"
            className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-base shadow-xl hover:shadow-[0_10px_30px_rgba(205,161,16,0.3)] transition-all hover:scale-105 active:scale-95"
          >
            <span>Inquire Now</span>
            <Send className="w-4 h-4" />
          </Link>

          <a
            href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}?text=${encodeURIComponent("Hello Harshika Overseas, I would like to inquire about containerized rice exports.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1d2e11] hover:bg-[#2c3f16] text-[#fcf5e5] font-semibold text-base border border-[#cda110]/50 transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-[#cda110]" />
            <span>WhatsApp: {COMPANY_DATA.contact.whatsapp}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
