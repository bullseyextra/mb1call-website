import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactForm } from "@/components/ContactForm";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { pageMeta, pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta(pageSeo.contact);

export default function ContactPage() {
  return (
    <Section>
      <Container>
        <Eyebrow>Winnipeg desk</Eyebrow>
        <Heading as="h1" className="mt-3">
          Contact MB1Call
        </Heading>
        <Prose className="mt-6">
          <p>
            Call, email or send a note about marking paint, pin flags, survey
            stakes or accessories. If you have a list of products and quantities,
            the order builder is quicker.
          </p>
          <p>
            Questions, colour help or a bulk order: call or email and our team
            will reply. There is no online payment. For an estimate with
            quantities, use the order builder.
          </p>
        </Prose>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/order">Build an order</ButtonLink>
          <ButtonLink href="/shop" variant="outline">
            Product information
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">We are located at</h2>
            <address className="mt-4 space-y-2 not-italic text-ink-3">
              <p>
                <a
                  href={site.mapUrl}
                  className="font-semibold text-ink hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.address.line}
                </a>
              </p>
              <p>Hours: {site.hours.display}</p>
              <p>
                <a href={`tel:${site.phoneTel}`} className="hover:text-brand">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-brand">
                  {site.email}
                </a>
              </p>
            </address>
            <p className="mt-6 max-w-md text-sm text-ink-3">
              Pickup is at this address. Local delivery is available in Winnipeg.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl">Send a quick note</h2>
            <p className="mt-2 text-sm text-muted">
              Opens your email app. For quantities and colours, the order builder
              is clearer.
            </p>
            <div className="mt-4">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
