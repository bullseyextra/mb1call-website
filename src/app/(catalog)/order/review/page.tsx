import type { Metadata } from "next";
import Link from "next/link";
import { OrderBuilder } from "@/components/order/OrderBuilder";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Review order estimate",
  description:
    "Review the MB1Call order estimate, then send it. Pre-tax product subtotal only. No payment.",
  path: "/order/review",
  index: false,
});

export default function OrderReviewPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Eyebrow>No payment</Eyebrow>
        <Heading as="h1" className="mt-3">
          Review and send
        </Heading>
        <Prose className="mt-5">
          <p>
            Check the lines, then send the estimate. Final prices to be confirmed by our sales team prior to shipping.{" "}
            <Link href="/order" className="font-semibold text-brand">
              Add more products
            </Link>
            .
          </p>
        </Prose>
        <div className="mt-8">
          <OrderBuilder />
        </div>
      </Container>
    </Section>
  );
}
