"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { COMPANY_DATA } from "@/lib/constants/company";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const slides = [
  {
    title: "Artisanal Heritage",
    subtitle: "Sourced with Care, Delivered with Trust",
    description:
      "Harshika Overseas bridges the fertile soil of central and northern India with global culinary excellence. Providing hand-selected Basmati and Non-Basmati rice with lab-verified purity and uniform grain length.",
    bgImage:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1920",
    tag: "Authentic Indian Grains",
  },
  {
    title: "Global Precision Logistics",
    subtitle: "Connecting Nagpur to 45+ International Seaports",
    description:
      "Our export supply chain ensures seamless containerized ocean freight (FCL/LCL), complete phytosanitary certification, fumigation, and custom OEM packaging tailored to global destination requirements.",
    bgImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1920",
    tag: "Ocean & Air Cargo",
  },
  {
    title: "Milling & Purity Excellence",
    subtitle: "Pure • Natural • Nutritious",
    description:
      "Advanced 10-stage processing with state-of-the-art optical Sortex color sorters, specific gravity destoners, and moisture-controlled warehousing maintaining 99% purity across every export shipment.",
    bgImage:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=1920",
    tag: "Optical Sortex Graded",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative min-h-[82vh] lg:min-h-[88vh] overflow-hidden bg-black flex items-center">
      {/* Slides Backgrounds */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out scale-105"
            style={{ backgroundImage: `url('${slide.bgImage}')` }}
          />
          {/* Deep Forest Overlay Gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-[#1d2e11]/80 to-black/50 z-10" />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 py-24 md:px-10 w-full">
        <div className="max-w-3xl space-y-6">
          {/* Credential Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1d2e11]/80 border border-[#cda110]/50 text-[#fcf5e5] text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#cda110]" />
            <span>
              Direct Farmgate to Global Ports • Nagpur, Maharashtra
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-bold text-[#f7f3ec] leading-[1.1] tracking-tight">
            {slides[current].title}
          </h1>

          {/* Subheading */}
          <p className="font-serif-display text-xl sm:text-2xl text-[#cda110] font-medium italic">
            &ldquo;{slides[current].subtitle}&rdquo;
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#d8d2c4] leading-relaxed max-w-2xl font-light">
            {slides[current].description}
          </p>

          {/* Key Specs Pill Row */}
          <div className="flex flex-wrap gap-2.5 pt-2 text-xs font-semibold text-[#fcf5e5]">
            <span className="px-3 py-1.5 rounded-full bg-[#1d2e11]/70 border border-[#344622] backdrop-blur-sm">
              🌾 1121 & 1509 Basmati (8.35mm+)
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#1d2e11]/70 border border-[#344622] backdrop-blur-sm">
              ✨ IR64 Raw & Parboiled (5% Broken)
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#1d2e11]/70 border border-[#344622] backdrop-blur-sm">
              📦 25kg & 50kg PP / BOPP / Jute
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#1d2e11]/70 border border-[#344622] backdrop-blur-sm">
              🚢 CIF / FOB Global Destination Ports
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link
              href="/request-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] px-8 py-4 font-bold text-sm shadow-xl hover:shadow-[0_10px_30px_rgba(205,161,16,0.3)] transition-all hover:scale-105 active:scale-95"
            >
              <span>Request Export Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d2e11]/90 hover:bg-[#2c3f16] border border-[#cda110]/50 text-[#fcf5e5] px-7 py-4 font-semibold text-sm transition-all"
            >
              <span>Explore Rice Portfolio</span>
            </Link>

            <a
              href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}?text=${encodeURIComponent("Hello Mr. Ravindra Pardhi, I am inquiring about rice exports from Harshika Overseas.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2c3f16]/60 hover:bg-[#2c3f16] text-[#cda110] px-6 py-4 font-semibold text-sm border border-[#344622] transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Slide Navigation Controls (NeemSai style) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30">
        <button
          onClick={prevSlide}
          className="rounded-full bg-white/20 p-2.5 hover:bg-white/40 transition text-[#fcf5e5] backdrop-blur-sm"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-3 rounded-full transition-all ${
              idx === current
                ? "w-8 bg-[#cda110] shadow-md"
                : "w-3 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}

        <button
          onClick={nextSlide}
          className="rounded-full bg-white/20 p-2.5 hover:bg-white/40 transition text-[#fcf5e5] backdrop-blur-sm"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
