import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("colours");

export const metadata: Metadata = pageMeta({
  title: "SOPPEC Touch-Up Paint, Galva Zinc and Primer | MB1Call Winnipeg",
  description:
    "SOPPEC RAL Premium touch-up paint, Galva zinc cold-galvanizing sprays and 500 ml primer. Cases and pallets from Winnipeg. Build an order estimate online.",
  path: category.href,
  exactTitle: true,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function ColoursPage() {
  return <CategoryView categoryId="colours" />;
}
