import type { Metadata } from "next";
import { media, site } from "@/lib/site";

export const defaultTitle = {
  default: `${site.shortName} | Marking paint, pin flags & survey stakes`,
  template: `%s | ${site.shortName}`,
};

export const defaultOgImage = {
  url: media.logo,
  width: 1200,
  height: 568,
  alt: "MB1Call marking supplies logo with Soppec paint cans",
};

export type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  index?: boolean;
};

export function canonicalUrl(path: string) {
  if (path === "/") return site.url;
  return new URL(path, site.url).toString();
}

export function pageMeta({
  title,
  description,
  path,
  image,
  index = true,
}: PageMetaInput): Metadata {
  const url = canonicalUrl(path);
  const ogImage = image
    ? [
        {
          url: image.url,
          alt: image.alt,
          width: image.width ?? 1200,
          height: image.height ?? 630,
        },
      ]
    : [defaultOgImage];
  const brandedTitle = `${title} | ${site.shortName}`;

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: brandedTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_CA",
      images: ogImage,
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [
        {
          url: ogImage[0].url,
          alt: ogImage[0].alt,
          width: ogImage[0].width,
          height: ogImage[0].height,
        },
      ],
    },
  };
}

export const pageSeo = {
  home: {
    title: "Marking paint, pin flags & survey stakes",
    description:
      "Winnipeg marking supplies for contractors, surveyors, and utility crews. SOPPEC paint, pin flags, and survey stakes. Build a rough order estimate—no online payment.",
    path: "/",
    image: defaultOgImage,
  },
  shop: {
    title: "Shop marking supplies",
    description:
      "The 2027 SOPPEC catalog plus pin flags and survey stakes. Browse lines, then build a rough order estimate. No online payment.",
    path: "/shop",
    image: {
      url: media.allCans,
      alt: "Soppec marking paint cans stocked by MB1Call",
    },
  },
  markingPaint: {
    title: "Soppec marking paint",
    description:
      "SOPPEC construction and utility marking paint for 2027: Fluo TP, Pro Marker, Hydro, Ideal Spray, S-Mark, Mark & Go, and Protect Mark. Estimates from MB1Call in Winnipeg.",
    path: "/marking-paint",
    image: {
      url: media.allCans,
      alt: "Soppec Fluo TP, Pro Marker, and Ideal Spray cans",
    },
  },
  whereToBuySoppec: {
    title: "Where to Buy Soppec Marking Paint in Winnipeg",
    description:
      "Buy SOPPEC marking paint from a Winnipeg supplier. The 2027 catalog, case and pallet estimates, shipped across Canada.",
    path: "/where-to-buy-soppec-marking-paint-winnipeg",
    image: {
      url: media.allCans,
      alt: "Soppec Fluo TP, Pro Marker, and Ideal Spray cans",
    },
  },
  pinFlags: {
    title: "Pin flags for professional marking",
    description:
      "Responsibly sourced pin flags in six colours. 21-inch stake with a 4 × 5-inch flag, bundles of 100, from MB1Call in Winnipeg.",
    path: "/pin-flags",
    image: {
      url: media.flagOrange,
      alt: "Orange survey pin flag",
    },
  },
  surveyStakes: {
    title: "Wooden survey stakes",
    description:
      "Wooden lath survey stakes in 24-inch and 48-inch lengths, bundles of 50. Only the 48-inch size is pink-dipped; the 24-inch size is unpainted. From MB1Call in Winnipeg.",
    path: "/survey-stakes",
    image: {
      url: media.stakesSelection,
      alt: "Wooden survey stakes with pink-dipped ends",
    },
  },
  about: {
    title: "About MB1Call",
    description:
      "A no-nonsense Winnipeg crew supplying Soppec marking paint, pin flags, and survey stakes. Safe, sustainable, superior marking supplies without the corporate markup.",
    path: "/about",
    image: defaultOgImage,
  },
  contact: {
    title: "Contact or order",
    description: `Call ${site.phoneDisplay}, email ${site.email}, or send an order estimate. MB1Call, 7 Valde Avenue, Winnipeg. Monday–Friday, 8am–4pm.`,
    path: "/contact",
    image: defaultOgImage,
  },
  privacy: {
    title: "Privacy policy",
    description: `How ${site.legalName} collects and uses personal information through mb1call.ca.`,
    path: "/privacy",
  },
  priceList: {
    title: "Price list",
    description:
      "SOPPEC 2027 suggested resale estimates, plus 2026 retail prices for pin flags, survey stakes, and the duo marking wand. No payment online.",
    path: "/price-list",
  },
} as const satisfies Record<string, PageMetaInput>;
