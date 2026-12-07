/**
 * Page copy. Every line marked TODO_REAL_DATA is a placeholder to be replaced
 * with verified information (see INPUTS_NEEDED.md).
 *
 * Truth rules: say "trust in formation"; no registration, tax or receipt
 * claims; no figures, impact numbers, named trustees or testimonials.
 */

export type Block = { title: string; body: string };
export type Faq = { q: string; a: string };

export const home = {
  heroEyebrow: "A children's welfare trust in formation",
  heroTitle: "Care, passed on.",
  heroSub:
    "A children's welfare trust, funded by two working businesses so the work doesn't wait for the next donation.",
  ctaPrimary: { label: "How it works", href: "#idea" },
  ctaSecondary: { label: "Get updates", href: "#updates" },
  values: ["Funded by businesses", "Open books", "Planned, not promised", "Children's dignity first"],
  idea: {
    eyebrow: "The idea",
    heading: "A courtyard for every child",
    lead: "Most small charities depend entirely on fundraising. Aangan is funded by a share of two businesses' profits, with every rupee shown.",
    body: [
      "An aangan is the open courtyard at the heart of a home, where children play and a family gathers. It is a place of ordinary, steady care, and that is the spirit we want in the trust.",
      "When a charity relies on appeals, the work rises and falls with the news. We would rather build something that carries on quietly: care that is funded first, planned carefully and reported honestly.",
    ],
    steps: [
      {
        title: "Two businesses fund the trust",
        body: "A share of the profits of Zari and Good Dog is intended to support the trust, so steady support doesn't depend on the next appeal.",
      },
      {
        title: "The trust plans carefully",
        body: "Programs begin only when the formal steps are complete and the approach has been thought through.",
      },
      {
        title: "Everything is shown in the open",
        body: "Where money comes from and where it goes will be published, in plain language, once we are operating.",
      },
    ] as Block[],
  },
  programs: {
    eyebrow: "Programs",
    heading: "Four planned focus areas",
    intro: "These are the areas we plan to focus on. None is running yet.",
  },
  promise: {
    eyebrow: "Transparency",
    heading: "Our transparency promise",
    body: "We'll publish where every rupee comes from and where it goes. Figures will appear once we're operating, and not before.",
    points: [
      "Inflows from the two businesses, shown plainly",
      "Spend by program",
      "Annual reports, published in the open",
    ],
  },
  funded: {
    eyebrow: "Funded by",
    heading: "Funded by two businesses",
    intro: "Aangan is supported first by businesses rather than by appeals.",
  },
  status: {
    eyebrow: "Where we are",
    heading: "An honest account of today",
    intro: "We would rather tell you exactly where we stand than let you assume.",
    steps: [
      {
        title: "Setting up",
        body: "We are in formation now. The idea, the focus areas and the principles are being written down.",
        state: "Now",
      },
      {
        title: "Formal steps",
        body: "We will complete the legal and financial steps with professional advisers, and publish each one here as it is done.",
        state: "Next",
      },
      {
        title: "Naming trustees",
        body: "The people accountable for the trust will be named, with their consent, after registration.",
        state: "Later",
      },
      {
        title: "A first program",
        body: "Only then will we begin the first piece of work, and tell you what it costs.",
        state: "Later",
      },
    ] as (Block & { state: string })[],
  },
  faqs: [
    {
      q: "Is Aangan registered?",
      a: "Not yet. Aangan is a trust in formation. We will say so on this site when that changes, and not before.",
    },
    {
      q: "Can I donate?",
      a: "Not yet. We are not collecting donations. If you leave your email, we will tell you when there is something real to share.",
    },
    {
      q: "Is any program running?",
      a: "No. The four focus areas are plans, and each is marked as planned. We will not describe any as running until it is.",
    },
    {
      q: "Who funds Aangan?",
      a: "Two working businesses, Zari and Good Dog, are intended to fund the trust first. The exact arrangement will be published once it is agreed in writing.",
    },
  ] as Faq[],
  news: {
    eyebrow: "News",
    heading: "From the beginning",
  },
  updates: {
    eyebrow: "Stay in touch",
    heading: "Get updates",
    body: "Leave your email and we'll write when there is something real to share. Nothing more.",
  },
};

