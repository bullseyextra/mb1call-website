import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("forestry");

export const metadata: Metadata = pageMeta({
  title: "SOPPEC Forestry Marking Paint | MB1Call Winnipeg",
  description:
    "SOPPEC forestry marking aerosols for trees, logs and lumber: Fluo Marker, Strong Marker, Standard Marker and WLT Marker. Cases and pallets from Winnipeg.",
  path: category.href,
  exactTitle: true,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function ForestryPage() {
  return <CategoryView categoryId="forestry" />;
}
