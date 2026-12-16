export const site = {
  name: "MB1Call",
  legalName: "MB1Call Inc.",
  shortName: "MB1Call",
  url: "https://mb1call.ca",
  tagline: "Marking paint, pin flags and survey stakes in Winnipeg",
  promise:
    "Authorized SOPPEC paint distributor in Winnipeg. Pin flags and wooden survey stakes too.",
  description:
    "Authorized SOPPEC marking paint distributor in Winnipeg. Pin flags and wooden survey stakes too. Build an order and see an estimate. No online payment.",
  phoneDisplay: "204-777-6590",
  phoneTel: "+12047776590",
  email: "info@mb1call.ca",
  hours: {
    display: "Monday to Friday, 8 am to 4 pm",
    days: "Monday to Friday",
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
    label: "Price list",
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
    title: "Pick up or delivery in Winnipeg",
    body: "Pick up at 7 Valde Avenue, Monday to Friday, 8 am to 4 pm. Local delivery is available in Winnipeg.",
  },
  {
    title: "SOPPEC marking paint",
    body: "We are an authorized SOPPEC distributor. SOPPEC makes the paint and the marking accessories. The pin flags and wooden survey stakes are not SOPPEC products.",
  },
  {
    title: "Flags and stakes on the same order",
    body: "Add ethically sourced pin flags and locally made wooden survey stakes to a paint order. They can share a pallet.",
  },
  {
    title: "Build your estimate online",
    body: "Pick products, colours and quantities and see a pre-tax estimate as you go. Send it to us as an order request. We confirm stock and final prices, then arrange pickup, delivery or shipping. No online payment.",
  },
] as const;
