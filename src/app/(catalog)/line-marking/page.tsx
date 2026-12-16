import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { categoryById } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const category = categoryById("line");

export const metadata: Metadata = pageMeta({
  title: "Line Marking Paint | SOPPEC Tracing - Line Tracer | MB1Call",
  description:
    "SOPPEC Tracing - Line Tracer line-marking paint in 500 ml cans for warehouses, sports grounds, cycle paths and parkades. Cases and pallets from Winnipeg.",
  path: category.href,
  exactTitle: true,
  image: category.image
    ? { url: category.image, alt: category.imageAlt ?? category.title }
    : undefined,
});

export default function LineMarkingPage() {
  return <CategoryView categoryId="line" />;
}
