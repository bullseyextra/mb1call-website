import type { Metadata } from "next";
import { OrderStudio } from "@/components/order/OrderStudio";
import { EstimateNotice } from "@/components/catalog/EstimateNotice";
import { RetailPromo } from "@/components/catalog/RetailPromo";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Build an order",
  description:
    "Pick SOPPEC paint, flags, and stakes by category, choose a colour and quantity, and watch a rough pre-tax estimate. No payment.",
  path: "/order",
  index: false,
});

export default function OrderPage() {
  return (
    <Section>
      <Container>
        <Eyebrow>No payment</Eyebrow>
        <Heading as="h1" className="mt-3">
          Build an order
        </Heading>
        <Prose className="mt-5">
          <p>
            Choose a category, then a colour and a quantity. The estimate stays on this page. When
            the list looks right, review it and send it to MB1Call.
          </p>
        </Prose>
        <div className="mt-8">
          <RetailPromo />
        </div>
        <div className="mt-8">
          <OrderStudio />
        </div>
        <div className="mt-8">
          <EstimateNotice />
        </div>
      </Container>
    </Section>
  );
}
