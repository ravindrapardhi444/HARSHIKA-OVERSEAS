import { MetadataRoute } from "next";
import { PRODUCTS_DATA } from "@/lib/constants/products";
import { BLOG_POSTS } from "@/lib/constants/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://harshikaoverseas.com";

  const primaryRoutes = [
    "",
    "/products",
    "/about",
    "/blog",
    "/company-profile",
    "/contact",
    "/inquire",
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/products" || route === "/inquire" ? 0.9 : 0.8,
  }));

  const productRoutes = PRODUCTS_DATA.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogRoutes = BLOG_POSTS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...primaryRoutes, ...productRoutes, ...blogRoutes];
}
