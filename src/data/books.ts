export type Stand = "sm" | "md" | "lg" | "xl";
export type Pages = "thin" | "mid" | "thick";

export type Book = {
  id: string;
  title: string;
  authors: string;
  stand: Stand;
  pages: Pages;
  flat?: boolean;
};

/** Left to right, as on the shelf. The last volume lies flat in front. */
export const books: Book[] = [
  {
    id: "subgenius",
    title: "The Book of the SubGenius",
    authors: "Church of the SubGenius",
    stand: "lg",
    pages: "thick",
  },
  {
    id: "9front",
    title: "9front Programmer's Manual V8",
    authors: "9front",
    stand: "xl",
    pages: "thick",
  },
  {
    id: "plurality",
    title: "On the Plurality of Worlds",
    authors: "David Lewis",
    stand: "md",
    pages: "mid",
  },
  {
    id: "food",
    title: "Food of the Gods",
    authors: "Terence McKenna",
    stand: "lg",
    pages: "thick",
  },
  {
    id: "ego",
    title: "The Ego and his Own",
    authors: "Max Stirner",
    stand: "md",
    pages: "mid",
  },
  {
    id: "sgb",
    title: "Das gesamte Sozialgesetzbuch SGB I bis SGB XIV",
    authors: "Walhalla Fachredaktion",
    stand: "xl",
    pages: "thick",
  },
  {
    id: "transfemme",
    title: "Trans Femme Futures",
    authors: "Nat Raha & Mijke van der Drift",
    stand: "lg",
    pages: "mid",
  },
  {
    id: "demonology",
    title: "Revolutionary Demonology",
    authors: "Gruppo di Nun",
    stand: "md",
    pages: "mid",
  },
  {
    id: "dialectic",
    title: "The Dialectic of Sex",
    authors: "Shulamith Firestone",
    stand: "md",
    pages: "mid",
  },
  {
    id: "freedom",
    title: "Free as in Freedom",
    authors: "Sam Williams",
    stand: "md",
    pages: "mid",
  },
  {
    id: "harassment",
    title: "Harassment Architecture",
    authors: "Mike Ma",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "gothic",
    title: "Gothic Violence",
    authors: "Mike Ma",
    stand: "md",
    pages: "mid",
  },
  {
    id: "irongates",
    title: "Iron Gates",
    authors: "Tempel Blood",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "deal",
    title: "The Art of the Deal",
    authors: "Donald J. Trump",
    stand: "md",
    pages: "mid",
  },
  {
    id: "fifth",
    title: "The Fifth Science",
    authors: "exurb1a",
    stand: "lg",
    pages: "mid",
  },
  {
    id: "veblen",
    title: "The Engineers and the Price System + The Socialist Economics",
    authors: "Thorstein Veblen",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "zeros",
    title: "Zeros + Ones",
    authors: "Sadie Plant",
    stand: "lg",
    pages: "mid",
  },
  {
    id: "manifesto",
    title: "The Communist Manifesto",
    authors: "Karl Marx and Friedrich Engels",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "bnw",
    title: "Brave New World",
    authors: "Aldous Huxley",
    stand: "md",
    pages: "mid",
  },
  {
    id: "xenohester",
    title: "Xenofeminism",
    authors: "Helen Hester",
    stand: "md",
    pages: "mid",
  },
  {
    id: "gg",
    title: "Grundgesetz der Bundesrepublik Deutschland",
    authors: "Bundesrepublik Deutschland",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "heliogabal",
    title: "Heliogabal",
    authors: "Antonin Artaud",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "darkenl",
    title: "The Dark Enlightenment",
    authors: "Nick Land",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "infraworld",
    title: "The Infra-World",
    authors: "François J. Bonnet",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "xfmanifesto",
    title: "The Xenofeminist Manifesto: A Politics for Alienation",
    authors: "Laboria Cuboniks",
    stand: "md",
    pages: "mid",
  },
  {
    id: "fanged",
    title: "Fanged Noumena",
    authors: "Nick Land",
    stand: "lg",
    pages: "thick",
  },
  {
    id: "dea",
    title: "dea ex machina",
    authors: "Armen Avanessian and Helen Hester",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "cute",
    title: "Cute Accelerationism",
    authors: "Amy Ireland and Maya B. Kronic",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "bibel",
    title: "Die Bibel: Das Neue Testament mit Psalmen und Sprüchen",
    authors: "Evangelisch, Gideonbund",
    stand: "sm",
    pages: "thin",
  },
  {
    id: "machine",
    title: "Machine Decision is not Final",
    authors:
      "Edited by Benjamin H. Bratton, Anna Greenspan, Amy Ireland, and Bogna Konior",
    stand: "lg",
    pages: "thick",
    flat: true,
  },
];
