import type { Metadata } from "next";
import { CategoryView } from "@/components/catalog/CategoryView";
import { pageMeta, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMeta(pageSeo.surveyStakes);

export default function SurveyStakesPage() {
  return <CategoryView categoryId="stakes" />;
}
