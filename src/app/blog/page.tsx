import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BLOG_POSTS } from "@/lib/constants/blog";
import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, BookOpen, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Rice Export & Industry Insights | Harshika Overseas",
  description:
    "Explore educational guides, market insights, and quality control standards in the Indian rice export industry from Harshika Overseas.",
  openGraph: {
    title: "Rice Export & Industry Insights | Harshika Overseas",
    description:
      "Educational articles and commercial insights on Indian Basmati and Non-Basmati rice processing, packaging, and export trade.",
    url: "https://harshikaoverseas.com/blog",
  },
};

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs items={[{ label: "Blog & Insights" }]} />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-[#141e0c] text-white py-16 sm:py-20 border-b border-[#344622]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-wider mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                Industry Knowledge & Guides
              </span>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#fcf5e5] mb-4">
                Rice Export & Industry Insights
              </h1>
              <p className="text-[#98b5a3] text-sm sm:text-base leading-relaxed font-light">
                Authoritative articles on grain science, optical Sortex milling, international packaging standards, and global maritime trade logistics.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  className="bg-[#fcfbf9] rounded-2xl border border-[#e2dbc9] hover:border-[#cda110] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Featured Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ebe4d5]">
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#141e0c]/90 text-[#fcf5e5] border border-[#cda110]/50 backdrop-blur-md">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-xs text-[#6c7d62] mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#a67c1c]" />
                          {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#a67c1c]" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="font-serif-display text-lg sm:text-xl font-bold text-[#141e0c] group-hover:text-[#2c3f16] transition-colors mb-3 leading-snug">
                        <Link href={`/blog/${post.slug}`} className="hover:underline">
                          {post.title}
                        </Link>
                      </h2>

                      <p className="text-xs sm:text-sm text-[#48624a] line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Read More Footer */}
                  <div className="p-6 pt-0 border-t border-transparent">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#141e0c] hover:text-[#a67c1c] transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#cda110]" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
