import { notFound } from "next/navigation";
import { BLOG_POSTS, BlogPost } from "@/lib/constants/blog";
import { COMPANY_DATA } from "@/lib/constants/company";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, Send, Sparkles } from "lucide-react";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return { title: "Article Not Found | Harshika Overseas" };

  return {
    title: `${post.title} | ${COMPANY_DATA.brandName}`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${COMPANY_DATA.brandName}`,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <main className="flex-1 py-12 sm:py-16">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Back Link */}
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#141e0c] hover:text-[#a67c1c] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Articles</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#141e0c] text-[#fcf5e5] border border-[#cda110]/40">
                {post.category}
              </span>
              <div className="flex items-center gap-2 text-xs text-[#6c7d62]">
                <Calendar className="w-3.5 h-3.5 text-[#a67c1c]" />
                <span>{post.date}</span>
                <span>•</span>
                <Clock className="w-3.5 h-3.5 text-[#a67c1c]" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#141e0c] tracking-tight leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-[#48624a] leading-relaxed font-light">
              {post.excerpt}
            </p>
          </header>

          {/* Featured Image */}
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-lg border border-[#e2dbc9] bg-[#ebe4d5]">
            <SafeImage
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Body Content */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e2dbc9] shadow-sm space-y-6 text-[#2c3f16] text-sm sm:text-base leading-relaxed">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="mt-8 pt-8 border-t border-[#e2dbc9] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-serif-display font-bold text-[#141e0c] text-base">
                  Have inquiries regarding this grain grade?
                </h4>
                <p className="text-xs text-[#6c7d62]">
                  Reach out to Harshika Overseas for container quotation and specs.
                </p>
              </div>
              <Link
                href="/inquire"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] text-xs font-bold shadow-md transition-all whitespace-nowrap"
              >
                <span>Request Quote</span>
                <Send className="w-3.5 h-3.5 text-[#cda110]" />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
