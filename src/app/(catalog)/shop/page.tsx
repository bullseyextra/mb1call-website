import type { Metadata } from "next";
import { CategoryCard, CtaBand } from "@/components/CategoryCard";
import { ButtonLink } from "@/components/ButtonLink";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { categories, productsInCategory } from "@/lib/catalog";
import { pageMeta, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMeta(pageSeo.shop);

export default function ShopPage() {
  return (
    <>
      <Section className="pb-8">
        <Container>
          <Eyebrow>Catalog</Eyebrow>
          <Heading as="h1" className="mt-3">
            SOPPEC paint, plus pin flags and survey stakes
          </Heading>
          <Prose className="mt-6">
            <p>
              SOPPEC marking paint by the case or pallet: construction and utility,
              forestry, line marking, touch-up and zinc coatings, primer and
              accessories. We also carry ethically sourced pin flags and locally
              made wooden survey stakes. They are not SOPPEC products.
            </p>
          </Prose>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/order">Build an order</ButtonLink>
            <ButtonLink href="/price-list" variant="outline">
              See the price list
            </ButtonLink>
          </div>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                href={category.href}
                title={category.navLabel}
                summary={category.summary}
                image={category.image}
                imageAlt={category.imageAlt}
                swatches={[
                  ...new Set(
                    productsInCategory(category.id).flatMap((product) =>
                      product.variants.map((variant) => variant.swatch),
                    ),
                  ),
                ].slice(0, 5)}
              />
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand
        title="Ready to order?"
        body="Pick products, colours and quantities and see an estimate as you go. Send it as an order request and we confirm stock and final prices before anything ships."
      />
    </>
  );
}
