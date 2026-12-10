export const site = {
  name: "MB1Call",
  legalName: "MB1Call Inc.",
  shortName: "MB1Call",
  url: "https://mb1call.ca",
  tagline: "Safe · Sustainable · Superior",
  promise:
    "Premium marking supplies at a fair price: SOPPEC marking paint, plus pin flags and survey stakes.",
  description:
    "Locally owned Winnipeg shop for contractors, surveyors, and utility crews. SOPPEC marking paint, plus pin flags and survey stakes. No online payment.",
  phoneDisplay: "204-777-6590",
  phoneTel: "+12047776590",
  email: "info@mb1call.ca",
  hours: {
    display: "Monday–Friday, 8am–4pm",
    days: "Monday through Friday",
    opens: "08:00",
    closes: "16:00",
  },
  address: {
    street: "7 Valde Avenue",
    city: "Winnipeg",
    region: "MB",
    postal: "R2C 2K8",
    country: "Canada",
    line: "7 Valde Avenue, Winnipeg, MB R2C 2K8",
  },
  geo: {
    lat: 49.9112187,
    lng: -97.0028772,
  },
  mapUrl:
    "https://www.openstreetmap.org/?mlat=49.9112187&mlon=-97.0028772#map=16/49.91122/-97.00288",
  soppec: "https://soppec-inc.com/en/",
  priceList: {
    href: "/price-list",
    label: "Price estimates",
  },
} as const;

export const media = {
  logo: "/media/logos/MB1Call-MarkingPaints.png",
  heroLogo: "/media/logos/MB1Call-MarkingPaints-hero.png",
  icon: "/media/logos/MB1Call-ICON.png",
  appleIcon: "/media/logos/apple-touch-icon.png",
  allCans: "/media/paint/all-cans.png",
  fluoTp: "/media/paint/fluo-tp.png",
  proMarkerRed: "/media/paint/pro-marker-red.png",
  proMarkerYellow: "/media/paint/pro-marker-yellow.png",
  proMarkerWhite: "/media/paint/pro-marker-white.png",
  proMarkerGrey: "/media/paint/pro-marker-grey.png",
  proMarkerBlack: "/media/paint/pro-marker-black.png",
  idealSprayPink: "/media/paint/ideal-spray-pink.png",
  idealSprayRed: "/media/paint/ideal-spray-red.png",
  flagOrange: "/media/flags/orange.png",
  flagPink: "/media/flags/pink.png",
  flagRed: "/media/flags/red.png",
  flagYellow: "/media/flags/yellow.png",
  flagGreen: "/media/flags/green.png",
  flagBlue: "/media/flags/blue.png",
  stakes48: "/media/stakes/48-inch.png",
  stakes24: "/media/stakes/24-inch.png",
  stakesSelection: "/media/stakes/selection.png",
} as const;

export const reasons = [
  {
    title: "Locally Owned and Operated",
    body: "We are a locally owned and operated company focused on providing premium marking supplies at a fair price.",
  },
  {
    title: "SOPPEC paint",
    body: "Soppec is the industry leader in advancing marking paint technology to address issues that users typically see when using traditional marking paint brands.",
  },
  {
    title: "Flags and stakes that match the paint",
    body: "Pin flags and survey stakes available in one place. You can mix and match orders to include all of your marking supply needs.",
  },
  {
    title: "See what your order will cost",
    body: "Use our online order builder to see an estimated cost of your order. No hassle, no need to wait on a response. Real-time estimating at your fingertips.",
  },
] as const;
