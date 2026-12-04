export const site = {
  name: "MB1Call",
  legalName: "MB1Call Inc.",
  shortName: "MB1Call",
  url: "https://mb1call.ca",
  tagline: "Safe · Sustainable · Superior",
  promise: "Marking paint, pin flags, and survey stakes—without the corporate markup.",
  description:
    "Winnipeg marking-supplies shop for contractors, surveyors, and utility crews. SOPPEC marking paint, pin flags, and survey stakes. Build an order estimate—no online payment.",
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
    title: "Winnipeg, no-nonsense",
    body: "A local crew that cuts the markup so field teams can buy premium marking supplies without a corporate price tag.",
  },
  {
    title: "SOPPEC paint",
    body: "The 2027 SOPPEC range, in black cans with the circled-S mark. Your peace of mind, with the patented TP safety cap on the lines that use it.",
  },
  {
    title: "Flags and stakes that match the paint",
    body: "Pin flags and wooden survey stakes so a crew can mark a site with one supplier, not three catalogs.",
  },
  {
    title: "An estimate, not a checkout",
    body: "Build an order on the site and see a rough product estimate. There is no payment. MB1Call confirms the price, stock, taxes, and shipping.",
  },
] as const;
