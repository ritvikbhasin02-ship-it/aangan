export type Funder = {
  id: "hansa" | "maitri";
  name: string;
  kind: string;
  /** Which public env var holds this business's website URL. */
  envVar: "NEXT_PUBLIC_FASHION_URL" | "NEXT_PUBLIC_DOG_URL";
};

// TODO_REAL_DATA: confirm each business's one-line description and legal name.
export const funders: Funder[] = [
  { id: "hansa", name: "Zari", kind: "A fashion business", envVar: "NEXT_PUBLIC_FASHION_URL" },
  { id: "maitri", name: "Good Dog", kind: "A dog-products business", envVar: "NEXT_PUBLIC_DOG_URL" },
];
