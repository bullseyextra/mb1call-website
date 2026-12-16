import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta, pageSeo } from "@/lib/seo";

const category = categoryById("construction");

export const metadata: Metadata = pageMeta({
  ...pageSeo.markingPaint,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function MarkingPaintPage() {
  return <CategoryView categoryId="construction" />;
}
