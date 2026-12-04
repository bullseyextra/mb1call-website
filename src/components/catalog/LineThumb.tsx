import Image from "next/image";
import { getVariant } from "@/lib/catalog";

export function LineThumb({ variantId }: { variantId: string }) {
  const found = getVariant(variantId);
  const src = found?.variant.image ?? found?.product.image;
  if (!src) {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-10 w-10 shrink-0 rounded-full border border-white/30"
        style={{ backgroundColor: found?.variant.swatch ?? "#3a3f4b" }}
      />
    );
  }
  return (
    <Image
      src={src}
      alt=""
      width={80}
      height={140}
      className="h-14 w-12 shrink-0 object-contain"
    />
  );
}
