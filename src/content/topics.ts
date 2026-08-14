import type { Topic } from "./types";

/**
 * Topics are the spine of Commonry’s information architecture. A community
 * belongs to exactly one, members follow several, and the accent a topic
 * carries is reused by every surface that references it.
 */
export const topics: Topic[] = [
  {
    slug: "making",
    name: "Making & Craft",
    blurb: "People who would rather have clay under their nails than a finished object on a shelf.",
    accent: "tangerine",
  },
  {
    slug: "photography",
    name: "Photography",
    blurb: "Walkers, watchers, and anyone who has ever been late because the light was good.",
    accent: "grape",
  },
  {
    slug: "food",
    name: "Food & Fermentation",
    blurb: "Cooks who measure in feel, and bakers who name their starters.",
    accent: "sunbeam",
  },
  {
    slug: "outdoors",
    name: "Local Exploration",
    blurb: "Neighbors who take the long way on purpose and know every set of public stairs.",
    accent: "lagoon",
  },
  {
    slug: "technology",
    name: "Technology & Tinkering",
    blurb: "Builders of small strange machines that mostly work.",
    accent: "blush",
  },
  {
    slug: "books",
    name: "Books & Writing",
    blurb: "Readers who argue in the margins and writers who need a deadline with a face attached.",
    accent: "grape",
  },
  {
    slug: "music",
    name: "Music & Recording",
    blurb: "Home recordists, bedroom producers, and people with one very loved instrument.",
    accent: "blush",
  },
  {
    slug: "gardening",
    name: "Gardening",
    blurb: "Growers working with whatever light a rented window gives them.",
    accent: "lagoon",
  },
  {
    slug: "design",
    name: "Design & Type",
    blurb: "People who notice kerning on menus and want somewhere to say so.",
    accent: "tangerine",
  },
  {
    slug: "running",
    name: "Running & Movement",
    blurb: "Movers who show up for the company more than the split times.",
    accent: "sunbeam",
  },
  {
    slug: "independent",
    name: "Independent Work",
    blurb: "Freelancers and one-person studios who miss having colleagues.",
    accent: "grape",
  },
  {
    slug: "volunteering",
    name: "Volunteering",
    blurb: "Regulars who give a few hours a month to something close to home.",
    accent: "tangerine",
  },
  {
    slug: "learning",
    name: "Learning Together",
    blurb: "Beginners in public, learning one skill at a time in a room full of other beginners.",
    accent: "lagoon",
  },
];
