import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { canonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/shop", priority: 0.9, changeFrequency: "monthly" },
    { path: "/marking-paint", priority: 0.85, changeFrequency: "monthly" },
    {
      path: "/where-to-buy-soppec-marking-paint-winnipeg",
      priority: 0.84,
      changeFrequency: "monthly",
    },
    { path: "/pin-flags", priority: 0.8, changeFrequency: "monthly" },
    { path: "/survey-stakes", priority: 0.8, changeFrequency: "monthly" },
    { path: "/forestry", priority: 0.8, changeFrequency: "monthly" },
    { path: "/line-marking", priority: 0.8, changeFrequency: "monthly" },
    { path: "/colours", priority: 0.8, changeFrequency: "monthly" },
    { path: "/accessories", priority: 0.75, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/order", priority: 0.8, changeFrequency: "weekly" },
    { path: "/price-list", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/crm-terms", priority: 0.2, changeFrequency: "monthly" },
    { path: "/crm-privacy", priority: 0.2, changeFrequency: "monthly" },
  ];

  for (const product of products) {
    entries.push({
      path: `/products/${product.slug}`,
      priority: 0.7,
      changeFrequency: "monthly",
    });
  }

  return entries.map((entry) => ({
    url: canonicalUrl(entry.path),
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
