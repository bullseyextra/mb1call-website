import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("accessories");

export const metadata: Metadata = pageMeta({
  title: "Marking Wands, Spray Handles and Trolley | MB1Call Winnipeg",
  description: category.summary,
  path: category.href,
  exactTitle: true,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function AccessoriesPage() {
  return <CategoryView categoryId="accessories" />;
}
