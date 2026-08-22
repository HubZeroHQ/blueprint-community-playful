import { site, siteAddressLine } from "@/config/site";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface LegalDocument {
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}

/** Community guidelines - the rules organizers and members are held to. */
export const guidelines: LegalDocument = {
  title: "Community guidelines",
  summary:
    "One page, six rules, and the reasoning behind each. These apply to every community on Commonry, and organizers may add to them but never subtract.",
  updated: "2026-03-02",
  sections: [
    {
      heading: "1. Assume the person is new",
      paragraphs: [
        "Most people reading a thread have never been to one of these gatherings, and many are deciding whether to. Answer the question that was asked, and answer it as though the person asking has no background in the subject at all.",
        "Jargon without explanation, and replies that treat a beginner question as an imposition, are the fastest way to empty a community.",
      ],
    },
    {
      heading: "2. Describe before you prescribe",
      paragraphs: [
        "When responding to someone’s work - a loaf, a photograph, a track, a layout - start with what you actually observed. Suggestions are welcome afterwards and are frequently unnecessary.",
        "This began as a house rule in two communities and worked well enough that it now applies platform-wide.",
      ],
    },
    {
      heading: "3. Publish the practicalities",
      paragraphs: [
        "Every gathering listed on Commonry must state where to meet precisely, when it finishes, what it costs including when that is nothing, and what to bring including when that is nothing.",
        "Organizers should also state access information honestly, including when the answer is unhelpful. A visitor who cannot manage sixty steps needs to know that before they travel, not on arrival.",
      ],
    },
    {
      heading: "4. Nobody chases attendance",
      paragraphs: [
        "Communities may not pressure members about missed gatherings, publish attendance rankings, or make participation a condition of membership.",
        "Reminders about an event a member signed up for are fine. Follow-ups about why someone did not come are not.",
      ],
    },
    {
      heading: "5. No selling to the room",
      paragraphs: [
        "Members frequently work in the fields their communities cover, and mentioning that is normal and useful. Using a community primarily as a customer list is not.",
        "The practical test organizers apply: would this post exist if the person had nothing to sell?",
      ],
    },
    {
      heading: "6. Moderation is visible",
      paragraphs: [
        "When a moderator moves, edits, or removes something, the community is told what happened and why. A group that cannot see how a rule was applied will assume it was applied unfairly.",
        "Moderation decisions can be appealed to Commonry directly, and the moderator who made the decision does not review the appeal.",
      ],
    },
    {
      heading: "Reporting something",
      paragraphs: [
        `Report a post to that community’s organizers first - they see it fastest. Anything that crosses between communities, or that you would rather not raise with an organizer, goes to ${site.contact.moderation}.`,
        "Reports are read by a person. Reports about serious harm are prioritized over everything else on the platform.",
      ],
    },
  ],
};

export const privacy: LegalDocument = {
  title: "Privacy",
  summary: `What ${site.name} would collect, why, and how long it would keep it.`,
  updated: "2026-01-15",
  sections: [
    {
      heading: "What this policy covers",
      paragraphs: [
        `This policy describes how ${site.name} handles personal information for members, organizers, and visitors of ${site.url}.`,
        "Communities on Commonry may collect additional information for their own gatherings - a dietary requirement for a tasting, an access need for a walk. That information belongs to the community that collected it and is governed by its own organizers.",
      ],
    },
    {
      heading: "What we collect",
      paragraphs: [
        "Only what a directory needs to function:",
      ],
      list: [
        "Account details - the name you choose to display, an email address, and your neighborhood if you provide one.",
        "Membership records - which communities you have joined and which gatherings you have said you are attending.",
        "Content you post - threads, replies, and event descriptions, which are public by design.",
        "Basic delivery logs - enough to keep the service running and to investigate abuse.",
      ],
    },
    {
      heading: "What we do not do",
      paragraphs: [
        "Commonry does not sell personal information, does not run advertising, and does not share member data with the venues that fund the platform. Venues receive booking counts, never names.",
        "There is no behavioral profiling and no third-party analytics that follows members between sites.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "Account records are held for as long as the account is open, and for 30 days afterwards to allow recovery. Delivery logs are held for 90 days.",
        "Posts made in a community remain readable after an account closes, attributed to a closed account rather than a name, so that threads other members relied on do not develop holes.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        `Members can export their own data, correct it, or close an account from account settings. To ask for something removed that you cannot remove yourself, write to ${site.contact.email}.`,
        "Requests are answered within 30 days.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        `${site.name}, ${siteAddressLine}. Questions about this policy go to ${site.contact.email}.`,
      ],
    },
  ],
};

export const terms: LegalDocument = {
  title: "Terms",
  summary: `The agreement between ${site.name} and the people who use it.`,
  updated: "2026-01-15",
  sections: [
    {
      heading: "Using Commonry",
      paragraphs: [
        `${site.name} is free to use for members and organizers. You need to be 16 or older to hold an account, and you are responsible for what is posted from it.`,
        "Accounts are personal. Organizers may share responsibility for a community, but not a login.",
      ],
    },
    {
      heading: "Communities and gatherings",
      paragraphs: [
        "Communities are run by their organizers, not by Commonry. Organizers are responsible for their gatherings, including the venue, the safety of the activity, and any money collected.",
        "Commonry lists gatherings and does not host, insure, or supervise them. Where a community asks for a materials contribution, that money goes to the community directly.",
      ],
    },
    {
      heading: "Content you post",
      paragraphs: [
        "You keep ownership of everything you write. By posting you give Commonry permission to display it on the platform and in search results, which is what makes threads findable by the people who need them.",
        "Do not post anything you do not have the right to share, and do not post anything that breaches the community guidelines.",
      ],
    },
    {
      heading: "Suspension and removal",
      paragraphs: [
        "Commonry may remove content or suspend an account that breaches the guidelines or these terms. Serious breaches may result in immediate removal.",
        "Where a community is wound down, its discussions are archived and remain readable rather than deleted, unless a legal obligation requires otherwise.",
      ],
    },
    {
      heading: "Availability",
      paragraphs: [
        "The service is provided as it stands. Commonry does not guarantee uninterrupted availability and is not liable for a gathering that was cancelled, moved, or turned out differently from its description.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "Material changes to these terms are announced to members at least 30 days before they take effect.",
        `Questions go to ${site.contact.email}.`,
      ],
    },
  ],
};
