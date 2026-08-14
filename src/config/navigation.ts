export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}

/** Primary navigation, rendered in the floating header and the mobile drawer. */
export const navigation: NavigationItem[] = [
  {
    label: "Communities",
    href: "/communities",
    description: "Browse every group on Commonry by interest and neighborhood.",
  },
  {
    label: "Events",
    href: "/events",
    description: "Meetups, workshops, and walks happening in the weeks ahead.",
  },
  {
    label: "Discussions",
    href: "/discussions",
    description: "Threads members are reading and replying to right now.",
  },
  {
    label: "Members",
    href: "/members",
    description: "The organizers and regulars who keep Commonry going.",
  },
  {
    label: "About",
    href: "/about",
    description: "How Commonry works, and who it is for.",
  },
];

/** Footer navigation, grouped by intent rather than mirroring the header. */
export const footerNavigation: NavigationGroup[] = [
  {
    title: "Explore",
    items: [
      { label: "Communities", href: "/communities" },
      { label: "Events", href: "/events" },
      { label: "Discussions", href: "/discussions" },
      { label: "Members", href: "/members" },
      { label: "Search", href: "/search" },
    ],
  },
  {
    title: "Participate",
    items: [
      { label: "How Commonry works", href: "/about" },
      { label: "Community guidelines", href: "/guidelines" },
      { label: "Organizer resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
