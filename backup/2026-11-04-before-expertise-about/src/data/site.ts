// Site-wide settings, contact details and navigation
import { url } from "../lib/url";

export const SITE = {
  name: "HLPL Group",
  legalName: "Healthline Private Limited",
  tagline: "One Platform. Complete Health. Better Performance.",
  description:
    "Healthline Private Limited (HLPL Group), Bengaluru. Products and technical solutions for agriculture, horticulture, poultry, large animals and aquaculture since 1984.",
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
// TODO: set the real SERICARE website address
export const SERICARE_URL = "https://www.sericare.com/";

export const NAV = [
  { href: "/about/", label: "About HLPL" },
  { href: "/expertise/", label: "Our Expertise" },
  { href: "/solutions/", label: "Solutions" },
  { href: "/products/", label: "Products" },
  { href: "/knowledge-centre/", label: "Knowledge Centre" },
  { href: "/partner/", label: "Partner with us" },
  { href: "/login/", label: "Login" },
  { href: "/contact/", label: "Contact" },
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
