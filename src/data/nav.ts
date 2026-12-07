export const navItems = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/transparency", label: "Transparency" },
  { href: "/trustees", label: "Trustees" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/funded-by", label: "Funded by" },
  { href: "/news", label: "News" },
  { href: "/foreign-donations", label: "Foreign donations" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

/** Shown in the footer on every page. Do not add registration claims here. */
export const formationNotice =
  "Aangan is a trust in formation. It is not yet registered, and it is not collecting donations.";
