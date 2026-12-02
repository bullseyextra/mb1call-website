import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("stakes");

export const metadata: Metadata = pageMeta({
  title: "Wooden survey stakes",
  description:
    "Wooden survey stakes in 24-inch and 48-inch lengths, bundles of 50. Only the 48-inch size is pink-dipped. 2026 retail prices from MB1Call in Winnipeg.",
  path: category.href,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function SurveyStakesPage() {
  return <CategoryView categoryId="stakes" />;
}
