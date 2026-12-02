import type { Metadata } from "next";
import { OrderBuilder } from "@/components/order/OrderBuilder";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Order estimate",
  description:
    "Build a MB1Call order and see a rough pre-tax product estimate. No payment. MB1Call confirms price, stock, taxes, and shipping. SOPPEC prices effective January 1, 2027.",
  path: "/order",
  index: false,
});

export default function OrderPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Eyebrow>No payment</Eyebrow>
        <Heading as="h1" className="mt-3">
          Order estimate
        </Heading>
        <Prose className="mt-5">
          <p>
            Choose products in the catalog, then review the line list here. The subtotal is a rough
            estimate of product only. MB1Call confirms the final price.
          </p>
        </Prose>
        <div className="mt-8">
          <OrderBuilder />
        </div>
      </Container>
    </Section>
  );
}
