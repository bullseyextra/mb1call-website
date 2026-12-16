import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { pageMeta, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMeta(pageSeo.pinFlags);

export default function PinFlagsPage() {
  return <CategoryView categoryId="flags" />;
}
