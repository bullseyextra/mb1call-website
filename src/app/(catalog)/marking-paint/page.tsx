import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("construction");

export const metadata: Metadata = pageMeta({
  title: "SOPPEC construction and utility marking paint",
  description:
    "SOPPEC Fluo TP, Pro Marker, Fluo TP Hydro, Ideal Spray, S-Mark, Mark & Go, and Protect Mark. 2027 suggested resale estimates from MB1Call in Winnipeg.",
  path: category.href,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function MarkingPaintPage() {
  return <CategoryView categoryId="construction" />;
}
