"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Sparkles, CheckCircle2, ShieldCheck, Factory, Ship, Award } from "lucide-react";

export function StoryInMotion() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative bg-[#faf8f5] py-20 overflow-hidden border-b border-[#2c3f16]/10">
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
            Agrarian Mastery & Milling Excellence
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#2c3f16] font-bold">
            Our Story in Motion
          </h2>
          <div className="mt-4 w-20 h-1 bg-[#cda110] mx-auto rounded-full" />
          <p className="mt-4 text-[#48624a] text-sm md:text-base leading-relaxed">
            Witness the disciplined journey behind our export-grade grains — from fertile soil and ethical farmer procurement to automated Sortex color sorting and global port delivery.
          </p>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="relative w-full aspect-video rounded-3xl bg-black overflow-hidden shadow-2xl border-4 border-[#1d2e11]/80 group">
          {/* Background Cinematic Visual */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&q=80&w=1920')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />

          {/* Overlay Info & Play Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white z-10">
            <div className="w-20 h-20 rounded-full bg-[#cda110] text-[#141e0c] flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 hover:bg-[#e8c85c] transition-all mb-6">
              <Play className="w-8 h-8 ml-1 fill-current" />
            </div>

            <span className="px-4 py-1.5 rounded-full bg-[#1d2e11]/90 border border-[#cda110]/50 text-[#cda110] text-xs font-bold uppercase tracking-wider mb-3">
              Harshika Overseas • Export Documentary
            </span>

            <h3 className="font-serif-display text-2xl sm:text-4xl font-bold max-w-xl text-[#fcf5e5] leading-tight">
              Farmgate to Global Ports: The Science of Export Rice
            </h3>

            <p className="text-sm text-[#d8d2c4] max-w-lg mt-3 hidden sm:block">
              Experience our advanced destoning, Sortex optical sorting, lab analysis, and sealed packaging in action.
            </p>
          </div>

          {/* Bottom Floating Stats Bar */}
          <div className="absolute bottom-0 inset-x-0 bg-[#1d2e11]/90 backdrop-blur-md border-t border-[#344622] py-4 px-6 hidden md:grid grid-cols-4 gap-4 text-center z-10">
            <div>
              <div className="font-serif-display text-xl font-bold text-[#cda110]">100%</div>
              <div className="text-[11px] text-[#98b5a3] uppercase font-semibold">Optical Sortex Graded</div>
            </div>
            <div>
              <div className="font-serif-display text-xl font-bold text-[#cda110]">&lt; 12.0%</div>
              <div className="text-[11px] text-[#98b5a3] uppercase font-semibold">Optimum Moisture</div>
            </div>
            <div>
              <div className="font-serif-display text-xl font-bold text-[#cda110]">2.5x</div>
              <div className="text-[11px] text-[#98b5a3] uppercase font-semibold">Cooked Elongation</div>
            </div>
            <div>
              <div className="font-serif-display text-xl font-bold text-[#cda110]">45+</div>
              <div className="text-[11px] text-[#98b5a3] uppercase font-semibold">Global Destinations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
