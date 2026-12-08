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
                Marking aerosols are packed 12 cans to a case. The 2027 retail pallet price starts
                at 76 cases. A mix of different products stays at the single-can price until each
                product reaches a full case.{" "}
                <Link href="/where-to-buy-soppec-marking-paint-winnipeg" className="font-semibold text-brand">
                  Where to buy SOPPEC marking paint in Winnipeg
                </Link>
                .
              </p>
            ) : null}
            {categoryId === "colours" ? (
              <p>
                RAL Premium, Galva Zinc Matte 97%, and Galva Zinc Alu Gloss are 6 cans per case.
                A pallet is 168 cases (1,008 cans). On the 2027 MB1Call retail list, that pallet
                price applies to RAL Premium and Galva Zinc Matte 97%. Primer uses the 12-can case
                columns.
                Five or more pallets: contact MB1Call for special pricing.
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
