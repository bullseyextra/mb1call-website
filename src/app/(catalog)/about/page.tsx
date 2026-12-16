import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBand } from "@/components/CategoryCard";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { pageMeta, pageSeo } from "@/lib/seo";
import { media, site } from "@/lib/site";

export const metadata: Metadata = pageMeta(pageSeo.about);

const facts = [
  "Authorized SOPPEC distributor.",
  "Pickup at 7 Valde Avenue.",
  "Pallets shipped across Canada.",
];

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
                  MB1Call is a locally owned supplier of marking paint, pin flags
                  and wooden survey stakes in Winnipeg. We have been an authorized
                  SOPPEC distributor since 2024. Our team has over 25 years of
                  experience using marking supplies in the field. We sell to
                  contractors, surveyors, utility locators and forestry crews. The
                  paint is SOPPEC. The pin flags are ethically sourced and the
                  survey stakes are made by a local carpentry shop. Neither is a
                  SOPPEC product.
                </p>
                <p>
                  We try to make ordering simple. Build an order online, see an
                  estimate, and send it to us as an order request. We confirm stock
                  and arrange pickup at {site.address.street}, local delivery in
                  Winnipeg, or shipping across Canada.
                </p>
              </Prose>
              <h2 className="mt-8 font-display text-3xl">SOPPEC&apos;s full-use guarantee</h2>
              <Prose className="mt-4">
                <p>
                  SOPPEC guarantees you can use every can in full. The cap does not
                  clog, and paint does not get stuck in the can. Clogged caps and
                  paint left in the can are a common problem with marking paint, and
                  this guarantee covers both.
                </p>
              </Prose>
              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {facts.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl bg-brand-soft px-4 py-3 text-center text-sm font-semibold text-brand"
                  >
                    {item}
                  </li>
                ))}
              </ul>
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
                alt="MB1Call marking supplies logo with 2027 SOPPEC cans: S-Mark, Fluo TP, Pro Marker and Ideal Spray"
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
        title="Need paint, pin flags or survey stakes?"
        body={`Build an order or call ${site.phoneDisplay}, Monday to Friday, 8 am to 4 pm.`}
      />
    </>
  );
}
