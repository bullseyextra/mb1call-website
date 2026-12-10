import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBand } from "@/components/CategoryCard";
import {
  Container,
  Eyebrow,
  Heading,
  Prose,
  Section,
} from "@/components/LayoutBits";
import { pageMeta, pageSeo } from "@/lib/seo";
import { media, site } from "@/lib/site";

export const metadata: Metadata = pageMeta(pageSeo.about);

export default function AboutPage() {
  return (
    <>
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>Winnipeg</Eyebrow>
              <Heading as="h1" className="mt-3">
                About MB1Call
              </Heading>
              <Prose className="mt-6">
                <p>
                  MB1Call is a locally owned and operated business specializing
                  in premium marking supplies at a fair price. Our team has over
                  25 years of experience in the field using these marking
                  supplies day in and day out. We know the importance of having
                  good quality supplies that you can trust to work when you need
                  them.
                </p>
                <p>
                  Our goal is to keep you going in the field with the least
                  amount of resistance possible. From placing the order, to
                  getting the supplies to your field team, we attempt to relieve
                  as many pinch points as we can. This includes offering our
                  supplies at a fair price with extreme emphasis on customer
                  service.
                </p>
                <p>Simple, easy ordering at fair prices. Guaranteed.</p>
              </Prose>
              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Real people", "Real experience", "Real quality"].map(
                  (item) => (
                    <li
                      key={item}
                      className="rounded-2xl bg-brand-soft px-4 py-3 text-center text-sm font-semibold text-brand"
                    >
                      {item}
                    </li>
                  ),
                )}
              </ul>
              <p className="mt-6 font-display text-2xl text-brand">
                {site.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/shop">See our products</ButtonLink>
                <ButtonLink href="/contact" variant="outline">
                  Contact
                </ButtonLink>
              </div>
            </div>
            <div className="relative min-w-0 overflow-hidden bg-paper">
              <div className="pointer-events-none absolute inset-0 grid-texture" />
              <Image
                src={media.heroLogo}
                alt="MB1Call marking supplies logo with 2027 SOPPEC cans: S-Mark, Fluo TP, Pro Marker, and Ideal Spray"
                width={1200}
                height={568}
                className="relative h-auto w-full object-contain"
                priority
              />
            </div>
          </div>
        </Container>
      </Section>
      <CtaBand
        title="Supplies, not services"
        body="MB1Call is the marking-supplies counter. For paint, flags, and stakes, this is the catalog. Call the same Winnipeg number if you already know the desk."
      />
    </>
  );
}
