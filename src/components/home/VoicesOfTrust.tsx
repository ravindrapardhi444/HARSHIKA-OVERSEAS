import { Star } from "lucide-react";

export function VoicesOfTrust() {
  const testimonials = [
    {
      name: "Tariq Al-Mansoor",
      role: "Procurement Director",
      location: "Al-Baraka Food Imports, Dubai, UAE",
      quote:
        "Harshika Overseas has been our primary source for 1121 Golden and White Sella Basmati. The grain length elongation of 2.5x and the consistent lack of chalkiness make their shipments superior to any other central Indian mill we tested.",
      stars: 5,
    },
    {
      name: "Aarav Mehta",
      role: "Supply Chain Lead",
      location: "Mahalaxmi Agro Distribution, Mumbai",
      quote:
        "Shipments arrive consistently on schedule and the rice quality remains strictly uniform batch after batch. Their direct port coordination from Nagpur is seamless and dependable.",
      stars: 5,
    },
    {
      name: "Amadou Diallo",
      role: "Managing Director",
      location: "West Africa Grain Import Group, Cotonou, Benin",
      quote:
        "We import multiple 20ft FCL container loads of IR64 Parboiled Rice 5% broken. Harshika Overseas provides authentic Phytosanitary documentation, prompt fumigation reports, and highly competitive CIF quotes.",
      stars: 5,
    },
    {
      name: "Priya Nair",
      role: "Quality Assurance Head",
      location: "Apex Food Service & Hospitality, Delhi",
      quote:
        "The Sortex optical cleanliness and pristine packaging of 1509 Steam Basmati meet our five-star hotel client requirements perfectly. Exceptional customer responsiveness from Mr. Ravindra Pardhi's team.",
      stars: 5,
    },
    {
      name: "Jean-Pierre Laurent",
      role: "Import Coordinator",
      location: "Continental Commodities, Antwerp, Belgium",
      quote:
        "Flawless documentation, full batch traceability, and prompt Bill of Lading delivery. Working with Harshika Overseas gives our European buyers absolute peace of mind regarding compliance.",
      stars: 5,
    },
  ];

  return (
    <section className="py-24 overflow-hidden bg-[#faf8f5] border-y border-[#e2dbc9]/60 relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10 text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
          Verified Importer Relationships
        </span>
        <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#2c3f16] font-bold">
          Voices of Heritage & Trust
        </h2>
        <div className="mt-4 w-20 h-1 bg-[#cda110] mx-auto rounded-full" />
        <p className="mt-4 text-[#48624a] text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Hear from commercial importers, wholesale distributors, and food service leaders who rely on Harshika Overseas for dependable quality and timely container loading.
        </p>
      </div>

      {/* Marquee Track */}
      <div className="relative flex w-full overflow-x-hidden hover-pause">
        <div className="flex gap-6 py-4 pr-6 animate-marquee shrink-0">
          {testimonials.concat(testimonials).map((t, idx) => (
            <article
              key={idx}
              className="w-[360px] sm:w-[420px] rounded-2xl p-7 flex flex-col justify-between shrink-0 shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#2c3f16]"
              style={{
                background: "linear-gradient(160deg, #1d2e11 0%, #141e0c 100%)",
              }}
            >
              <div>
                {/* 5 Stars */}
                <div className="flex gap-1 text-[#cda110] mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-[#cda110]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#fcf5e5] italic text-sm sm:text-base leading-relaxed font-light">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="mt-6 pt-4 border-t border-[#2c3f16] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2c3f16] border border-[#cda110]/50 flex items-center justify-center font-serif-display font-bold text-sm text-[#cda110]">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-serif-display font-bold text-[#fcf5e5] text-sm">
                    {t.name}
                  </h4>
                  <p className="text-xs text-[#98b5a3]">
                    {t.role} • <span className="text-[#cda110]">{t.location}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
