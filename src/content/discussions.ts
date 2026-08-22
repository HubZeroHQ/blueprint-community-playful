import type { Discussion } from "./types";

export const discussions: Discussion[] = [
  {
    slug: "my-starter-smells-like-nail-polish",
    title: "My starter smells like nail polish. Is it finished?",
    communitySlug: "sourdough-sunday",
    authorHandle: "tess-halloway",
    postedAt: "2026-08-11T22:40:00",
    lastActivityAt: "2026-08-13T18:12:00",
    excerpt:
      "Three weeks old, fed daily, and it has gone sharp and solvent-smelling since the weather turned. Before I throw it out - is this recoverable?",
    body: [
      "It is three weeks old, fed once a day at roughly equal parts flour and water, and living on top of the fridge. Since the warm spell last week it has gone very sharp - the closest description I have is nail polish remover.",
      "It still doubles, just faster than it used to, and it collapses by the time I get home from a shift. Before I give up on it: is this recoverable, or have I actually killed it?",
    ],
    replies: [
      {
        handle: "pia-halloran",
        postedAt: "2026-08-12T07:05:00",
        body: [
          "That smell is acetone and it means the starter is hungry, not dead. Almost nothing kills a starter - it takes real neglect and usually mold.",
          "Two changes. Move it off the fridge, which is the warmest surface in most kitchens, and feed it twice a day for three days at a lower ratio of old starter to new flour. One part starter to five parts flour and water is a good place to start.",
        ],
      },
      {
        handle: "rosa-linde",
        postedAt: "2026-08-12T19:31:00",
        body: [
          "Seconding the fridge-top thing. Mine sat on the fridge for a year and I could never work out why it was so erratic in summer.",
        ],
      },
      {
        handle: "tess-halloway",
        postedAt: "2026-08-13T18:12:00",
        body: [
          "Four days in and the smell is back to something like yogurt. It also holds its peak for about three hours now instead of ninety minutes, which fits my shifts far better.",
          "Bringing a jar of it to the swap on the twentieth.",
        ],
      },
    ],
  },
  {
    slug: "what-do-you-actually-charge-for-a-full-day",
    title: "What do you actually charge for a full day?",
    communitySlug: "desk-of-one",
    authorHandle: "emil-strand",
    postedAt: "2026-08-06T09:15:00",
    lastActivityAt: "2026-08-13T11:48:00",
    excerpt:
      "Real numbers only. The annual rate thread, reopened - this is the most useful thing this community does and it only works if people are specific.",
    body: [
      "This is the fourth year of the rate thread and the rules are the same as always. Real numbers, your trade, and roughly how long you have been working for yourself. No ranges so wide they are useless.",
      "I will start. Illustration, eight years, $680 for a full day of editorial work and $950 for commercial. Two years ago those numbers were $420 and $600, and the only thing that changed was that I read this thread.",
    ],
    replies: [
      {
        handle: "tess-halloway",
        postedAt: "2026-08-06T14:22:00",
        body: [
          "Bookkeeping, six years, $55 an hour with a four-hour minimum. I moved from $40 in January after this thread last year and lost exactly one client, who was the worst one.",
        ],
      },
      {
        handle: "kit-abernathy",
        postedAt: "2026-08-09T10:40:00",
        body: [
          "Type design does not really price by the day, but for the sake of the thread: custom lettering starts at $2,400 for a single wordmark, and a full text family is a five-figure project measured in months.",
          "The number that matters more than the rate is the deposit. Fifty percent up front, non-refundable, and I have not had a project evaporate since I started asking for it.",
        ],
      },
      {
        handle: "emil-strand",
        postedAt: "2026-08-13T11:48:00",
        body: [
          "Twenty-two replies so far. The pattern every year is the same: the people posting the lowest numbers have been working the longest.",
        ],
      },
    ],
  },
  {
    slug: "north-facing-balcony-what-actually-grows",
    title: "North-facing, fourth floor. What actually grows?",
    communitySlug: "balcony-botanists",
    authorHandle: "rosa-linde",
    postedAt: "2026-08-04T08:00:00",
    lastActivityAt: "2026-08-12T20:05:00",
    excerpt:
      "Pinning this. Five years of survey data, sorted by aspect, with the failures column included - because that is the half people need.",
    body: [
      "The light survey has enough north-facing entries now to say something useful, so here it is in one place.",
      "Reliable on a north aspect above the third floor in Marrowfield: ferns of almost any kind, mint that you have accepted will be leggy, chives, parsley, and - surprisingly consistently - chard. Sixty-one members have reported chard surviving a north balcony and only four have lost it.",
      "The failures column is longer and more useful. Tomatoes: forty-two attempts, three successes, all three on a corner balcony with west spill. Basil: do not. Lavender: do not. Rosemary: nine people have tried this every year since 2021 and I would like them to stop.",
    ],
    replies: [
      {
        handle: "tess-halloway",
        postedAt: "2026-08-05T23:14:00",
        body: [
          "The chard thing is real. Mine has been going two winters on a fourth-floor north balcony and I do nothing to it.",
        ],
      },
      {
        handle: "pia-halloran",
        postedAt: "2026-08-12T20:05:00",
        body: [
          "Adding one to the failures: I have now killed rosemary twice. Consider this my resignation from the rosemary attempt.",
        ],
      },
    ],
  },
  {
    slug: "how-do-you-give-a-note-that-is-actually-useful",
    title: "How do you give a note that is actually useful?",
    communitySlug: "basement-tape-club",
    authorHandle: "theo-mwangi",
    postedAt: "2026-07-29T21:10:00",
    lastActivityAt: "2026-08-10T09:30:00",
    excerpt:
      "The heard-before-changed rule is doing a lot of work at listening nights. Writing down why, because a few other communities have asked.",
    body: [
      "Three organizers from other communities have asked how the feedback format works, so here it is written down.",
      "The rule is that the room says what it heard before it says what it would change. In practice that means the first four or five responses to a track are descriptions: the drums felt like they were behind the guitar, the second verse felt shorter than the first, the vocal disappeared under the chorus.",
      "Descriptions are almost always more useful than suggestions, because the person who made the thing already knows their options. What they cannot know is what it sounds like from outside their own head.",
    ],
    replies: [
      {
        handle: "kit-abernathy",
        postedAt: "2026-07-30T08:55:00",
        body: [
          "We arrived at nearly the same thing at crit night from a different direction. Limiting each piece to three responses forces people to spend them on observations rather than redesigns.",
        ],
      },
      {
        handle: "nadia-fell",
        postedAt: "2026-08-10T09:30:00",
        body: [
          "This maps almost exactly onto debugging. “It fails on the third read” is worth more than “you should rewrite the driver”.",
        ],
      },
    ],
  },
  {
    slug: "nine-staircases-in-what-order",
    title: "Nine staircases - in what order?",
    communitySlug: "the-long-way-home",
    authorHandle: "oz-brenner",
    postedAt: "2026-08-08T17:25:00",
    lastActivityAt: "2026-08-13T07:40:00",
    excerpt:
      "Route planning for the September walk in the open, because the obvious order is the worst one and I want to be argued with.",
    body: [
      "The Fennwick stairs are all within a mile of each other, which makes the map order look sensible and feel terrible. Taken north to south you gain almost all the height in the first twenty minutes and then walk downhill for two hours.",
      "The order I am proposing spreads the climbing across the whole route by zigzagging the slope. It adds about half a mile and takes roughly the same time, because nobody has to stop.",
      "If you know these stairs better than I do, tell me now rather than on the day.",
    ],
    replies: [
      {
        handle: "harriet-vance",
        postedAt: "2026-08-09T12:02:00",
        body: [
          "Spreading the climb is the right call for anyone with a knee. The map order would have half the group sitting on a wall by the third set.",
        ],
      },
      {
        handle: "dev-arriaga",
        postedAt: "2026-08-13T07:40:00",
        body: [
          "One request: put the Barrow Lane steps late enough that the light is on the east wall. It is the only genuinely photogenic staircase of the nine.",
        ],
      },
    ],
  },
  {
    slug: "cone-6-copper-red-recipe-from-the-july-firing",
    title: "The copper red from the July firing - full recipe",
    communitySlug: "the-kiln-club",
    authorHandle: "maren-okonjo",
    postedAt: "2026-07-13T20:00:00",
    lastActivityAt: "2026-08-09T16:20:00",
    excerpt:
      "It was an accident, it has now been reproduced twice, and here is everything we know about why it worked.",
    body: [
      "The copper red on tile 61 was not planned. It came from a base glaze that had been sitting mixed for six weeks and a firing that held about twenty minutes longer than intended at the top.",
      "Two members have since reproduced it, both by replicating the long hold rather than the mixing time. That points fairly clearly at the schedule rather than the glaze aging, which is the opposite of what I assumed.",
      "Full recipe and both firing schedules are pinned to the tile wall. If you reproduce it, post what your kiln did - three data points would tell us more than three opinions.",
    ],
    replies: [
      {
        handle: "emil-strand",
        postedAt: "2026-08-09T16:20:00",
        body: [
          "Third reproduction, with the long hold. Slightly more liver than red, which I actually prefer. Tile is on the wall.",
        ],
      },
    ],
  },
  {
    slug: "the-passed-copy-has-gone-missing",
    title: "Passed copy number seven has gone missing",
    communitySlug: "margin-notes",
    authorHandle: "june-castellan",
    postedAt: "2026-08-01T13:30:00",
    lastActivityAt: "2026-08-12T14:05:00",
    excerpt:
      "Four years of annotations in one paperback, last seen heading toward Underhill. Not a crisis, but I would like it back.",
    body: [
      "Copy seven has eleven people’s handwriting in it going back to 2022, including the marginal argument about the second chapter that ran for three pages.",
      "It was last logged as handed over near Underhill Community Hall in June. No accusations - books drift, and this is the first one we have properly lost.",
      "If it turns up in a bag or on a shelf that is not yours, it has a green library sticker on the spine and my name inside the cover.",
    ],
    replies: [
      {
        handle: "wes-okafor",
        postedAt: "2026-08-03T19:44:00",
        body: [
          "I will check the hall’s lost property shelf before Night Class this month. Things sit there for a very long time.",
        ],
      },
      {
        handle: "arun-desai",
        postedAt: "2026-08-12T14:05:00",
        body: [
          "Found. It was behind the piano in the small room at Underhill, which raises questions nobody can answer. Back in circulation next week.",
        ],
      },
    ],
  },
  {
    slug: "returning-after-eight-months-off",
    title: "Returning after eight months off. Where do I start?",
    communitySlug: "slow-mile-collective",
    authorHandle: "harriet-vance",
    postedAt: "2026-08-05T07:20:00",
    lastActivityAt: "2026-08-11T20:55:00",
    excerpt:
      "The question we get most often, answered once properly so I can point people at it instead of retyping it every week.",
    body: [
      "The honest answer is: slower and shorter than you think, for longer than you want.",
      "The return block we run twice a year is six weeks and starts at intervals of one minute running to two minutes walking. Experienced runners find the first fortnight insulting and the fourth week about right, which is the whole design.",
      "You do not need to wait for a block to start. Come to any Sunday, walk the loop, and leave when you want to. Nobody will ask why and nobody will time you.",
    ],
    replies: [
      {
        handle: "oz-brenner",
        postedAt: "2026-08-06T18:10:00",
        body: [
          "Can confirm the walking part is unremarkable. I walked the whole loop for two months after a foot injury and not one person mentioned it.",
        ],
      },
      {
        handle: "noor-tamimi",
        postedAt: "2026-08-11T20:55:00",
        body: [
          "The no-pace-talk rule is the only reason I ever came to a second session. Worth saying out loud more often.",
        ],
      },
    ],
  },
  {
    slug: "power-first-always-power",
    title: "Power first. Always power.",
    communitySlug: "tiny-machines",
    authorHandle: "nadia-fell",
    postedAt: "2026-07-28T19:05:00",
    lastActivityAt: "2026-08-08T12:35:00",
    excerpt:
      "Eight clinics in, here is the triage order that resolves about seven problems in ten before anyone opens a code editor.",
    body: [
      "Across eight solder clinics we have seen roughly two hundred non-working boards. The distribution is remarkably stable.",
      "About half are power: a supply that cannot deliver the current, a regulator running hot, or a board browning out the moment a motor starts. About a fifth are physical connections, usually a cold joint that everyone standing nearby can see and the owner cannot. The rest are genuinely code, and a handful are dead components.",
      "So the clinic order is power, connections, code. It feels insulting when you have spent a weekend on the firmware. It is right about seventy percent of the time.",
    ],
    replies: [
      {
        handle: "theo-mwangi",
        postedAt: "2026-08-08T12:35:00",
        body: [
          "Identical in live sound. Cable, then connector, then desk, then blame the musician. In that order, without exception.",
        ],
      },
    ],
  },
  {
    slug: "what-should-night-class-teach-next",
    title: "What should Night Class teach next?",
    communitySlug: "night-class",
    authorHandle: "wes-okafor",
    postedAt: "2026-08-10T18:45:00",
    lastActivityAt: "2026-08-13T21:15:00",
    excerpt:
      "The ask board for autumn is open. Post what you want to learn, and whether you would be willing to teach something you learned recently.",
    body: [
      "October is bookbinding and November is provisionally knife sharpening, which would be the second time this year. The board decides, so if that is not what people want, say so.",
      "The other half of this post is the harder ask. Every session needs a teacher who learned the thing recently, and recent learners are exactly the people least likely to volunteer.",
      "If you have picked something up in the last two or three years and could hold a room for two hours, you are more qualified than you think.",
    ],
    replies: [
      {
        handle: "lucia-brant",
        postedAt: "2026-08-12T10:00:00",
        body: [
          "From the Commonry side: the recent-learner rule is the single most copied idea on the platform. Four other communities have adopted some version of it this year.",
        ],
      },
      {
        handle: "maren-okonjo",
        postedAt: "2026-08-13T21:15:00",
        body: [
          "I will teach kiln-free surface decoration if there is appetite. Learned it two years ago and still remember exactly which bit made no sense.",
        ],
      },
    ],
  },
  {
    slug: "three-hours-is-the-whole-commitment",
    title: "Three hours is the whole commitment. Please stop apologizing.",
    communitySlug: "saturday-shift",
    authorHandle: "noor-tamimi",
    postedAt: "2026-08-07T12:00:00",
    lastActivityAt: "2026-08-09T09:12:00",
    excerpt:
      "A note about the messages I keep receiving from people explaining why they missed a shift.",
    body: [
      "I have had nine messages this month from members apologizing for missing a shift. Every one of them was unnecessary and I would like to retire the habit.",
      "The commitment is three hours a month, and it is complete. Missing one is not a lapse, it is the design working. Volunteering that treats absence as failure is exactly how organizations burn through people.",
      "Come when you can. Skip when you cannot. The count gets posted either way.",
    ],
    replies: [
      {
        handle: "rosa-linde",
        postedAt: "2026-08-09T09:12:00",
        body: [
          "This is why I have stayed two years. Every other thing I volunteered for eventually wanted a committee.",
        ],
      },
    ],
  },
  {
    slug: "shooting-on-a-phone-and-being-taken-seriously",
    title: "Shooting on a phone and being taken seriously",
    communitySlug: "golden-hour-society",
    authorHandle: "dev-arriaga",
    postedAt: "2026-08-02T16:30:00",
    lastActivityAt: "2026-08-13T13:20:00",
    excerpt:
      "A third of this group shoots on a phone and they keep making the best frames of the night. A note for anyone who has been hesitating.",
    body: [
      "At the last print night, four of the eleven prints on the wall were phone photographs. Nobody could tell which until the names came off at the end, which is the entire reason we cover them.",
      "If you have been putting off coming on a walk because of what you would be carrying, please stop. The constraint of a fixed lens and no controls has produced more interesting work in this group than any amount of glass.",
      "The one thing worth doing is turning off whatever your phone calls its scene enhancement. It is the only setting that consistently ruins blue hour.",
    ],
    replies: [
      {
        handle: "oz-brenner",
        postedAt: "2026-08-04T09:50:00",
        body: [
          "I walked with this group for a year before I owned a camera. Nobody ever asked once.",
        ],
      },
      {
        handle: "kit-abernathy",
        postedAt: "2026-08-13T13:20:00",
        body: [
          "The scene enhancement note is correct and applies to shop signage too. It turns every red into the same red.",
        ],
      },
    ],
  },
];