export const about = {
  title: "About",
  eyebrow: "About Aangan",
  lede: "A children's welfare trust being set up by its founders, in the open.",
  image: "/images/about.jpg",
  imageAlt: "Children's hands arranging colourful building blocks on a low table in soft daylight",
  story: {
    eyebrow: "Our founding story",
    heading: "Why we are setting this up",
    body: [
      "Aangan is a children's welfare trust being set up by its founders. Its purpose is simple: steady support for children's education, nutrition, health and safe spaces, funded first by businesses rather than by appeals, and accounted for in the open.",
      "The name comes from the open courtyard at the centre of a home: the place where children play, where neighbours stop and where a family gathers. It is an ordinary place, and the ordinary is what matters most to a child.",
      "We are in formation now. That means the trust is not yet registered and is not collecting donations, and this page will carry our registration details once they are complete.",
    ],
    // TODO_REAL_DATA: founders' story, only if the founders want it published
  },
  quote: "Care, passed on.",
  vision: {
    eyebrow: "Vision",
    heading: "What we hope to build",
    body: [
      "A trust that carries on quietly: funded first by businesses, so the work does not stop when appeals slow; planned carefully, so each program starts well; and accounted for in public, so anyone can see where every rupee goes.",
      "We want to be useful to children and their families, and dull in the best possible way: reliable, honest and easy to understand.",
    ],
  },
  values: [
    {
      title: "Funded first by businesses",
      body: "Steady support should not depend on the next appeal. Two working businesses are intended to fund the trust from the start.",
    },
    {
      title: "Open books",
      body: "We will publish where the money comes from and where it goes, once we are operating, and never before there is anything real to show.",
    },
    {
      title: "Planned, not promised",
      body: "We describe what we plan to do and mark it as planned. We do not announce work that has not begun.",
    },
    {
      title: "Children's dignity first",
      body: "No child will be photographed, named or used to raise money. Privacy and respect come before every other consideration.",
    },
  ] as Block[],
  isnt: {
    heading: "What Aangan is not, today",
    items: [
      "It is not yet a registered trust.",
      "It is not collecting donations.",
      "It is not running any program.",
      "It does not offer receipts or tax benefits.",
    ],
  },
};

export const programsPage = {
  title: "Programs",
  eyebrow: "What we plan to do",
  lede: "Four planned focus areas. Each is marked as planned because none is running yet.",
  approach: {
    heading: "How we will choose and begin",
    body: [
      "We would rather begin carefully than quickly. Before any program starts, the formal steps must be complete, a safeguarding approach written and published, and the plan for reporting agreed.",
      "Each focus area below describes what we are thinking about and the principles we intend to hold ourselves to. They are plans. They will change as we learn, and we will say so when they do.",
    ],
  },
  steps: [
    { title: "Plan", body: "Write down the approach and the principles, in the open." },
    { title: "Prepare", body: "Complete the formal steps and put safeguarding in place." },
    { title: "Begin small", body: "Start modestly, learn from it and adjust." },
    { title: "Report", body: "Publish what was done and what it cost." },
  ] as Block[],
};

export const transparency = {
  title: "Transparency",
  eyebrow: "Open books",
  lede: "Where every rupee comes from, and where it goes.",
  body: "We'll publish where every rupee comes from and where it goes: inflows from the businesses, spend by program, and annual reports. Figures appear here once we're operating.",
  flow: [
    {
      title: "In",
      body: "A share of the profits of two businesses, Zari and Good Dog, is intended to fund the trust. Each inflow will be published.",
    },
    {
      title: "Held",
      body: "Funds are intended to be held in the trust's own account, kept separate from the businesses. The details will be published once the account exists.",
    },
    {
      title: "Spent",
      body: "Money will go to programs and to the running costs of the trust. Both will be reported separately, so nothing is hidden inside a total.",
    },
    {
      title: "Reported",
      body: "An annual report will summarise the year, with the detail behind it, in plain language.",
    },
  ] as Block[],
  emptyHeading: "Reports",
  emptyIntro: "Each report has a place here. None exists yet, and we will not fill a space with a figure we cannot stand behind.",
  emptyStates: [
    { id: "inflows", title: "Inflows from the businesses", empty: "Reports will appear here." },
    { id: "spend", title: "Spend by program", empty: "Reports will appear here." },
    { id: "annual", title: "Annual reports", empty: "Reports will appear here." },
  ],
  commitments: {
    heading: "What we commit to",
    items: [
      "Publish figures only when they are real and checked.",
      "Show running costs separately from program spend.",
      "State plainly what we do not yet know or have not yet done.",
      "Never use a child's image or story to raise money.",
    ],
  },
};

export const trustees = {
  title: "Trustees",
  eyebrow: "Accountability",
  lede: "Who is accountable for the trust.",
  body: "Trustees will be named here after registration.",
  // TODO_REAL_DATA: trustee names, roles and short bios — only after the trust deed is signed and registered
  why: {
    heading: "Why this page is empty",
    body: [
      "A trust is run by its trustees, and they are legally accountable for how it is run. We will not name anyone until the trust deed is signed, the trust is registered and each person has agreed to be named.",
      "We would rather leave this page honest and empty than fill it with names that are not yet official.",
    ],
  },
  expect: {
    heading: "What you will find here",
    items: [
      "The names and roles of each trustee",
      "A short, factual note on each person",
      "How trustees are chosen and how they can be contacted",
      "How decisions are made and how conflicts of interest are handled",
    ],
  },
};

