import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import { EstimateNotice } from "@/components/catalog/EstimateNotice";
import { ButtonLink } from "@/components/ButtonLink";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { categoryById, productsInCategory, type CategoryId } from "@/lib/catalog";

const forestryGuide = [
  "Fluo Marker: fluorescent, for short and medium-term work (trees to fell, thinning, temporary boundaries, logs awaiting sale, lumber inventories). Lasts 1 to 2 years, depending on conditions and surface.",
  "Strong Marker: non-fluorescent, for long-term marks (stand and plot boundaries, trees to leave standing, trails). Lasts 4 to 6 years, depending on conditions and surface.",
  "Standard Marker: non-fluorescent, for temporary timber identification in sawmills and on logs, pallets, wood panels and stencils. Lasts 1 to 2 years, depending on conditions and surface.",
  "WLT Marker: for wet-wood marking on standing timber, sawn lumber, logs, pulpwood and railroad ties. Visibility up to 6 months, depending on conditions and surface.",
];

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
          <Prose className="mt-6">
            {categoryId === "construction" ? (
              <>
                <p>
                  Inverted marking paint is sprayed with the can held head down, so you can mark
                  the ground without bending.
                </p>
                <p>
                  SOPPEC marking aerosols come 12 cans to a case, and pallet pricing starts at 76
                  cases. Colours of the same product count together toward case and pallet prices.
                  Different products in one case are priced per can until each product reaches a
                  full case. Pickup is in Winnipeg and pallets ship across Canada.{" "}
                  <Link
                    href="/where-to-buy-soppec-marking-paint-winnipeg"
                    className="font-semibold text-brand"
                  >
                    See where to buy SOPPEC marking paint in Winnipeg
                  </Link>
                  .
                </p>
              </>
            ) : (
              <p>{category.pageLead ?? category.summary}</p>
            )}
            {categoryId === "colours" ? (
              <p>
                RAL Premium and both Galva Zinc sprays come 6 cans to a case, and a pallet is 168
                cases (1,008 cans). Primer comes 12 cans to a case, and pallet pricing starts at 76
                cases. For 5 or more pallets, contact MB1Call for special pricing.
              </p>
            ) : null}
            {categoryId === "forestry" ? (
              <>
                <p>These aerosols are packed 12 cans to a case and 76 cases to a pallet (912 cans).</p>
                <ul className="list-disc space-y-2 pl-5">
                  {forestryGuide.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {categoryId === "line" ? (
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
          {categoryId === "flags" ? (
            <div className="mt-8 flex flex-col items-start gap-4">
              <p className="text-ink-3">Ordering flags with paint? Build one order for both.</p>
              <ButtonLink href="/order">Build an order</ButtonLink>
            </div>
          ) : null}
          <div className="mt-8">
            <EstimateNotice />
          </div>
        </Container>
      </Section>
    </>
  );
}
