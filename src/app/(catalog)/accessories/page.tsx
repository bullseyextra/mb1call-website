import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("accessories");

export const metadata: Metadata = pageMeta({
  title: category.title,
  description: category.summary,
  path: category.href,
});

export default function AccessoriesPage() {
  return <CategoryView categoryId="accessories" />;
}
