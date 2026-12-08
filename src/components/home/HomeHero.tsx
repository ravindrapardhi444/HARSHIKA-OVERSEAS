import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { ArrowRight, Send, Sparkles, ShieldCheck } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#141e0c] text-white">
      {/* Background Photography with Warm Tone and Subtle Depth */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src="/images/hero/hero-rice-export.webp"
          alt="Indian Rice Export and Global Agriculture - Harshika Overseas"
          fill
          priority
          className="object-cover object-center scale-105"
        />
        {/* Luxury Vignette & Deep Forest Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141e0c]/95 via-[#141e0c]/85 to-[#141e0c]/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141e0c] via-transparent to-black/40 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1d2e11]/90 border border-[#cda110]/50 text-[#fcf5e5] text-xs font-semibold backdrop-blur-md shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#cda110]" />
            <span>Direct Sourcing & Port Logistics • Nagpur, India</span>
          </div>

          {/* Master Headline */}
          <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#fcf5e5] leading-[1.1]">
            Premium Indian Rice. <br className="hidden sm:inline" />
            <span className="text-[#e8c85c]">Prepared for Global Markets.</span>
          </h1>

          {/* Master Supporting Text */}
          <p className="text-base sm:text-xl text-[#d8d2c4] leading-relaxed font-light max-w-2xl">
            Harshika Overseas supplies export-quality Basmati and Non-Basmati rice with dependable sourcing, quality-focused processing, flexible packaging and international trade support.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 sm:items-center">
            <Link
              href="/inquire"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-sm sm:text-base shadow-xl hover:shadow-[0_10px_30px_rgba(205,161,16,0.3)] transition-all hover:scale-105 active:scale-95"
            >
              <span>Inquire Now</span>
              <Send className="w-4 h-4" />
            </Link>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1d2e11]/80 hover:bg-[#2c3f16] text-[#fcf5e5] border border-[#cda110]/40 font-semibold text-sm sm:text-base transition-colors backdrop-blur-sm"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4 text-[#cda110]" />
            </Link>
          </div>

          {/* Subtle Key Highlights */}
          <div className="pt-6 border-t border-[#344622]/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#98b5a3]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#cda110]" />
              Government MSME Registered
            </span>
            <span>•</span>
            <span>Optical Sortex Grading</span>
            <span>•</span>
            <span>25kg / 50kg & Private Label OEM</span>
            <span>•</span>
            <span>Containerized Ocean Freight</span>
          </div>
        </div>
      </div>
    </section>
  );
}
