import type { Metadata } from "next";
import { CategoryCard, CtaBand } from "@/components/CategoryCard";
import { SoppecMark } from "@/components/catalog/SoppecMark";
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
            SOPPEC paint, plus pin flags &amp; survey stakes
          </Heading>
          <div className="mt-6">
            <SoppecMark />
          </div>
          <Prose className="mt-6">
            <p>
              The full 2027 SOPPEC Canada list is here: construction and utility
              paint, forestry, line marking, RAL premium acrylic paint, Galva
              Zinc cold galvanizing paint, primer, and accessories, plus MB1Call
              pin flags and survey stakes.
            </p>
            <p>
              Prices on paint are SOPPEC&apos;s minimum suggested resale, effective
              January 1, 2027. Build an order to see a real-time estimate.
            </p>
          </Prose>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/order">Build an order</ButtonLink>
            <ButtonLink href="/price-list" variant="outline">
              How pricing works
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
        title="Ready to mark?"
        body="Tell us the product, colour, and quantity. See a real-time estimate. Final prices to be confirmed by our sales team prior to shipping."
      />
    </>
  );
}
