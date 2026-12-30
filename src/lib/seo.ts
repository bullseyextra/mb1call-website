import type { Metadata } from "next";
import { media, site } from "@/lib/site";

export const defaultTitle = {
  default: `${site.shortName} | Marking paint, pin flags and survey stakes`,
  template: `%s | ${site.shortName}`,
};

export const defaultOgImage = {
  url: media.logo,
  width: 1200,
  height: 568,
  alt: "MB1Call marking supplies logo with SOPPEC paint cans",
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
  exactTitle?: boolean;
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
  exactTitle = false,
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
  const brandedTitle = exactTitle ? title : `${title} | ${site.shortName}`;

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
    title: "Marking Paint in Winnipeg | SOPPEC Distributor | MB1Call",
    description:
      "Authorized SOPPEC marking paint distributor in Winnipeg. Pin flags and wooden survey stakes too. Build an order and see an estimate. No online payment.",
    path: "/",
    image: defaultOgImage,
    exactTitle: true,
  },
  shop: {
    title: "Marking Paint, Pin Flags and Survey Stakes | MB1Call Winnipeg",
    description:
      "Browse SOPPEC marking paint, pin flags and wooden survey stakes from MB1Call in Winnipeg. Build an order and see an estimate. No online payment.",
    path: "/shop",
    image: {
      url: media.allCans,
      alt: "SOPPEC marking paint cans stocked by MB1Call",
    },
    exactTitle: true,
  },
  markingPaint: {
    title: "SOPPEC Marking Paint in Winnipeg | Construction and Utility",
    description:
      "SOPPEC inverted marking paint in Winnipeg: Fluo TP, Pro Marker, Ideal Spray, S-Mark, Mark & Go and Protect Mark. By the can, case or pallet.",
    path: "/marking-paint",
    image: {
      url: media.allCans,
      alt: "SOPPEC Fluo TP, Pro Marker and Ideal Spray cans",
    },
    exactTitle: true,
  },
  whereToBuySoppec: {
    title: "Where to Buy SOPPEC Marking Paint in Winnipeg | MB1Call",
    description:
      "MB1Call is an authorized SOPPEC distributor at 7 Valde Avenue, Winnipeg. Pick up, local delivery in Winnipeg, or pallets shipped across Canada. Build an order estimate online.",
    path: "/where-to-buy-soppec-marking-paint-winnipeg",
    image: {
      url: media.allCans,
      alt: "SOPPEC Fluo TP, Pro Marker and Ideal Spray cans",
    },
    exactTitle: true,
  },
  pinFlags: {
    title: "Pin Flags in Winnipeg, by the Bundle or Case | MB1Call",
    description:
      "Pin flags in six colours, 21-inch and 30-inch. Bundles of 100 or cases of 10. Pick up in Winnipeg or ship across Canada.",
    path: "/pin-flags",
    image: {
      url: media.flagOrange,
      alt: "Orange survey pin flag",
    },
    exactTitle: true,
  },
  surveyStakes: {
    title: "Wooden Survey Stakes and Lath in Winnipeg | MB1Call",
    description:
      "Wooden survey stakes (lath) in 24-inch and 48-inch lengths, bundles of 50. Locally made. Pink-dipped 48-inch available. Pick up in Winnipeg or ship across Canada.",
    path: "/survey-stakes",
    image: {
      url: media.stakesSelection,
      alt: "Wooden survey stakes with pink-dipped ends",
    },
    exactTitle: true,
  },
  about: {
    title: "About MB1Call | Winnipeg SOPPEC Distributor",
    description:
      "MB1Call is a locally owned Winnipeg supplier and authorized SOPPEC distributor. Marking paint, pin flags and survey stakes for field crews.",
    path: "/about",
    image: defaultOgImage,
    exactTitle: true,
  },
  contact: {
    title: "Contact MB1Call | Winnipeg Marking Supplies",
    description: `Call ${site.phoneDisplay}, email ${site.email}, or build an order estimate. MB1Call, 7 Valde Avenue, Winnipeg. Monday to Friday, 8 am to 4 pm.`,
    path: "/contact",
    image: defaultOgImage,
    exactTitle: true,
  },
  privacy: {
    title: "Privacy policy",
    description: `How ${site.legalName} collects and uses personal information through mb1call.ca.`,
    path: "/privacy",
  },
  crmTerms: {
    title: "MB1Call CRM terms of use",
    description:
      "End-user license agreement for MB1Call CRM, an internal staff tool used by MB1Call Inc. in Winnipeg. No public access and no fees.",
    path: "/crm-terms",
  },
  crmPrivacy: {
    title: "MB1Call CRM privacy policy",
    description:
      "How MB1Call CRM handles QuickBooks Online data for internal order tracking. Information is never sold or shared.",
    path: "/crm-privacy",
  },
  priceList: {
    title: "2027 Marking Paint, Pin Flag and Survey Stake Prices | MB1Call",
    description:
      "2027 MB1Call prices for SOPPEC marking paint, the duo wand, pin flags and wooden survey stakes. Canadian dollars plus tax. Free pallet shipping to major cities.",
    path: "/price-list",
    exactTitle: true,
  },
} as const satisfies Record<string, PageMetaInput>;
