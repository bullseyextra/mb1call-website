import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CategoryCard, CtaBand } from "@/components/CategoryCard";
import {
  Container,
  Eyebrow,
  Heading,
  Prose,
  Section,
} from "@/components/LayoutBits";
import { categories, productsInCategory } from "@/lib/catalog";
import { pageMeta, pageSeo } from "@/lib/seo";
import { media, reasons } from "@/lib/site";

export const metadata: Metadata = pageMeta(pageSeo.home);

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-paper text-ink">
        <div className="pointer-events-none absolute inset-0 grid-texture" />
        <Container className="relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <Eyebrow>Winnipeg marking supplies</Eyebrow>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl">
              High quality marking paint, pin flags &amp; survey stakes
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-3">
              We’re an authorized SOPPEC paint distributor in Winnipeg. We also carry
              pin flags and wooden survey stakes, with local pickup and pallets
              shipped across Canada.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/shop">Browse the catalog</ButtonLink>
              <ButtonLink href="/order" variant="ghost">
                Order estimate
              </ButtonLink>
              <ButtonLink href="/price-list" variant="ghost">
                Prices
              </ButtonLink>
            </div>
          </div>
          <div className="min-w-0">
            <Image
              src={media.heroLogo}
              alt="MB1Call marking supplies logo with 2027 SOPPEC cans: S-Mark, Fluo TP, Pro Marker, and Ideal Spray"
              width={1200}
              height={568}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="mb-10 max-w-2xl">
            <Eyebrow>Three ways to mark a site</Eyebrow>
            <Heading className="mt-3">Paint, flags, and stakes</Heading>
            <p className="mt-4 text-ink-3">
              Pick a category, choose a colour and quantity, and see a real-time
              estimate. There is no payment on this site.
            </p>
          </div>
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

      <Section className="bg-paper-2">
        <Container>
          <div className="mb-10 max-w-2xl">
            <Eyebrow>Why MB1Call</Eyebrow>
            <Heading className="mt-3">Why crews call us</Heading>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="rounded-3xl bg-cream p-6 ring-1 ring-line"
              >
                <h3 className="font-display text-2xl text-ink">{reason.title}</h3>
                <p className="mt-2 text-ink-3">{reason.body}</p>
              </article>
            ))}
          </div>
          <Prose className="mt-12">
            <p>
              At MB1Call we supply marking paint and professional marking
              solutions used by contractors, surveyors, and utility teams across
              Canada. The job is simple: clear marks, fair prices, and gear that
              shows up when the crew needs it.
            </p>
            <p>
              Soppec marking paint is quick drying, highly visible, and
              temperature resistant for Canadian weather. Since Soppec paint
              doesn’t freeze, it is well suited for use in our Canadian climate.
              Soppec’s proprietary locking cap and environmentally safe formula
              ensure safe, clean use in the field.
            </p>
            <p>
              We also carry pin flags, survey stakes, and applicators that work
              with the paint. Fast shipping is available nationwide. Final
              prices to be confirmed by our sales team prior to shipping.
            </p>
          </Prose>
        </Container>
      </Section>

      <CtaBand
        title="Need a pallet, a colour, or a wand?"
        body="Call the Winnipeg desk, email us, or send the order form. Our sales team will confirm what’s in stock and how it ships."
      />
    </>
  );
}
