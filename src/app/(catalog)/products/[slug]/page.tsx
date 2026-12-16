import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToOrder } from "@/components/catalog/AddToOrder";
import { EstimateNotice } from "@/components/catalog/EstimateNotice";
import { PriceTable } from "@/components/catalog/PriceTable";
import { ProductJsonLd } from "@/components/catalog/ProductJsonLd";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { ButtonLink } from "@/components/ButtonLink";
import { Container, Eyebrow, Heading, Section } from "@/components/LayoutBits";
import { categoryById, getProduct, productEyebrow, products, productsInCategory } from "@/lib/catalog";
import { productDocumentTitle, productHeadline, productMetaDescription } from "@/lib/product-seo";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMeta({
    title: productDocumentTitle(product),
    description: productMetaDescription(product),
    path: `/products/${product.slug}`,
    exactTitle: true,
    image: product.image
      ? { url: product.image, alt: product.imageAlt ?? product.name }
      : undefined,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = categoryById(product.category);
  const related = productsInCategory(product.category)
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      <ProductJsonLd product={product} />
      <Section className="pb-8">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap gap-x-2 gap-y-1">
              <li>
                <Link href="/shop" className="hover:text-brand">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={category.href} className="hover:text-brand">
                  {category.navLabel}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink" aria-current="page">
                {product.name}
              </li>
            </ol>
          </nav>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
            <ProductVisual product={product} priority />
            <div>
              <Eyebrow>{productEyebrow(product)}</Eyebrow>
              <Heading as="h1" className="mt-3">
                {productHeadline(product)}
              </Heading>
              <p className="mt-5 text-ink-3">{product.summary}</p>
              {product.slug === "fluo-tp" ? (
                <p className="mt-3 text-ink-3">
                  MB1Call stocks Fluo TP in all seven colours: pink, red, orange, yellow, green, blue
                  and violet.
                </p>
              ) : null}
              {product.badge ? (
                <p className="mt-3 text-sm font-semibold text-brand">{product.badge}</p>
              ) : null}
              <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-3">
                {product.callouts.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-3">{product.packSummary}</p>
              <p className="mt-2 text-sm text-muted">{product.priceNote}</p>
              {product.sheetHref ? (
                <div className="mt-4">
                  <ButtonLink href={product.sheetHref} variant="outline" external>
                    {product.sheetLabel ?? "Product sheet"}
                  </ButtonLink>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>
      <Section className="bg-paper-2 pt-0">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-cream p-5 ring-1 ring-line">
            <h2 className="font-display text-3xl">Estimated price</h2>
            <div className="mt-4">
              <PriceTable product={product} />
            </div>
          </div>
          <AddToOrder slug={product.slug} />
        </Container>
        <Container className="mt-8">
          <EstimateNotice />
        </Container>
      </Section>
      {related.length > 0 ? (
        <Section>
          <Container>
            <h2 className="font-display text-3xl">
              More in{" "}
              {category.id === "construction" ? category.navLabel : category.navLabel.toLowerCase()}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/products/${item.slug}`}
                    className="block rounded-2xl bg-cream px-4 py-3 font-semibold ring-1 ring-line hover:text-brand"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
