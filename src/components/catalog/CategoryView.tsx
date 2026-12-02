import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SoppecMark } from "@/components/catalog/SoppecMark";
import { EstimateNotice } from "@/components/catalog/EstimateNotice";
import { ButtonLink } from "@/components/ButtonLink";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { categoryById, productsInCategory, type CategoryId } from "@/lib/catalog";

const soppecCategories = new Set<CategoryId>(["construction", "forestry", "line", "colours", "accessories"]);

export function CategoryView({ categoryId }: { categoryId: CategoryId }) {
  const category = categoryById(categoryId);
  const items = productsInCategory(categoryId);
  return (
    <>
      <Section className="pb-6">
        <Container>
          <Eyebrow>{category.navLabel}</Eyebrow>
          <Heading as="h1" className="mt-3">
            {category.title}
          </Heading>
          {soppecCategories.has(categoryId) ? (
            <div className="mt-6">
              <SoppecMark />
              <p className="mt-3 max-w-2xl text-sm text-ink-3">
                SOPPEC&apos;s 2027 cans are black, with a circled-S mark. The line is &quot;Your peace of mind.&quot;
              </p>
            </div>
          ) : null}
          <Prose className="mt-6">
            <p>{category.summary}</p>
            {categoryId === "construction" ? (
              <p>
                Marking aerosols are packed 12 cans to a case and 76 cases to a pallet (912 cans).
                Fluo TP and Pro Marker share one price range, so their cans add together.{" "}
                <Link href="/where-to-buy-soppec-marking-paint-winnipeg" className="font-semibold text-brand">
                  Where to buy SOPPEC marking paint in Winnipeg
                </Link>
                .
              </p>
            ) : null}
            {categoryId === "colours" ? (
              <p>
                RAL Premium and Galva are packed 6 cans to a case and 168 cases to a pallet (1,008 cans).
                Primer 500 ml has no SKU, and its case size is not on the list, so you choose the price tier.
              </p>
            ) : null}
            {categoryId === "forestry" || categoryId === "line" ? (
              <p>These aerosols are packed 12 cans to a case and 76 cases to a pallet (912 cans).</p>
            ) : null}
          </Prose>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/order">Build an order</ButtonLink>
            <ButtonLink href="/shop" variant="outline">
              All categories
            </ButtonLink>
          </div>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div className="mt-8">
            <EstimateNotice />
          </div>
        </Container>
      </Section>
    </>
  );
}