export const support = {
  title: "Support",
  eyebrow: "How you can help",
  lede: "How you can help, and when.",
  prelaunchBody:
    "Donations aren't open yet. We'll accept them once the trust is registered. Leave your email and we'll tell you when.",
  // TODO_REAL_DATA: live-mode donation copy, to be written with the CA / NGO lawyer
  liveBody:
    "Donations are enabled in configuration, but the checkout is not built yet. TODO_REAL_DATA: integrate the payment gateway and publish the approved donation terms before using this mode.",
  now: {
    heading: "What you can do today",
    items: [
      {
        title: "Get updates",
        body: "Leave your email and we will write when there is something real to share. Nothing more.",
      },
      {
        title: "Read the plan",
        body: "Our focus areas and our approach to openness are described in full on the Programs and Transparency pages.",
      },
      {
        title: "Support the businesses",
        body: "Zari and Good Dog are intended to fund the trust. Their websites are listed on the Funded by page.",
      },
    ] as Block[],
  },
  later: {
    heading: "What will come later",
    body: "Once the trust is registered and the formal steps are complete, we will explain here how donations will work, what they will be used for and what you will receive. Until then, please do not send money.",
  },
};

export const foreign = {
  title: "Foreign donations",
  eyebrow: "Please read first",
  lede: "Please read this before sending anything from abroad.",
  body: "We can accept foreign contributions only after FCRA registration and through a designated bank account. This is not enabled yet; please don't send foreign donations until this page says it's open.",
  // TODO_REAL_DATA: FCRA registration number and designated account details, only once granted
  status: "Foreign donations are not accepted.",
  why: {
    heading: "Why we ask you to wait",
    body: [
      "Indian law sets strict rules for foreign contributions to organisations in India. A trust must hold the right registration or prior permission, and must receive such funds only into a designated account.",
      "Aangan has neither yet. Accepting a foreign contribution before then would not be right for us or for you, so we are not accepting any.",
    ],
  },
  steps: [
    { title: "Registration", body: "The trust is registered." },
    { title: "FCRA", body: "FCRA registration or prior permission is obtained." },
    { title: "Designated account", body: "A designated account is opened and its details are published here." },
    { title: "This page updates", body: "Only then will this page say that foreign contributions are open." },
  ] as Block[],
};

export const fundedBy = {
  title: "Funded by",
  eyebrow: "Two businesses",
  lede: "Two working businesses stand behind the trust.",
  body: [
    "Aangan is funded first by a share of the profits of two businesses, Zari and Good Dog, rather than by appeals.",
    // TODO_REAL_DATA: the exact arrangement (share, timing, documentation) once agreed in writing
    "The exact arrangement will be documented and published here once it is agreed in writing. We won't state any figure before then.",
  ],
  why: {
    heading: "Why businesses first",
    body: [
      "A business that earns steadily can give steadily. By beginning with two businesses, we hope the trust can plan ahead, make longer commitments to the children it serves and spend less of its energy on asking.",
      "It also keeps us honest. Because the funding is intended to come from named businesses, anyone can see exactly who is giving and ask how.",
    ],
  },
  safeguards: {
    heading: "Keeping the trust and the businesses separate",
    items: [
      "The trust is a separate body from the businesses.",
      "The arrangement will be written down and published before any figure is stated.",
      "A purchase from either business is not a donation to the trust, and no receipt or tax benefit comes with it.",
    ],
  },
};

export const news = {
  title: "News",
  eyebrow: "Notes from the beginning",
  lede: "Updates as we set things up.",
};

export const contact = {
  title: "Contact",
  eyebrow: "Get in touch",
  lede: "Questions are welcome.",
  withEmail: "You can write to us at the address below. We'll reply as soon as we can.",
  withoutEmail: "Contact details will be published here soon.",
  // TODO_REAL_DATA: postal address and phone, if the founders wish to publish them
  topics: [
    { title: "Questions about the trust", body: "How it is being set up, and what happens next." },
    { title: "Press and partners", body: "If you would like to understand our approach before writing about us." },
    { title: "Removing your email", body: "Ask us at any time and we will remove it." },
  ] as Block[],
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
      heading: "Children",
      body: [
        "This site is meant for adults. We do not knowingly collect information from children, and we do not publish identifying images or details of any child.",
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
      heading: "Planned programs",
      body: [
        "The focus areas described on this site are plans. None is running, and nothing here is a promise that any will begin or that it will take a particular form.",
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
