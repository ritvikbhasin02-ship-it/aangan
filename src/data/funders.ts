export type Funder = {
  id: "hansa" | "maitri";
  name: string;
  kind: string;
  blurb: string;
  /** Which public env var holds this business's website URL. */
  envVar: "NEXT_PUBLIC_FASHION_URL" | "NEXT_PUBLIC_DOG_URL";
};

// TODO_REAL_DATA: confirm each business's one-line description and legal name.
export const funders: Funder[] = [
  {
    id: "hansa",
    name: "Zari",
    kind: "A fashion business",
    blurb: "Heritage clothing in natural fabrics, made in small runs in India.",
    envVar: "NEXT_PUBLIC_FASHION_URL",
  },
  {
    id: "maitri",
    name: "Good Dog",
    kind: "A dog-products business",
    blurb: "Dog nutrition and everyday care, with a share of every order set aside for welfare.",
    envVar: "NEXT_PUBLIC_DOG_URL",
  },
];
