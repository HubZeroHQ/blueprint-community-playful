import type { Community } from "./types";

/**
 * Every community, member, event, and discussion in this blueprint is
 * fictional. Marrowfield and its districts do not exist.
 */
export const communities: Community[] = [
  {
    slug: "the-kiln-club",
    name: "The Kiln Club",
    tagline: "Shared kiln, shared mistakes, shared glazes.",
    summary:
      "A ceramics group built around one communal kiln in Portwell and a stubborn belief that the second attempt is the interesting one.",
    story: [
      "The Kiln Club started when four people realized they were all paying separately to fire pots at the same studio on the same Tuesday. They pooled the cost of a secondhand electric kiln, put it in the back of a bike repair shop on Kettle Row, and agreed on one rule: whoever fires, unloads.",
      "Most of what happens here is unglamorous. Members test glazes on tiles, argue about cone temperatures, and rescue each other’s warped bowls. Two or three times a year the group runs a beginner intake, where nobody is allowed to apologize for their work.",
      "If you have never touched clay, this is a reasonable place to start. If you have been throwing for fifteen years, there is a shelf of glaze tests here that will still surprise you.",
    ],
    topicSlug: "making",
    relatedTopicSlugs: ["design", "learning"],
    neighborhood: "Portwell",
    meetingPlace: "The back room at Kettle Row Cycles",
    cadence: "Tuesday evenings, plus one firing weekend a month",
    memberCount: 1284,
    foundedYear: 2020,
    rituals: [
      {
        title: "Unload Night",
        description:
          "The kiln comes open in front of everyone. Successes and cracked rims get the same amount of attention.",
      },
      {
        title: "The Tile Wall",
        description:
          "Every glaze test gets pinned to the wall with its recipe. Four years in, it is the most useful object the group owns.",
      },
      {
        title: "Beginner Intake",
        description:
          "Three times a year, twelve spots for people who have never centered clay. No experience, no apologies.",
      },
    ],
    organizerHandles: ["maren-okonjo", "emil-strand"],
  },
  {
    slug: "golden-hour-society",
    name: "Golden Hour Society",
    tagline: "We walk when the light is good, whatever the day is doing.",
    summary:
      "Photography walks around Marrowfield timed to the hour before sunset, followed by an unhurried edit session and honest feedback.",
    story: [
      "Golden Hour Society is not a camera club. Nobody here will ask what body you shoot, and roughly a third of the group works entirely on a phone. What the group cares about is showing up when the light is worth it - which sometimes means 5:40 AM in February.",
      "Walks are announced with a meeting point, a rough route, and a finishing time. Members drift, shoot, and regroup. Afterwards, whoever has the energy heads to a table somewhere and edits together, which is where most of the actual learning happens.",
      "Twice a year the group prints. Real paper, real wall, one photograph each, no captions until the end of the night.",
    ],
    topicSlug: "photography",
    relatedTopicSlugs: ["outdoors", "design"],
    neighborhood: "Calder Bay",
    meetingPlace: "Varies - announced with each walk",
    cadence: "Two walks a month, plus a print night each season",
    memberCount: 2847,
    foundedYear: 2019,
    rituals: [
      {
        title: "The Walk",
        description:
          "A route, a start time, and a finish time. Everything between those is yours.",
      },
      {
        title: "Table Edits",
        description:
          "Laptops out, one photograph each on the screen, everyone else offering exactly one useful sentence.",
      },
      {
        title: "Print Night",
        description:
          "Twice a year the group prints and hangs work with the names covered until the end.",
      },
    ],
    organizerHandles: ["dev-arriaga"],
  },
  {
    slug: "sourdough-sunday",
    name: "Sourdough Sunday",
    tagline: "Bread is a hobby that feeds people. Bring the crumb shot.",
    summary:
      "Bakers trading starters, schedules, and failures across Marrowfield, with a monthly swap that has quietly become the biggest gathering on Commonry.",
    story: [
      "Sourdough Sunday began as a thread about a starter that would not rise. Two hundred replies later, someone suggested meeting in a park and handing out jars. That is still the shape of the group: a lot of conversation, punctuated by people physically giving each other bread.",
      "The group is deliberately unfussy. Members post schedules that fit around night shifts, ovens that run hot, and flour that was on sale. Precision is welcome but never required.",
      "Newer members tend to arrive with one specific problem - a flat loaf, a sour smell, a starter that died on holiday. There is almost always someone who has had the same problem twice.",
    ],
    topicSlug: "food",
    relatedTopicSlugs: ["learning", "making"],
    neighborhood: "Ashgrove",
    meetingPlace: "Ashgrove Green bandstand, or a member’s kitchen in winter",
    cadence: "Monthly swap, constant conversation",
    memberCount: 3912,
    foundedYear: 2019,
    rituals: [
      {
        title: "The Swap",
        description:
          "Bring a loaf or a jar of starter, leave with someone else’s. Nobody counts.",
      },
      {
        title: "Crumb Court",
        description:
          "Post a photo of the inside of your loaf and the group will tell you what your dough was trying to say.",
      },
      {
        title: "Starter Adoption",
        description:
          "Going away? Someone in the group will keep your starter alive and hand it back fed.",
      },
    ],
    organizerHandles: ["pia-halloran", "tess-halloway"],
  },
  {
    slug: "the-long-way-home",
    name: "The Long Way Home",
    tagline: "Every walk ends where you were going anyway.",
    summary:
      "A walking group mapping the staircases, cut-throughs, and overlooked corners of Marrowfield, one deliberately inefficient route at a time.",
    story: [
      "The Long Way Home has a single premise: you were going to travel across the city anyway, so take the route that teaches you something. Walks are built around a feature - a set of public stairs, a stretch of old tram line, a street that changes name four times.",
      "The group keeps a shared map of every route it has walked, annotated with the things that are only obvious on foot: which underpass floods, where the good benches are, which shortcut is a lie.",
      "Pace is conversational by design. The group has members in their twenties and members in their seventies, and the route is always chosen so that everyone finishes together.",
    ],
    topicSlug: "outdoors",
    relatedTopicSlugs: ["photography", "learning"],
    neighborhood: "All districts",
    meetingPlace: "Transit stops - always somewhere you can leave from easily",
    cadence: "Every second Saturday morning",
    memberCount: 1660,
    foundedYear: 2021,
    rituals: [
      {
        title: "The Feature",
        description:
          "Every route is built around one thing worth seeing. No route repeats within a year.",
      },
      {
        title: "The Annotated Map",
        description:
          "Members add notes after each walk. Four years of them now, and it is genuinely useful.",
      },
      {
        title: "Finish Together",
        description:
          "The group waits at every turn. Nobody has ever been left behind on a route.",
      },
    ],
    organizerHandles: ["oz-brenner"],
  },
  {
    slug: "tiny-machines",
    name: "Tiny Machines",
    tagline: "Small strange devices that mostly work.",
    summary:
      "Hobby electronics for people building things nobody asked for - plant sensors, pocket synths, a doorbell that plays a cello note.",
    story: [
      "Tiny Machines exists for the project that has no business case. Members build weather stations for a single balcony, keyboards with four keys, and a clock that is only accurate at night.",
      "The group runs a monthly solder clinic where anyone can bring a board that is not behaving. Roughly half of all clinic problems turn out to be power. The other half turn out to be a cold joint that three people can see and the owner cannot.",
      "There is a strong culture of showing unfinished work. A project posted at the breadboard stage gets more replies here than a finished enclosure.",
    ],
    topicSlug: "technology",
    relatedTopicSlugs: ["making", "music"],
    neighborhood: "Fennwick",
    meetingPlace: "Fennwick Works, Unit 6",
    cadence: "Monthly solder clinic, weekly build threads",
    memberCount: 2203,
    foundedYear: 2020,
    rituals: [
      {
        title: "Solder Clinic",
        description:
          "Bring the board that is not working. Somebody here has made the same mistake with more expensive parts.",
      },
      {
        title: "Breadboard Friday",
        description:
          "Post the mess before the enclosure. Unfinished work gets the most replies.",
      },
      {
        title: "Parts Drawer",
        description:
          "A shared bin of leftover components at Fennwick Works. Take what you need, leave what you overbought.",
      },
    ],
    organizerHandles: ["nadia-fell"],
  },
  {
    slug: "margin-notes",
    name: "Margin Notes",
    tagline: "Read the same book. Argue in the same margins.",
    summary:
      "A reading community where the annotations matter as much as the book, built around passing physical, marked-up copies between members.",
    story: [
      "Margin Notes reads one book together every six weeks, but the thing that makes it unusual is the copies. Members annotate a physical book and pass it on. By the end of a cycle, a single paperback might carry the handwriting of eleven people disagreeing with each other across four years.",
      "Online, the group runs a parallel thread for anyone who cannot get hold of the marked copies, or who prefers to argue in text.",
      "The group reads widely and unglamorously - contemporary fiction, translated essays, one deeply unpopular poetry cycle that half the group still defends.",
    ],
    topicSlug: "books",
    relatedTopicSlugs: ["learning", "design"],
    neighborhood: "Ashgrove",
    meetingPlace: "Upstairs at the Ashgrove reading room",
    cadence: "A new book every six weeks",
    memberCount: 4188,
    foundedYear: 2019,
    rituals: [
      {
        title: "The Passed Copy",
        description:
          "One physical book, annotated by everyone who reads it, then handed to the next member on the list.",
      },
      {
        title: "Six-Week Cycle",
        description:
          "Four weeks reading, one week arguing, one week off. The week off is not negotiable.",
      },
      {
        title: "Disagreement Night",
        description:
          "The last session of every cycle is reserved for the people who did not like it.",
      },
    ],
    organizerHandles: ["june-castellan", "arun-desai"],
  },
  {
    slug: "basement-tape-club",
    name: "Basement Tape Club",
    tagline: "Finish the song. Play it to eleven people. Start another.",
    summary:
      "Home recordists who finish things - a monthly listening night for rough mixes, first takes, and songs that will never leave the room.",
    story: [
      "Basement Tape Club is for people who record at home and never let anyone hear it. The group’s whole purpose is a deadline with a face attached: every month, you play one thing, finished or not.",
      "Feedback follows one format. The room says what it heard before it says what it would change, which turns out to be the difference between a useful note and a discouraging one.",
      "Members range from a session bassist to someone who bought a four-track in March and has been learning ever since. The four-track owner has released more music this year.",
    ],
    topicSlug: "music",
    relatedTopicSlugs: ["technology", "making"],
    neighborhood: "Underhill",
    meetingPlace: "Underhill Community Hall, small room",
    cadence: "Last Saturday of the month",
    memberCount: 1047,
    foundedYear: 2022,
    rituals: [
      {
        title: "One Song Each",
        description:
          "You play one thing. It does not have to be good and it does not have to be done.",
      },
      {
        title: "Heard Before Changed",
        description:
          "Feedback starts with what the room actually heard. Suggestions come second, if at all.",
      },
      {
        title: "The Tape",
        description:
          "Every December the group compiles the year’s tracks for members only. Twenty-two songs last time.",
      },
    ],
    organizerHandles: ["theo-mwangi"],
  },
  {
    slug: "balcony-botanists",
    name: "Balcony Botanists",
    tagline: "Growing things in whatever light the landlord allows.",
    summary:
      "The largest group on Commonry - small-space growers trading cuttings, shade tolerances, and hard-won advice about north-facing windows.",
    story: [
      "Balcony Botanists is built for renters. Nobody here has a greenhouse. The constraints are the point: two square meters, four hours of afternoon sun, and a landlord who will not permit drilling.",
      "The group’s most valuable asset is its light survey - a member-built record of what actually grows on which aspect in Marrowfield, gathered over five years of people reporting what died.",
      "Cutting swaps happen constantly and informally. Larger seasonal sessions cover the things people find hardest: overwintering, repotting, and knowing when a plant is finished.",
    ],
    topicSlug: "gardening",
    relatedTopicSlugs: ["learning", "food"],
    neighborhood: "Rill Harbor",
    meetingPlace: "Rill Harbor allotment shed, and members’ balconies",
    cadence: "Seasonal sessions, rolling cutting swaps",
    memberCount: 5320,
    foundedYear: 2020,
    rituals: [
      {
        title: "The Light Survey",
        description:
          "Five years of members recording what grew and what died, sorted by aspect and floor height.",
      },
      {
        title: "Cutting Swap",
        description:
          "Bring something rooted, take something else. Beginners are given first choice.",
      },
      {
        title: "Post-Mortems",
        description:
          "Members post plants that died and the group works out why. Nobody is precious about it.",
      },
    ],
    organizerHandles: ["rosa-linde"],
  },
  {
    slug: "type-and-tell",
    name: "Type & Tell",
    tagline: "Bring the thing you are stuck on. Leave with three opinions.",
    summary:
      "A design critique group focused on typography and layout, where the work on the table is always unfinished on purpose.",
    story: [
      "Type & Tell runs a crit night that is unusually strict about one thing: you may only bring work that is not finished. Finished work invites praise, and praise is not what anyone needs at 8 PM on a Thursday.",
      "Sessions cover everything from a wedding invitation to a hospital wayfinding system. The group includes working designers, but also a bakery owner who redesigns her own menus and a retired printer who is right more often than anyone.",
      "The group also maintains a specimen shelf of letterpress proofs and printed ephemera collected from around Marrowfield, which members can borrow.",
    ],
    topicSlug: "design",
    relatedTopicSlugs: ["making", "books"],
    neighborhood: "Northgate",
    meetingPlace: "Northgate Print Studio",
    cadence: "First Thursday of the month",
    memberCount: 1932,
    foundedYear: 2021,
    rituals: [
      {
        title: "Unfinished Only",
        description:
          "Work in progress on the table. If it is done, hold it until next month.",
      },
      {
        title: "Three Opinions",
        description:
          "Every piece gets exactly three responses. It keeps the night moving and the notes sharp.",
      },
      {
        title: "The Specimen Shelf",
        description:
          "A borrowable collection of proofs, tickets, and signage photographed around the city.",
      },
    ],
    organizerHandles: ["kit-abernathy"],
  },
  {
    slug: "slow-mile-collective",
    name: "Slow Mile Collective",
    tagline: "No pace talk. Nobody finishes alone.",
    summary:
      "A running group with one house rule - nobody discusses pace - built for people returning to movement rather than chasing a personal best.",
    story: [
      "Slow Mile Collective was founded by two people recovering from injuries who could not find a running group that did not measure them. The house rule follows from that: no pace talk, before, during, or after.",
      "Runs are looped so that faster and slower members share the same road repeatedly, and every session finishes as a group. A significant number of members walk part of it, which is unremarkable here.",
      "The group also runs a quiet six-week return-to-running block twice a year, led by members who work in physiotherapy and sports rehabilitation.",
    ],
    topicSlug: "running",
    relatedTopicSlugs: ["outdoors", "learning"],
    neighborhood: "Calder Bay",
    meetingPlace: "Calder Bay waterfront, by the old crane",
    cadence: "Sunday mornings, plus Wednesday evenings in summer",
    memberCount: 2715,
    foundedYear: 2021,
    rituals: [
      {
        title: "No Pace Talk",
        description:
          "The only rule the group enforces. It is the reason most members stayed.",
      },
      {
        title: "Looped Routes",
        description:
          "Everyone shares the same stretch of road several times, so no one is ever out on their own.",
      },
      {
        title: "Return Block",
        description:
          "A six-week, low-mileage restart for members coming back from injury or a long gap.",
      },
    ],
    organizerHandles: ["harriet-vance"],
  },
  {
    slug: "desk-of-one",
    name: "Desk of One",
    tagline: "Independent, not isolated.",
    summary:
      "Freelancers and solo studios sharing quiet coworking days, rate conversations, and the parts of self-employment nobody warns you about.",
    story: [
      "Desk of One is for people who work alone and would like that to be a choice rather than a condition. The group runs silent coworking days - genuinely silent, with a talking hour at the end - in borrowed rooms across Portwell.",
      "Its most used thread is not about clients or tools. It is about money: what people charge, what they turned down, and what a late invoice did to their month. The group’s culture of specificity there is unusual and deliberate.",
      "Members include illustrators, a bookkeeper, two translators, and a stonemason. The overlap is the working pattern, not the trade.",
    ],
    topicSlug: "independent",
    relatedTopicSlugs: ["design", "learning"],
    neighborhood: "Portwell",
    meetingPlace: "Rotating - usually the upstairs room at 18 Kettle Row",
    cadence: "Two coworking days a month",
    memberCount: 3406,
    foundedYear: 2020,
    rituals: [
      {
        title: "Silent Day",
        description:
          "Four hours of no talking at all, then one hour where everyone talks at once.",
      },
      {
        title: "Rate Talk",
        description:
          "Members share real numbers. It is the single most useful thing the group does.",
      },
      {
        title: "The Slow Month Thread",
        description:
          "A standing place to say work is thin, without it being a crisis.",
      },
    ],
    organizerHandles: ["emil-strand", "tess-halloway"],
  },
  {
    slug: "saturday-shift",
    name: "Saturday Shift",
    tagline: "Three hours, once a month, close to home.",
    summary:
      "A volunteering group organized around a deliberately small commitment - one short shift a month with a local project that needs hands.",
    story: [
      "Saturday Shift exists because most volunteering asks for more than people can reliably give, and then loses them entirely. The group asks for three hours a month and treats that as complete.",
      "Shifts rotate between a riverbank cleanup, a repair session at the Northgate tool library, and a food redistribution run. Members sign up for whichever they can make, and skipping a month is normal.",
      "The group publishes what each shift achieved afterwards - bags collected, items repaired, meals moved - because seeing the number is what brings people back.",
    ],
    topicSlug: "volunteering",
    relatedTopicSlugs: ["outdoors", "making"],
    neighborhood: "Northgate",
    meetingPlace: "Northgate tool library, and the river path at Northgate Bend",
    cadence: "Third Saturday morning of each month",
    memberCount: 1158,
    foundedYear: 2022,
    rituals: [
      {
        title: "Three Hours",
        description:
          "Shifts start at 9:00 AM and finish at noon. They have never once run over.",
      },
      {
        title: "Skip Freely",
        description:
          "Missing a month is expected. Nobody chases anyone.",
      },
      {
        title: "The Count",
        description:
          "Every shift ends with a number posted to the group. Last month: 41 repairs.",
      },
    ],
    organizerHandles: ["noor-tamimi"],
  },
  {
    slug: "night-class",
    name: "Night Class",
    tagline: "Be a beginner in a room full of beginners.",
    summary:
      "One skill, one evening, taught by a member who learned it recently enough to remember which part was confusing.",
    story: [
      "Night Class runs a single two-hour session each month on something concrete: bookbinding, bread scoring, basic knife sharpening, reading a transit budget. The teacher is always a member, and always someone who learned the skill within the last few years.",
      "That constraint is the whole idea. Experts forget which part was hard. Recent learners remember exactly where they got stuck, and they teach it better.",
      "Sessions are capped at twenty, cost nothing, and always end with everyone leaving holding the thing they made.",
    ],
    topicSlug: "learning",
    relatedTopicSlugs: ["making", "books"],
    neighborhood: "Underhill",
    meetingPlace: "Underhill Community Hall, main room",
    cadence: "One session a month",
    memberCount: 2090,
    foundedYear: 2022,
    rituals: [
      {
        title: "Recent Learners Teach",
        description:
          "The teacher must have learned the skill within the last few years. No exceptions yet.",
      },
      {
        title: "Leave Holding It",
        description:
          "Every session produces a finished object, however rough.",
      },
      {
        title: "The Ask Board",
        description:
          "Members post what they want to learn. Sessions are chosen from the board, not from a plan.",
      },
    ],
    organizerHandles: ["wes-okafor", "arun-desai"],
  },
];
