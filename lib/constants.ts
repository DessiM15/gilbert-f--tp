export const SITE_CONFIG = {
  name: "Teacher's Pension",
  description:
    "Expert pension consulting and retirement planning for educators. Maximize your benefits and secure your future.",
  url: "https://tpensions.com",
  phone: "956-685-1166",
  email: "ikfrfrat80@gmail.com",
  agent: {
    name: "Gilbert Fonseca",
    title: "Pension Specialist",
    license: "1209535",
    directPhone: "956-685-1166",
    officePhone: "956-685-1166",
  },
  locations: [],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "For Districts", href: "/districts" },
  { label: "Calculator", href: "/calculator" },
  { label: "Contact", href: "/contact" },
] as const;

export const FORMSPREE_FORM_ID = "YOUR_FORMSPREE_FORM_ID";
