import { canonicalUrl } from "@/lib/seo";
import { lowestUnitCents, singleUnitCents, type Product } from "@/lib/catalog";
import { site } from "@/lib/site";

function dollars(cents: number) {
  return (cents / 100).toFixed(2);
}

export function ProductJsonLd({ product }: { product: Product }) {
  const url = canonicalUrl(`/products/${product.slug}`);
  const high = singleUnitCents(product);
  const low = lowestUnitCents(product);
  const imagePath = product.image ?? product.variants.find((variant) => variant.image)?.image;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.brand === "SOPPEC" ? `SOPPEC ${product.name}` : product.name,
    description: product.summary,
    sku: product.variants.length === 1 ? product.variants[0]?.sku : undefined,
    ...(product.brand === "SOPPEC"
      ? { brand: { "@type": "Brand", name: "SOPPEC" } }
      : {}),
    image: imagePath ? new URL(imagePath, site.url).toString() : undefined,
    url,
    category: product.pricingGroupLabel,
    hasVariant: product.variants.map((variant) => ({
      "@type": "Product",
      name: variant.name === product.name ? product.name : `${product.name}, ${variant.name}`,
      sku: variant.sku,
      color: variant.name,
      image: variant.image ? new URL(variant.image, site.url).toString() : undefined,
    })),
    offers:
      high !== null && low !== null
        ? {
            "@type": "AggregateOffer",
            priceCurrency: "CAD",
            lowPrice: dollars(low),
            highPrice: dollars(high),
            offerCount: product.variants.length,
            priceValidFrom: product.source === "mb1call-2026" ? "2026-06-01" : "2027-01-01",
            url,
            seller: { "@type": "Organization", name: site.name },
          }
        : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
