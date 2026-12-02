import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("line");

export const metadata: Metadata = pageMeta({
  title: category.title,
  description: category.summary,
  path: category.href,
});

export default function LineMarkingPage() {
  return <CategoryView categoryId="line" />;
}
