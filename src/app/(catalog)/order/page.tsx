import type { Metadata } from "next";
import { OrderStudio } from "@/components/order/OrderStudio";
import { EstimateNotice } from "@/components/catalog/EstimateNotice";
import { RetailPromo } from "@/components/catalog/RetailPromo";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Build an Order Estimate | MB1Call Winnipeg",
  description:
    "Build an order of SOPPEC marking paint, pin flags and survey stakes. See a pre-tax estimate as you go, then send it as an order request. No online payment.",
  path: "/order",
  exactTitle: true,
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
            Choose a category, then a colour and a quantity. The estimate updates as you go. When
            the list looks right, review it and send it as an order request. We confirm stock and
            final prices, then arrange pickup, delivery or shipping.
          </p>
          <p>
            Order by the can, case or pallet. Pin flags and wooden survey stakes are not SOPPEC
            products. Pickup is at 7 Valde Avenue, Monday to Friday, 8 am to 4 pm. Local delivery
            is available in Winnipeg.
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
