export const site = {
  name: "Horizon GRC and Privacy Advisors",
  shortName: "Horizon GRC",
  tagline: "See further. Govern smarter.",
  description:
    "Horizon GRC helps organizations scale trust, reduce risk, and unlock data responsibly through privacy, GRC, and AI governance advisory.",
  url: "https://www.horizon-grc.com",
  email: "advisory@horizon-grc.com",
  hours: {
    weekday: "Monday – Friday, 9:00 AM – 6:00 PM PST",
    weekend: "Saturday and Sunday closed",
  },
  year: 2026,
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/case-studies/", label: "Case Studies" },
  { href: "/us-state-privacy/", label: "State Privacy" },
  { href: "/enforcement-heatmap/", label: "Heatmap" },
  { href: "/contact/", label: "Contact" },
] as const;

export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
