"use client";

import { Play, Sparkles, CheckCircle2 } from "lucide-react";

export function HomeVideoSection() {
  return (
    <section className="py-20 bg-[#141e0c] text-white overflow-hidden relative border-y border-[#344622]">
      {/* Background Decorative Gradient Blobs */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#cda110]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#2c3f16]/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Supply Chain & Agrarian Operations
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#fcf5e5] tracking-tight">
            From Indian Fields to Global Markets
          </h2>
          <div className="w-20 h-1 bg-[#cda110] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-[#98b5a3] leading-relaxed max-w-2xl mx-auto font-light">
            Explore the journey from sourcing and processing to packaging and international market supply.
          </p>
        </div>

        {/* Video Player Container */}
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#344622] bg-black aspect-video">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/video-poster.webp"
              className="w-full h-full object-cover"
            >
              <source src="/videos/rice-harvesting.webm" type="video/webm" />
              <p className="p-6 text-center text-xs text-[#d8d2c4]">
                Your browser does not support the video tag. Please update your browser to view the video.
              </p>
            </video>
          </div>

          {/* Under-Video Capabilities Strip */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-[#1d2e11]/80 border border-[#344622]">
              <div className="font-serif-display text-lg sm:text-xl font-bold text-[#cda110]">
                Farmgate
              </div>
              <div className="text-[11px] text-[#98b5a3] mt-0.5">
                Authentic Crop Procurement
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1d2e11]/80 border border-[#344622]">
              <div className="font-serif-display text-lg sm:text-xl font-bold text-[#cda110]">
                100% Sortex
              </div>
              <div className="text-[11px] text-[#98b5a3] mt-0.5">
                Optical Color Sorted
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1d2e11]/80 border border-[#344622]">
              <div className="font-serif-display text-lg sm:text-xl font-bold text-[#cda110]">
                Food Grade
              </div>
              <div className="text-[11px] text-[#98b5a3] mt-0.5">
                25kg / 50kg Export Bags
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1d2e11]/80 border border-[#344622]">
              <div className="font-serif-display text-lg sm:text-xl font-bold text-[#cda110]">
                CIF / FOB
              </div>
              <div className="text-[11px] text-[#98b5a3] mt-0.5">
                Containerized Freight
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-[11px] text-[#98b5a3]/70 italic">
              Representative visual footage of agricultural harvesting and grain logistics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
