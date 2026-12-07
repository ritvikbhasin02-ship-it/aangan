/**
 * Page copy. Every line marked TODO_REAL_DATA is a placeholder to be replaced
 * with verified information (see INPUTS_NEEDED.md).
 */

export const home = {
  heroTitle: "Care, passed on.",
  heroSub:
    "A children's welfare trust — funded by two working businesses, so the work doesn't wait for the next donation.",
  ctaPrimary: { label: "How it works", href: "#idea" },
  ctaSecondary: { label: "Get updates", href: "#updates" },
  idea: {
    heading: "The idea",
    body: "Most small charities depend entirely on fundraising. Aangan is funded by a share of two businesses' profits, with every rupee shown.",
  },
  programs: {
    heading: "Programs",
    intro: "These are the areas we plan to focus on. None is running yet.",
  },
  promise: {
    heading: "Our transparency promise",
    body: "We'll publish where every rupee comes from and where it goes. Figures will appear once we're operating, and not before.",
  },
  funded: {
    heading: "Funded by two businesses",
    intro: "Aangan is supported first by businesses rather than by appeals.",
  },
  updates: {
    heading: "Get updates",
    body: "Leave your email and we'll write when there is something real to share. Nothing more.",
  },
};

export const about = {
  title: "About",
  lede: "A children's welfare trust being set up by its founders.",
  body: [
    "Aangan — the love a parent holds for a child — is a children's welfare trust being set up by its founders. Its purpose is simple: steady support for children's education, nutrition, health and safe spaces, funded first by businesses rather than by appeals, and accounted for in the open. We're in formation now; this page will carry our registration details once they're complete.",
  ],
  // TODO_REAL_DATA: founders' story, only if the founders want it published
};

export const programsPage = {
  title: "Programs",
  lede: "Four planned focus areas. Each is marked as planned because none is running yet.",
};

export const transparency = {
  title: "Transparency",
  lede: "Where every rupee comes from, and where it goes.",
  body: "We'll publish where every rupee comes from and where it goes — inflows from the businesses, spend by program, and annual reports. Figures appear here once we're operating.",
  emptyStates: [
    { id: "inflows", title: "Inflows from the businesses", empty: "Reports will appear here." },
    { id: "spend", title: "Spend by program", empty: "Reports will appear here." },
    { id: "annual", title: "Annual reports", empty: "Reports will appear here." },
  ],
};

export const trustees = {
  title: "Trustees",
  lede: "Who is accountable for the trust.",
  body: "Trustees will be named here after registration.",
  // TODO_REAL_DATA: trustee names, roles and short bios — only after the trust deed is signed and registered
};

export const support = {
  title: "Support",
  lede: "How you can help, and when.",
  prelaunchBody:
    "Donations aren't open yet — we'll accept them once the trust is registered. Leave your email and we'll tell you when.",
  // TODO_REAL_DATA: live-mode donation copy, to be written with the CA / NGO lawyer
  liveBody:
    "Donations are enabled in configuration, but the checkout is not built yet. TODO_REAL_DATA: integrate the payment gateway and publish the approved donation terms before using this mode.",
};

export const foreign = {
  title: "Foreign donations",
  lede: "Please read this before sending anything from abroad.",
  body: "We can accept foreign contributions only after FCRA registration and through a designated bank account. This is not enabled yet; please don't send foreign donations until this page says it's open.",
  // TODO_REAL_DATA: FCRA registration number and designated account details, only once granted
};

export const fundedBy = {
  title: "Funded by",
  lede: "Two working businesses stand behind the trust.",
  body: [
    "Aangan is funded first by a share of the profits of two businesses, Zari and Good Dog, rather than by appeals.",
    // TODO_REAL_DATA: the exact arrangement (share, timing, documentation) once agreed in writing
    "The exact arrangement will be documented and published here once it is agreed in writing. We won't state any figure before then.",
  ],
};

export const news = {
  title: "News",
  lede: "Updates as we set things up.",
};

export const contact = {
  title: "Contact",
  lede: "Questions are welcome.",
  withEmail: "You can write to us at the address below. We'll reply as soon as we can.",
  withoutEmail: "Contact details will be published here soon.",
  // TODO_REAL_DATA: postal address and phone, if the founders wish to publish them
};

export type LegalSection = { heading: string; body: string[] };

// TODO_REAL_DATA: have a lawyer review and replace this draft before going live.
export const privacy: { title: string; lede: string; sections: LegalSection[] } = {
  title: "Privacy",
  lede: "A plain-language draft. It will be reviewed by a lawyer before launch.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "If you choose to get updates, we collect your email address. We don't ask for anything else on this site.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "We use your email only to tell you about Aangan's progress. We don't sell it or share it for advertising.",
      ],
    },
    {
      heading: "Analytics",
      body: [
        "This site does not run analytics or tracking scripts unless this page says so. If that changes, we'll update this page first.",
      ],
    },
    {
      heading: "Your choices",
      body: ["You can ask us to remove your email at any time using the contact details on the Contact page."],
    },
  ],
};

// TODO_REAL_DATA: have a lawyer review and replace this draft before going live.
export const terms: { title: string; lede: string; sections: LegalSection[] } = {
  title: "Terms",
  lede: "A plain-language draft. It will be reviewed by a lawyer before launch.",
  sections: [
    {
      heading: "About this site",
      body: [
        "This site describes Aangan, a children's welfare trust in formation. Information here may change as the trust is set up.",
      ],
    },
    {
      heading: "No donations yet",
      body: [
        "The trust is not collecting donations. Nothing on this site is a request for payment, and no receipt or tax benefit is offered or implied.",
      ],
    },
    {
      heading: "Links to other sites",
      body: [
        "We link to the businesses that support the trust. We aren't responsible for the content of other websites.",
      ],
    },
  ],
};
