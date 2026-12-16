import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { ColorDots } from "@/components/CategoryCard";
import {
  Container,
  Eyebrow,
  Heading,
  Prose,
  Section,
} from "@/components/LayoutBits";
import { getProduct, products } from "@/lib/catalog";
import { canonicalUrl, pageMeta, pageSeo } from "@/lib/seo";
import { media, site } from "@/lib/site";

const pagePath = pageSeo.whereToBuySoppec.path;
const pageUrl = canonicalUrl(pagePath);
const openingHours = `Mo-Fr ${site.hours.opens}-${site.hours.closes}`;

const linkClass =
  "font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand";

export const metadata: Metadata = pageMeta(pageSeo.whereToBuySoppec);

type FaqSegment = {
  text: string;
  href?: string;
  external?: boolean;
};

type Faq = {
  question: string;
  segments: readonly FaqSegment[];
};

const faqs = [
  {
    question: "Where can I buy SOPPEC marking paint in Winnipeg?",
    segments: [
      {
        text: `${site.name} sells SOPPEC marking paint from ${site.address.street}, ${site.address.city}, ${site.address.region} (${site.phoneDisplay}). We are open Monday to Friday, 8 am to 4 pm. You can send us a note, call, or email ${site.email}.`,
      },
    ],
  },
  {
    question: "Is SOPPEC Fluo TP still available in Canada?",
    segments: [
      {
        text: "Yes. MB1Call stocks SOPPEC Fluo TP in all seven colours: pink, red, orange, yellow, green, blue and violet. You can order it now.",
      },
    ],
  },
  {
    question: "Can I pick up my order in Winnipeg?",
    segments: [
      {
        text: `Yes, you can pick up at ${site.address.street}, Monday to Friday, 8 am to 4 pm. Stock is available right away when you pick up.`,
      },
    ],
  },
  {
    question: "Do you deliver across Manitoba and Canada?",
    segments: [
      {
        text: "Local delivery is available in Winnipeg. Outside Winnipeg, pallet orders ship across Canada in about two weeks, and pallets to major Canadian cities ship free in 2027.",
      },
    ],
  },
  {
    question: "How many cans are in a case?",
    segments: [
      {
        text: "On the 2027 MB1Call retail list, marking aerosols are 12 cans per case and the pallet price starts at 76 cases. RAL Premium and Galva Zinc Matte 97% are 6 cans per case, and a pallet is 168 cases (1,008 cans). Galva Zinc Alu Gloss is the same 6-can case and 168-case pallet. Five or more pallets: contact MB1Call for special pricing.",
      },
    ],
  },
  {
    question: "Can I mix colours or lines on a pallet?",
    segments: [
      {
        text: "Yes, pallets may contain multiple SKUs. You can combine colours and lines, and add pin flags or survey stakes.",
      },
    ],
  },
  {
    question: "How do I get pricing or an estimate?",
    segments: [
      {
        text: "Paint estimates use 2027 MB1Call prices, with breaks for a single can, a case, 10 or more cases, a pallet, 5 or more pallets, and 10 or more pallets. See the ",
      },
      { text: "price list", href: "/price-list" },
      {
        text: " or ",
      },
      { text: "build an order", href: "/order" },
      { text: ". Shipping and taxes are extra. We confirm stock and final prices before anything ships." },
    ],
  },
  {
    question: "Is MB1Call an authorized SOPPEC distributor?",
    segments: [
      {
        text: "Yes, MB1Call has been an authorized SOPPEC distributor since 2024. You can buy SOPPEC marking paint directly from us in Winnipeg or have it shipped across Canada.",
      },
    ],
  },
] as const satisfies readonly Faq[];

function faqAnswerText(faq: Faq) {
  return faq.segments.map((segment) => segment.text).join("");
}

