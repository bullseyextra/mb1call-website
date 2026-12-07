import Image from "next/image";
import type { Product, Variant } from "@/lib/catalog";
import { Swatch } from "@/components/catalog/Swatch";

export function ProductVisual({
  product,
  variant,
  priority = false,
}: {
  product: Product;
  variant?: Variant;
  priority?: boolean;
}) {
  const chosen = variant ?? product.variants[0];
  const image = chosen?.image ?? product.image;
  const alt = chosen?.imageAlt ?? product.imageAlt ?? `${product.brand} ${product.name}`;

  if (!image) {
    return (
      <div className="grid min-h-52 place-items-center rounded-3xl bg-paper-2 p-6">
        <Swatch hex={chosen?.swatch ?? "#3a3f4b"} className="h-32 w-32 border-4" />
      </div>
    );
  }

  return (
    <div className="grid min-h-52 place-items-center rounded-3xl bg-paper-2 p-6">
      <Image
        src={image}
        alt={alt}
        width={640}
        height={800}
        priority={priority}
        className="mx-auto h-64 w-auto max-w-full object-contain"
      />
    </div>
  );
}
