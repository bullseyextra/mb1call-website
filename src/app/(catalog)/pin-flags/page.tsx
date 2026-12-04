import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("flags");

export const metadata: Metadata = pageMeta({
  title: "Pin flags for professional marking",
  description:
    "21-inch and 30-inch pin flags with a 4 × 5-inch flag. Bundles of 100 and cases of 10 bundles. 2027 retail prices from MB1Call in Winnipeg.",
  path: category.href,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function PinFlagsPage() {
  return <CategoryView categoryId="flags" />;
}
