import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HomeHero } from "@/components/home/HomeHero";
import { TrustCapabilityStrip } from "@/components/home/TrustCapabilityStrip";
import { HomeFeaturedProducts } from "@/components/home/HomeFeaturedProducts";
import { HomeAboutSection } from "@/components/home/HomeAboutSection";
import { HomeVideoSection } from "@/components/home/HomeVideoSection";
import { HomeWhyChooseUs } from "@/components/home/HomeWhyChooseUs";
import { HomeFinalCTA } from "@/components/home/HomeFinalCTA";

export const metadata: Metadata = {
  title: "Harshika Overseas | Indian Rice Exporter & Supplier",
  description:
    "Harshika Overseas supplies export-quality Basmati and Non-Basmati rice from India with flexible packaging and buyer-focused sourcing.",
  openGraph: {
    title: "Harshika Overseas | Indian Rice Exporter & Supplier",
    description:
      "Harshika Overseas supplies export-quality Basmati and Non-Basmati rice from India with flexible packaging and buyer-focused sourcing.",
    url: "https://harshikaoverseas.com",
    siteName: "Harshika Overseas",
    locale: "en_US",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      {/* 1. Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero */}
        <HomeHero />

        {/* 3. Trust / Capability Strip */}
        <TrustCapabilityStrip />

        {/* 4. Featured Products */}
        <HomeFeaturedProducts />

        {/* 5. About Harshika Overseas */}
        <HomeAboutSection />

        {/* 6. Working Video Section */}
        <HomeVideoSection />

        {/* 7. Why Choose Us */}
        <HomeWhyChooseUs />

        {/* 8. Final CTA */}
        <HomeFinalCTA />
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
