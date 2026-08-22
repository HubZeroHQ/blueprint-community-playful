# Commonry - HubZero Community Blueprint

A HubZero Focused Blueprint pairing the **Community** architecture with the **Playful** design language.

Release 1.1.0 targets **Blueprint Core 2.1.0** and the **Blueprint Base 2.1.1** contract.

It is demonstrated through **Commonry**, a member-driven directory where local interest groups publish who they are, when they meet, and what happens when you show up.

> **Commonry does not exist.** It is a fictional company created for this blueprint, as are Marrowfield and its districts, and every community, member, gathering, and discussion on the site. Nothing here is adapted from a real organization, person, or place. See [Fictional content](#fictional-content).

![The Commonry home page](docs/screenshots/home.jpg)

---

## What this blueprint demonstrates

A complete community experience, not a marketing page with a directory bolted on:

- **Discovery** - a full community directory, filterable by interest, with each topic view as its own shareable, indexable URL.
- **A signature interaction** - *Common Ground*, on the home page: pick up to three interests and the directory narrows to the groups that share them, ranked by overlap.
- **Participation** - a calendar grouped by month, event detail pages with capacity, cost, access, and what to bring, plus event history.
- **Conversation** - readable discussion threads with replies, participants, and cross-links back into the communities they belong to.
- **Identity** - member profiles connecting people to the communities they organize, the gatherings they host, and the threads they started.
- **Support** - organizer resources, community guidelines, contact routes, and legal pages.

| Events | Community detail |
| --- | --- |
| ![The events calendar](docs/screenshots/events.jpg) | ![A community page](docs/screenshots/community-detail.jpg) |

---

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Verification

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
npm run build      # Production build
```

---

## Folder structure

```text
src/
  app/          Routes, lifecycle states (loading, error, not-found), robots, sitemap, manifest
  components/
    brand/      Logo, brand mark, topic glyph language, illustrated scenes
    community/  Community, event, discussion, and member cards; participation figures
    home/       The Common Ground signature interaction
    layout/     Floating header, footer, page header, breadcrumbs, legal layout
    search/     The client-side directory search
    shared/     Blueprint Base primitives (JsonLd, Reveal, SkipLink)
    ui/         Button, Card, Chip, Avatar, EmptyState, Skeleton, DemoAction
  config/       Site identity, navigation, metadata, environment
  content/      The entire fictional content universe (see below)
  hooks/        Blueprint Base hooks (dismissible surfaces, scroll state, viewport preferences)
  seo/          Metadata factory, defaults, robots, sitemap, JSON-LD schema
  styles/       Base infrastructure tokens and Commonry's Playful design language
  utils/        cn, navigation, accent roles, date formatting
```

### Routes

| Route | Purpose |
| --- | --- |
| `/` | Discovery, the signature interaction, featured activity |
| `/communities` | Full directory; `?topic=<slug>` filters and has its own metadata |
| `/communities/[slug]` | A community: its story, rituals, organizers, events, threads |
| `/events` | Calendar grouped by month, plus event history |
| `/events/[slug]` | A gathering: when, where, cost, capacity, what to bring |
| `/discussions` | Every thread, ordered by recent activity |
| `/discussions/[slug]` | A thread with its replies |
| `/members` | Organizers and members |
| `/members/[handle]` | A member profile and their participation |
| `/search` | Client-side search across the whole directory (`noindex`) |
| `/about` | How Commonry works, its history, FAQs, and the demonstration note |
| `/guidelines`, `/resources`, `/contact`, `/privacy`, `/terms` | Supporting pages |

Dynamic routes declare `dynamicParams = false`, so an unknown slug returns a real `404` rather than a soft-404 page served under `200`.

---

## Customization

Everything that identifies the business is configuration, not implementation.

| Change | Edit |
| --- | --- |
| Name, tagline, URL, contact details, address | `src/config/site.ts` |
| Header and footer navigation | `src/config/navigation.ts` |
| Colors, typography, corners, shadow, motion | `src/styles/theme.css` |
| Communities, members, events, discussions, topics | `src/content/` |
| Resources, stories, FAQs, legal copy | `src/content/` |
| Brand assets | `public/brand/`, `src/app/icon.svg`, `src/app/apple-icon.png`, `public/og.png` |

No component needs editing to rebrand this blueprint. Topic accents are applied through four CSS variables (`--topic`, `--topic-wash`, `--topic-on`, `--topic-text`), so adding a topic never means touching a component.

### Art direction

Commonry is illustrated rather than photographed. Its visual system combines one SVG glyph per topic, compact generated scenes tinted by each community's accent, and a small set of original editorial WebP illustrations for major narrative moments. Every layer shares the same warm paper, rounded geometry, tactile texture, and five-accent palette. This is a deliberate choice: a directory of fictional groups cannot honestly illustrate itself with photographs of people who do not exist, and generic stock photography would flatten thirteen distinct communities into one look. Replace the assets in `public/images/commonry/` and `src/components/brand/Scene.tsx` with real commissioned imagery when adapting this blueprint for a real client.

---

## Honest demonstration

This blueprint has no backend, and it never pretends otherwise.

- **Join, RSVP, follow, and reply** controls open a short note explaining what they would do in a real deployment. Nothing is stored, and no counter changes.
- **Search** filters records already sent to the browser. No request is made and nothing is recorded.
- **Contact** offers `mailto:` addresses instead of a form that would discard what it collected.
- **Figures** are part of a fixed directory snapshot dated `2026-08-14` (`directorySnapshot` in `src/content/index.ts`). "Recent" and "upcoming" labels are measured against that date rather than the clock, so what a visitor reads is stable and identical on the server and in the browser.

See `.hubzero/principles.md` - *Honest Demonstration Over Simulated Functionality*.

---

## Fictional content

Commonry, Marrowfield, and everyone in this repository are invented. Every name, address, phone number, email address, testimonial, and statistic is fictional and was written for this blueprint. Nothing is scraped, copied, or adapted from a real organization, person, or place.

All content lives in `src/content/` and is intended to be replaced.

---

## HubZero Blueprint

This repository is a **HubZero Blueprint** - a production-ready foundation, not a finished client website. The business it depicts does not exist.

Canonical engineering, architecture, SEO, and design guidance lives in [`.hubzero/`](./.hubzero) and is managed by the HubZero Blueprint CLI. Do not edit it by hand.

Built on [HubZero](https://hubzero.in).
