export type ProgramIdea = { title: string; body: string };

export type Program = {
  /** URL slug: /programs/<id> */
  id: string;
  title: string;
  /** One-line summary used on cards. */
  description: string;
  status: "Planned focus area";
  image: string;
  imageAlt: string;
  lede: string;
  why: string[];
  ideas: ProgramIdea[];
  principles: string[];
  reporting: string;
};

/**
 * All four programs are PLANNED focus areas. None is running. Do not add
 * figures, partner names, locations or outcomes until they are real and
 * verified (see INPUTS_NEEDED.md).
 */
export const programs: Program[] = [
  {
    id: "education",
    title: "Education",
    description: "Keeping children in school: materials, tuition support, safe study spaces.",
    status: "Planned focus area",
    image: "/images/program-education.jpg",
    imageAlt: "A bright classroom with desks, books and school supplies laid out for the day",
    lede: "Helping children stay in school and keep learning, with the practical things that make that possible.",
    why: [
      "A child's schooling rarely ends in one dramatic moment. It tends to fray: a missing notebook, a school uniform that no longer fits, a quiet corner that does not exist at home, a term of lessons that nobody could help with.",
      "Education is the focus area we expect to shape first, because it is where steady, unglamorous support does the most over time. It is also where it is easiest to confuse activity with progress, which is why we want to be careful and open about how we go about it.",
    ],
    ideas: [
      {
        title: "Learning materials",
        body: "Books, stationery, bags and the everyday supplies a child needs to take part fully in class.",
      },
      {
        title: "Tuition and catch-up support",
        body: "Extra help for children who have fallen behind, delivered in small groups rather than as one-off events.",
      },
      {
        title: "Safe places to study",
        body: "A quiet, lit, supervised room where homework can be done, which many children simply do not have at home.",
      },
      {
        title: "Staying enrolled",
        body: "Looking at what actually causes a child to leave school, and addressing that cause rather than only its symptoms.",
      },
    ],
    principles: [
      "Start small and learn before scaling.",
      "Work alongside schools and families, never around them.",
      "Choose support that a child can keep, not a one-time gift.",
      "Protect each child's privacy in everything we publish.",
    ],
    reporting:
      "Once this program exists, we plan to publish what was provided, what it cost and what we learned, in the open on the Transparency page.",
  },
  {
    id: "nutrition",
    title: "Nutrition",
    description: "Regular, healthy meals for children who need them.",
    status: "Planned focus area",
    image: "/images/program-nutrition.jpg",
    imageAlt: "A simple, healthy meal of rice, dal and vegetables served on steel plates",
    lede: "Regular, healthy meals for children who need them, so hunger is not what stands between a child and their day.",
    why: [
      "A hungry child struggles to concentrate, to play and to stay well. Food is the least complicated kind of care there is, and one of the most important.",
      "We are interested in meals that are dependable rather than occasional, and that are good food as well as enough food. How that is best done will depend on who we work with and where, so we have not fixed on a single model.",
    ],
    ideas: [
      {
        title: "Regular meals",
        body: "Dependable, predictable meals, because a child can only plan around food that comes every day.",
      },
      {
        title: "Balanced, local food",
        body: "Meals built around familiar, locally available ingredients, planned with nutritional advice.",
      },
      {
        title: "Clean, safe preparation",
        body: "Food that is prepared, stored and served hygienically, with the basics of kitchen safety taken seriously.",
      },
      {
        title: "Eating with dignity",
        body: "A place to sit, a proper plate and a shared table, so a meal feels like care and not like a queue.",
      },
    ],
    principles: [
      "Quality and safety come before reach.",
      "Seek qualified nutritional guidance.",
      "Respect families' dietary and cultural needs.",
      "Never photograph or identify a child at mealtime for fundraising.",
    ],
    reporting:
      "When meals are being served, we plan to publish the spend and the approach on the Transparency page, in plain language.",
  },
  {
    id: "health",
    title: "Health",
    description: "Check-ups, basic care and awareness.",
    status: "Planned focus area",
    image: "/images/program-health.jpg",
    imageAlt: "A calm check-up room with a small bed, a stethoscope and a first-aid kit on a table",
    lede: "Check-ups, basic care and awareness, so small problems are caught before they become large ones.",
    why: [
      "Many health problems in childhood are manageable when they are noticed early, and difficult when they are not. A routine check-up, a pair of glasses or a proper explanation of hygiene can change a good deal.",
      "We are clear about our limits. We are not a hospital and do not intend to behave like one. Where a child needs medical treatment, our role would be to help them reach qualified professionals.",
    ],
    ideas: [
      {
        title: "Routine check-ups",
        body: "Regular health checks carried out by qualified professionals, so concerns are noticed early.",
      },
      {
        title: "Basic care",
        body: "Everyday needs such as first aid, simple treatment and follow-up, delivered with the right people.",
      },
      {
        title: "Health awareness",
        body: "Plain, friendly information about hygiene, nutrition and wellbeing for children and their families.",
      },
      {
        title: "Getting to the right care",
        body: "Helping families find and reach qualified services when a child needs more than we can offer.",
      },
    ],
    principles: [
      "Medical care is provided only by qualified professionals.",
      "A child's health information stays private.",
      "Know the limits of what a trust like ours should do.",
      "Prefer prevention and early help.",
    ],
    reporting:
      "If and when this program begins, we plan to describe what was offered and what it cost, without ever publishing a child's personal health details.",
  },
  {
    id: "safe-spaces",
    title: "Safe spaces",
    description: "Places to learn and play, protected and supervised.",
    status: "Planned focus area",
    image: "/images/program-safe-spaces.jpg",
    imageAlt: "An empty, sunlit courtyard play area with soft mats and a low wall",
    lede: "Places to learn and play, protected and supervised, where a child can simply be a child.",
    why: [
      "A child needs somewhere that is theirs for a few hours: warm, watched over and free of worry. Play and company are not luxuries. They are how children grow.",
      "Safety is the foundation of this focus area, and it is the one where we most want to move carefully. Before any space is opened, a clear child-safeguarding approach has to be written, reviewed and published.",
    ],
    ideas: [
      {
        title: "A protected place",
        body: "A physically safe, supervised space with trained adults and clear rules about who may be there.",
      },
      {
        title: "Play and learning together",
        body: "Room for unstructured play alongside reading, art and homework help.",
      },
      {
        title: "Trusted adults",
        body: "People who are carefully selected, properly checked and trained to look after children.",
      },
      {
        title: "A way to speak up",
        body: "A simple, safe way for a child, a parent or a staff member to raise a concern, and for it to be acted on.",
      },
    ],
    principles: [
      "Safeguarding policy first, doors open second.",
      "Every adult who works with children is carefully checked.",
      "Children's identities and images are protected.",
      "Concerns are always acted on.",
    ],
    reporting:
      "We will publish our safeguarding approach before any space opens, and report on the program in the open once it does.",
  },
];

export function getProgram(id: string): Program | undefined {
  return programs.find((p) => p.id === id);
}
