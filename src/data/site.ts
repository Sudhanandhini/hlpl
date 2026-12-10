// Site-wide settings, contact details and navigation
import { url } from "../lib/url";

export const SITE = {
  name: "HLPL",
  legalName: "Healthline Private Limited",
  tagline: "One Platform. Complete Health. Better Performance.",
  description:
    "Healthline Private Limited (HLPL), Bengaluru. Established in 1984, serving agriculture and allied industries through five business divisions: SERICARE sericulture, Agriculture & Horticulture, Poultry, Large Animals, and Aquaculture.",
  foundingYear: 1984,
  phone: "+91 94485 43333",
  phoneHref: "tel:+919448543333",
  email: "cmo@hlplgroup.com",
  locality: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  ogImage: "/images/hero_group.webp",
};

// Sericulture is served by the separate SERICARE website, so this site has no page for it.
export const SERICARE_URL = "https://www.sericare.com/";

// Header menu, in the approved order. Sericulture and Agriculture & Horticulture open the SERICARE website;
// Poultry, Large Animals and Aquaculture open their product range pages.
export type NavItem = { href: string; label: string; external?: boolean };
export const NAV: NavItem[] = [
  { href: "/about/", label: "About HLPL" },
  { href: SERICARE_URL, label: "Sericulture", external: true },
  { href: SERICARE_URL, label: "Agriculture & Horticulture", external: true },
  { href: "/products/poultry/", label: "Poultry" },
  { href: "/products/large-animals/", label: "Large Animals" },
  { href: "/products/aquaculture/", label: "Aquaculture" },
  { href: "/partner/", label: "Partner with us" },
  { href: "/contact/", label: "Contact" },
  { href: "/login/", label: "Login" },
];


type ContactPrefill = { product?: string; area?: string; type?: string };

// link to the contact page with the enquiry form pre-filled
export function contactHref({ product, area, type }: ContactPrefill = {}) {
  const params = new URLSearchParams();
  if (product) params.set("product", product);
  if (area) params.set("area", area);
  if (type) params.set("type", type);
  const query = params.toString();
  return url("/contact/" + (query ? "?" + query : "") + "#enquiry");
}