const carriedLines = [
  {
    slug: "fluo-tp",
    body: "Fluo TP is SOPPEC's fluorescent inverted marking paint. It comes in seven colours: pink, red, orange, yellow, green, blue and violet. The manufacturer sheet rates it for use down to −20°C. You can order by the can or the case for a single crew, or by the pallet for a full season.",
  },
  {
    slug: "pro-marker",
    body: "Pro Marker comes in red, yellow, white, black and grey.",
  },
  {
    slug: "ideal-spray",
    body: "Ideal Spray comes in pink, red, orange, yellow, green, blue, and white, and sprays in any position.",
  },
] as const;

function paintLine(slug: (typeof carriedLines)[number]["slug"]) {
  const line = getProduct(slug);
  if (!line?.image) {
    throw new Error(`Unknown paint line: ${slug}`);
  }
  return { ...line, image: line.image };
}

const catalogItems = products
  .filter((product) => product.inSoppecList || product.category === "flags" || product.category === "stakes")
  .map((product) => ({
    name: product.brand === "SOPPEC" ? `SOPPEC ${product.name}` : product.name,
    description: product.summary,
  }));

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Marking paint", path: "/marking-paint" },
  {
    name: "Where to Buy SOPPEC Marking Paint in Winnipeg and Manitoba",
    path: pagePath,
  },
] as const;

const fulfillment = [
  {
    title: "In-store pickup",
    body: `Pick up at ${site.address.street}, ${site.address.city}, Monday to Friday, 8 am to 4 pm. Stock is available right away when you pick up.`,
  },
  {
    title: "Local delivery",
    body: "Local delivery is available in Winnipeg.",
  },
  {
    title: "Pallet shipping across Canada",
    body: "Pallet orders ship across Canada in about two weeks. Pallets to major Canadian cities ship free in 2027. For other destinations and orders, shipping depends on order size and is confirmed with your estimate.",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": `${pageUrl}#store`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      telephone: site.phoneTel,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postal,
        addressCountry: "CA",
      },
      openingHours,
      areaServed: {
        "@type": "Country",
        name: site.address.country,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SOPPEC marking paint",
        itemListElement: catalogItems.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: item.name,
            description: item.description,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faqAnswerText(faq),
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: canonicalUrl(crumb.path),
      })),
    },
  ],
};

function TextLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        className={linkClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={linkClass}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

function FaqAnswer({ faq }: { faq: Faq }) {
  return (
    <>
      {faq.segments.map((segment) =>
        segment.href ? (
          <TextLink
            key={`${faq.question}-${segment.text}`}
            href={segment.href}
            external={segment.external}
          >
            {segment.text}
          </TextLink>
        ) : (
          <span key={`${faq.question}-${segment.text}`}>{segment.text}</span>
        ),
      )}
    </>
  );
}

function OrderActions({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/order">Build an order estimate</ButtonLink>
      <ButtonLink
        href={`tel:${site.phoneTel}`}
        variant={onDark ? "ghost" : "outline"}
        external
      >
        Call the Winnipeg desk {site.phoneDisplay}
      </ButtonLink>
      <ButtonLink href="/price-list" variant={onDark ? "ghost" : "outline"}>
        See prices
      </ButtonLink>
    </div>
  );
}

export default function WhereToBuySoppecPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Section className="pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumbs.map((crumb, index) => {
                const last = index === crumbs.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden="true">/</span> : null}
                    {last ? (
                      <span className="text-ink" aria-current="page">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link href={crumb.path} className="hover:text-brand">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Eyebrow>Winnipeg supplier</Eyebrow>
              <Heading as="h1" className="mt-3 text-balance">
                Where to Buy SOPPEC Marking Paint in Winnipeg and Manitoba
              </Heading>
              <Prose className="mt-6">
                <p>
                  {site.name} is an authorized SOPPEC distributor at{" "}
                  {site.address.street}, {site.address.city}, {site.address.region}{" "}
                  {site.address.postal}. We have been an authorized SOPPEC
                  distributor since 2024.
                </p>
                <p>
                  To order, send an order request, call {site.phoneDisplay} or email{" "}
                  {site.email}, Monday to Friday, 8 am to 4 pm. You can pick up, get
                  local delivery in Winnipeg or have it shipped across Canada.
                </p>
                <p>
                  We keep plenty of inventory in every colour we carry. You can
                  order by the can, case or pallet.
                </p>
              </Prose>
              <div className="mt-8">
                <OrderActions />
              </div>
            </div>
            <div className="rounded-3xl bg-cream p-8 ring-1 ring-line card-shadow">
              <Image
                src={media.allCans}
                alt="SOPPEC Fluo TP, Pro Marker, Ideal Spray and related cans"
                width={800}
                height={800}
                className="mx-auto h-auto w-full max-w-md object-contain"
                priority
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-paper-2">
        <Container>
          <Eyebrow>SOPPEC</Eyebrow>
          <Heading className="mt-3">SOPPEC lines we carry</Heading>
          <Prose className="mt-5">
            <p>
              Every can uses SOPPEC&apos;s patented TP safety cap. Full details
              are on our{" "}
              <TextLink href="/marking-paint">marking paint page</TextLink>.
            </p>
          </Prose>
          <ul className="mt-8 grid gap-6 lg:grid-cols-3">
            {carriedLines.map((item) => {
              const line = paintLine(item.slug);
              return (
                <li
                  key={line.slug}
                  className="flex flex-col rounded-3xl bg-cream p-6 ring-1 ring-line card-shadow"
                >
                  <Image
                    src={line.image}
                    alt={line.imageAlt ?? line.name}
                    width={600}
                    height={900}
                    className="mx-auto h-40 w-auto object-contain"
                  />
                  <h3 className="mt-4 font-display text-2xl">{line.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-3">
                    {item.body}
                  </p>
                  <div className="mt-4">
                    <ColorDots colors={line.variants.map((variant) => variant.name)} />
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 rounded-3xl bg-cream p-6 ring-1 ring-line">
            <h3 className="font-display text-2xl">The rest of the 2027 list</h3>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink-3">
              Forestry, line marking, RAL and Galva colours, primer, and accessories are in the
              catalog, with their own pages. Pin flags and survey stakes are on the 2027 price
              list. Pin flags and survey stakes are not SOPPEC products.
            </p>
            <ul className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
              <li><TextLink href="/forestry">Forestry</TextLink></li>
              <li><TextLink href="/line-marking">Line marking</TextLink></li>
              <li><TextLink href="/colours">Coatings & Primers</TextLink></li>
              <li><TextLink href="/accessories">Accessories</TextLink></li>
              <li><TextLink href="/pin-flags">Pin flags</TextLink></li>
              <li><TextLink href="/survey-stakes">Survey stakes</TextLink></li>
            </ul>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-16">
          <div>
            <Heading>Is SOPPEC Fluo TP still available?</Heading>
            <Prose className="mt-5">
              <p>
                Yes. MB1Call stocks SOPPEC Fluo TP in all seven colours and you can
                order it now.
              </p>
            </Prose>
          </div>

          <div>
            <Heading>Buying by the can, case or pallet</Heading>
            <Prose className="mt-5">
              <p>
                SOPPEC marking aerosols are packed 12 cans to a case and 76 cases to a pallet.
                RAL Premium, Galva Zinc Matte 97%, and Galva Zinc Alu Gloss are 6 cans per case. A pallet of those is 168 cases (1,008 cans).
              </p>
              <p>
                You can estimate a single can, a case, or a pallet. Cans in the same range are
                added together, including every colour, and one rate applies to all of them.
                Fluo TP and Pro Marker share a range.
              </p>
              <p>
                The breaks are single can, case, 10 or more cases, pallet, 5 or more pallets, and
                10 or more pallets. Paint estimates use 2027 MB1Call prices. See the{" "}
                <TextLink href="/price-list">price list</TextLink> or open a product.
              </p>
            </Prose>
          </div>

          <div>
            <Heading>Pickup or delivery in Winnipeg and Manitoba</Heading>
            <p className="mt-5 text-[1.05rem] text-ink-3">
              You have three ways to get your paint.
            </p>
            <ul className="mt-6 grid gap-4 lg:grid-cols-3">
              {fulfillment.map((option) => (
                <li
                  key={option.title}
                  className="rounded-3xl bg-cream p-6 ring-1 ring-line"
                >
                  <h3 className="font-display text-2xl">{option.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-3">
                    {option.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Heading>How to order</Heading>
            <Prose className="mt-5">
              <p>There is no payment on this site. Ordering takes three steps.</p>
            </Prose>
            <ol className="mt-6 max-w-3xl list-decimal space-y-4 pl-5 text-ink-3">
              <li>
                <strong className="text-ink">Build your estimate.</strong> Pick the line, colour
                and quantity. The order builder shows a pre-tax estimate as you go.
              </li>
              <li>
                <strong className="text-ink">Send an order request.</strong> Send it from the{" "}
                <TextLink href="/order">order builder</TextLink>, or call{" "}
                <TextLink href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</TextLink> or email{" "}
                <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> with the same
                details.
              </li>
              <li>
                <strong className="text-ink">We confirm.</strong> We check stock, confirm final
                prices and arrange pickup, delivery or shipping. Taxes and shipping are extra
                unless noted. Nothing is paid on this site.
              </li>
            </ol>
            <Prose className="mt-6">
              <p>
                If you have questions before you order, send us a note on our{" "}
                <TextLink href="/contact">contact page</TextLink>.
              </p>
            </Prose>
          </div>
        </Container>
      </Section>

      <Section className="bg-paper-2">
        <Container>
          <Heading>Add flags and stakes to the same order</Heading>
          <Prose className="mt-5">
            <p>
              You can add them to your paint order and they can share a pallet.
              Our pin flags are ethically sourced. Our survey stakes are made by a
              local carpentry shop.
            </p>
            <p>
              <strong className="text-ink">Pin flags</strong> come with a 21-inch
              or 30-inch staff and a 4 × 5-inch flag, in bundles of 100 and cases
              of 10 bundles. See <TextLink href="/pin-flags">pin flags</TextLink>.
            </p>
            <p>
              <strong className="text-ink">Survey stakes</strong> come in
              bundles of 50, in three options: 48&quot; unpainted, 24&quot;
              unpainted and 48&quot; pink-dipped. See{" "}
              <TextLink href="/survey-stakes">survey stakes</TextLink>.
            </p>
          </Prose>
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading>FAQ</Heading>
          <ul className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <li
                key={faq.question}
                className="rounded-3xl bg-cream p-6 ring-1 ring-line"
              >
                <h3 className="font-display text-2xl text-ink">{faq.question}</h3>
                <p className="mt-3 leading-relaxed text-ink-3">
                  <FaqAnswer faq={faq} />
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <section className="bg-night text-white">
        <Container className="py-14">
          <Heading className="text-white">
            Ready to order SOPPEC marking paint?
          </Heading>
          <p className="mt-4 max-w-2xl text-white/75">
            Tell us the line, colours and quantity. Our sales team will confirm
            stock and final prices.
          </p>
          <div className="mt-8">
            <OrderActions onDark />
          </div>
          <address className="mt-10 text-sm not-italic text-white/70">
            {site.legalName}
            {" · "}
            {site.address.line}
            {" · "}
            <a href={`tel:${site.phoneTel}`} className="hover:text-white">
              {site.phoneDisplay}
            </a>
            {" · "}
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
            {" · "}
            <Link href="/" className="hover:text-white">
              mb1call.ca
            </Link>
          </address>
        </Container>
      </section>
    </>
  );
}
