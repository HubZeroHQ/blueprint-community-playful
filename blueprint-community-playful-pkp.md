# Identity

- **Blueprint name:** Commonry Community Playful Blueprint
- **Repository:** `HubZeroHQ/blueprint-community-playful`
- **Blueprint package version:** `1.0.0`
- **Blueprint Core version:** `1.6.0`
- **Release commit:** `d18526b` (`feat: complete Commonry community playful blueprint`)
- **Status:** Release-complete, verified, committed, and pushed to `main`
- **Architecture:** Community
- **Design language:** Playful
- **Reference brand:** Commonry, a wholly fictional member-run community directory
- **Primary implementation:** Next.js App Router, React, TypeScript, Tailwind CSS
- **Purpose:** Provide a production-quality HubZero reference implementation for community discovery, participation, discussion, member identity, and organizer support without implying the existence of a backend.

Commonry and its entire content universe are fictional. Marrowfield, its districts, all communities, members, events, discussions, addresses, contact details, quotes, and statistics exist only to demonstrate the blueprint.

# Executive Summary

This blueprint demonstrates the complete public-facing information architecture of a community platform. It is not a social feed or a marketing shell around a directory. The implementation connects community discovery, events, discussions, member profiles, organizer resources, guidelines, and support content into a coherent exploration path.

The represented product is a member-driven directory in which independent local groups publish their purpose, rituals, meeting cadence, organizers, gatherings, and discussions. The central product question is not “how do we maximize sign-ups?” but “how can a visitor understand where they belong and what showing up entails?” The `CommonGround` interaction answers that question by matching selected interests to real entries in the static directory.

The blueprint exists to solve several recurring engineering problems in community products:

- Modeling interconnected community, member, event, topic, and discussion records without duplicating relationship logic in pages.
- Generating indexable detail routes and structured metadata from the same source data used for rendering.
- Keeping server output deterministic despite relative dates, local wall-clock event times, seeded visual variants, and client-side interactions.
- Demonstrating join, RSVP, follow, and reply controls honestly when no persistence or account system exists.
- Supporting discovery through URL-addressable topic filters and browser-side full-directory search without pretending that an external search service is present.
- Providing complete loading, empty, error, and not-found states with appropriate accessibility semantics.
- Applying a distinctive playful design language without introducing a large animation runtime or turning the interface into a collection of decorative effects.
- Integrating original editorial illustrations while preserving layout stability, responsive cropping, and server rendering.

The result is a reusable community architecture with a fully authored reference content graph and a deliberate separation between static product demonstration and capabilities that require production services.

# Technical Overview

## Application architecture

The application uses Next.js 16.2.10 with the App Router, React 19.2.4, and TypeScript. The default is Server Components. Client Components are limited to interaction boundaries that need browser state:

- `SiteHeader` for scroll state and the mobile drawer.
- `CommonGround` for interest selection and client-side ranking.
- `SearchExplorer` for browser-side text and type filtering.
- `DemoAction` for expandable demonstration notes.
- `Reveal`, `useInView`, and `useReducedMotion` for viewport and preference-aware motion.
- The root error boundary, as required by Next.js.

There are no route handlers, API routes, server actions, database clients, authentication providers, or persistence layers.

## Routing

The route structure represents the complete community journey:

| Route | Responsibility | Rendering notes |
| --- | --- | --- |
| `/` | Discovery overview, Common Ground, featured communities, events, discussions, member stories | Static |
| `/communities` | Directory and topic filtering | Server-rendered; reads `searchParams` |
| `/communities/[slug]` | Community story, rituals, organizers, events, discussions, related groups | Statically generated |
| `/events` | Upcoming calendar grouped by month and recent event history | Static |
| `/events/[slug]` | Event logistics, capacity, host, community, attendance action | Statically generated |
| `/discussions` | Threads ordered by activity | Static |
| `/discussions/[slug]` | Thread body, replies, participants, related community | Statically generated |
| `/members` | Organizer and member directory | Static |
| `/members/[handle]` | Member identity, communities, hosting, and discussion activity | Statically generated |
| `/search` | Cross-domain client-side directory search | Static and `noindex` |
| `/about` | Product philosophy, history, member stories, FAQ, demonstration disclosure | Static |
| `/guidelines` | Community conduct content | Static |
| `/resources` | Organizer guides, policies, checklists, and templates | Static |
| `/contact` | Role-based `mailto:` contact paths | Static |
| `/privacy`, `/terms` | Fictional legal demonstration content | Static |
| `/_not-found` | Commonry-specific recovery route | Static and `noindex` |

Every dynamic detail family implements `generateStaticParams()` and sets `dynamicParams = false`. Unknown slugs therefore return an actual 404 instead of a soft 404. Detail routes still guard with `notFound()` so invalid content access remains explicit.

The production build emits 77 pages and assets. `/communities` is the only page shown as dynamic by the build because it reads query parameters on the server. Topic selections are links such as `/communities?topic=gardening`, not hidden client state, so filtered views are refreshable, shareable, and individually described by generated metadata.

## Rendering and hydration

The content graph is imported directly by Server Components at build or request time. Derived collections are calculated in `src/content/index.ts`; pages do not perform network requests.

Hydration-sensitive values are designed to be stable:

- `directorySnapshot` is fixed at `2026-08-14`. Upcoming, past, recent, and relative labels are derived from that snapshot rather than the current clock.
- Local event timestamps are parsed arithmetically by `src/utils/datetime.ts`. The code intentionally avoids interpreting wall-clock strings through the visitor's timezone.
- Seeded accents and scene variants use deterministic string hashes, never randomness.
- `useInView` begins with the same `false` state on the server and first client render, then updates after mount.
- `useReducedMotion` uses `useSyncExternalStore` with a stable server snapshot.

This makes the first client render match server markup and avoids timezone, random-value, and media-query hydration failures.

## Data flow

All fictional records live in `src/content/` as typed TypeScript arrays. The model includes:

- 13 topics.
- 13 communities.
- 16 member profiles.
- 17 events.
- 12 discussions with nested replies.
- 8 organizer resources.
- 4 member stories.
- 8 FAQs.

`src/content/types.ts` defines the domain interfaces. `src/content/index.ts` is the read model and relationship layer. It creates maps for constant-time lookups and exports derived selectors such as:

- `requireCommunity`, `requireMember`, and `requireTopic` for relationships guaranteed by the model.
- `upcomingEvents`, `pastEvents`, and per-community event selectors.
- Discussions ordered by last activity, plus started/replied-to selectors.
- Participant de-duplication with author-first ordering.
- Community organizers and member-community relationships.
- Related-community ranking by topic overlap and member count.
- Directory totals and unique neighborhood counts.

The `require*` helpers throw during rendering when an internal reference is broken. A missing referenced record is treated as a content-integrity defect that should fail the build, not as optional UI.

## Component organization

- `src/components/brand/`: logo, brand mark, topic glyphs, deterministic scenes, and generated editorial imagery.
- `src/components/community/`: domain cards and participation statistics.
- `src/components/home/`: the Common Ground signature interaction.
- `src/components/layout/`: container, page, section rhythm, headers, breadcrumbs, navigation, footer, and legal layout.
- `src/components/search/`: browser-side search experience.
- `src/components/shared/`: Blueprint Base mechanisms such as JSON-LD, reveal state, and skip navigation.
- `src/components/ui/`: buttons, cards, chips, avatars, skeletons, empty states, and honest demo actions.

Domain components accept domain objects rather than duplicating display fields. They resolve related records through the content layer and receive accent roles through CSS custom properties.

## Styling

Styling uses Tailwind CSS 4 plus CSS custom properties. `src/styles/tokens.css` contains the neutral Blueprint Base layer. `src/styles/theme.css` layers Commonry's identity over it. The theme overrides are repeated unlayered in `:root` where necessary because unlayered Blueprint Base tokens would otherwise win over variables emitted inside Tailwind's theme cascade layer.

There is no CSS-in-JS runtime. Dynamic visual roles are passed through inline CSS variables generated by `accentStyle()`, while layout and state styles remain in utilities and theme CSS.

## Accessibility

Accessibility is treated as component behavior rather than a separate mode:

- A skip link targets `#main-content`.
- Navigation uses semantic landmarks and `aria-current="page"`.
- Breadcrumbs include visible navigation and `BreadcrumbList` JSON-LD.
- Topic and search filters use `fieldset`, `legend`, labeled controls, and `aria-pressed`.
- Dynamic result counts and state changes use polite live regions.
- Loading skeletons expose one `role="status"` announcement while hiding individual shapes.
- `DemoAction` links its trigger and explanation using `aria-expanded` and `aria-controls`.
- Decorative SVG scenes are hidden from assistive technology; editorial images have contextual alt text, while the reusable empty-state image is decorative when the adjacent copy already communicates the state.
- Focus-visible styling is globally defined with a high-contrast grape outline.
- Error and not-found routes preserve heading hierarchy and keyboard-reachable recovery links.
- Color-selected states also expose symbols and ARIA state, so color is not the sole indicator.

## Animation philosophy

Motion communicates hierarchy, state change, or interaction feedback. The system uses short CSS transitions and small spring-like transforms rather than a motion library.

- `Reveal` only publishes `data-state`; the active design language owns opacity, transform, timing, and easing.
- Intersection Observer triggers one-time section reveals.
- Common Ground results use a short staggered pop animation after selection.
- Buttons and cards lift, compress, or rotate slightly on hover/active states.
- The brand mark can wiggle on hover.
- Ambient drift is opt-in and gated by `prefers-reduced-motion: no-preference`.

The global reduced-motion rule collapses animation and transition durations and disables smooth scrolling. Individual motion utilities also use Tailwind's `motion-reduce` and `motion-safe` variants.

## Responsive strategy

The design is mobile-first. The shared container limits content to 78rem, while page sections use named spacing modes rather than ad hoc padding overrides.

Key responsive behavior includes:

- Desktop navigation condenses into a descriptive mobile/tablet drawer below the `lg` breakpoint.
- The drawer locks body scrolling, closes on Escape and navigation, and preserves active-route state.
- Page headers optionally become text/art split layouts from `md` upward and collapse to a single column below that breakpoint.
- Directory and content cards progress from one to two to three columns according to content density.
- Detail pages use responsive main/sidebar compositions.
- Touch targets remain large and pill-shaped.
- Images reserve intrinsic space and use explicit `sizes` and placement-specific aspect ratios.
- `overflow-x: clip` protects the document from decorative overflow; horizontal-scroll behavior is limited to intentional local containers.

# Design System

## Typography

Commonry uses two fonts loaded through `next/font/google`:

- **Fraunces** for display typography, with `SOFT` and `WONK` axes enabled. It provides a slightly irregular editorial voice for headings, figures, and labels.
- **Nunito** for navigation, body copy, controls, and metadata. Its rounded forms support the approachable interaction language while remaining legible at listing density.

Display headings generally use tight tracking and balanced wrapping. Body text uses relaxed leading and constrained measure. The font variables are exposed as `--font-display` and `--font-sans`.

## Spacing

The layout uses breathable section spacing and a 78rem container. `Section` provides named modes:

- `default`: standard page-section rhythm.
- `tight`: compressed separators and statistical bands.
- `flush`: no top padding when a block continues directly from the preceding header.
- `none`: caller-controlled exceptional layouts such as the not-found hero.

This avoids Tailwind precedence errors caused by trying to cancel responsive padding with unrelated utilities.

## Color

The base palette is warm and paper-like:

- Ink: `#241C31`
- Soft ink: `#5A5069`
- Faint ink: `#8A819A`
- Paper: `#FFF7EF`
- Deep paper: `#FBEADE`
- Surface: white

Five semantic interest accents identify topics:

- Grape: `#6B4BF5`
- Tangerine: `#FF7A45`
- Lagoon: `#12B5A5`
- Sunbeam: `#FFC53D`
- Blush: `#FF5C93`

Each accent has four roles: full-strength fill/border, wash surface, on-accent text, and darkened accent text. Components consume `--topic`, `--topic-wash`, `--topic-on`, and `--topic-text`, so they never branch on a topic name. The `on` and text roles are specifically tuned to maintain readable contrast rather than assuming white text works on every accent.

## Layout

The layout language combines clear reading order with modest asymmetry:

- Floating pill navigation.
- Split hero and illustrated page headers.
- Rounded content cards with consistent internal rhythm.
- Offset or varied visual compositions rather than rigid repetition.
- Generous negative space around editorial art.
- Soft section background changes instead of heavy dividers.

The layout remains information-first. Illustration is concentrated in narrative moments; dense directory content continues to use compact deterministic scenes and glyphs.

## Component language

Components are rounded, tactile, and lightly elevated. Cards use soft tinted shadows rather than black elevation. Buttons are pill-shaped. Borders are warm hairlines. Topic glyphs share a 24-unit grid, 1.75 stroke weight, and rounded caps/joins.

The Commonry mark is three overlapping circles representing shared ground. The favicon, application icon, navigation mark, brand asset, and Open Graph identity derive from that system. Generated art does not replace or reinterpret the logo.

## Interaction patterns

- Hover states use slight lift, border tint, or a small glyph rotation.
- Active buttons compress to simulate physical touch.
- Selected chips use semantic topic colors and explicit checkmarks.
- Cards use a single accessible link stretched across the card target.
- Expandable demo notes remain in document flow rather than using ephemeral toast messages.
- Search and Common Ground update immediately from local records and announce result changes.
- Navigation active state is path-derived with a shared helper.

# Features

## Common Ground interest matching

**Purpose:** Help a visitor identify communities that overlap with up to three interests.

**Implementation:** A focused Client Component receives the full topic and community arrays from the server. It stores up to three topic slugs, replacing the oldest when a fourth is chosen. Communities are scored by overlap across primary and related topics, then sorted by overlap and member count and limited to six results.

**Engineering considerations:** No request or persistence occurs. `useMemo` contains derived maps and ranking work. Controls expose `aria-pressed`; the result region is live; animations respect reduced motion. The UI states clearly that matching uses the fixed directory snapshot.

## Community directory and topic URLs

**Purpose:** Provide browsable, shareable community discovery.

**Implementation:** `/communities` filters on the server using the `topic` query parameter. Each topic is a real link. `generateMetadata()` creates topic-specific title, description, canonical URL, and keywords. Unknown topic filters return a recovery-oriented empty state and are marked `noindex`.

**Engineering considerations:** URL state supports refresh, sharing, crawling, and browser history without client synchronization code. The tradeoff is that query changes are navigations rather than instant local chip state.

## Community detail

**Purpose:** Explain what a group is, what it does, how it meets, and who runs it.

**Implementation:** Static detail pages assemble story paragraphs, rituals, logistics, organizers, upcoming and past events, discussions, related topics, and related communities from content selectors.

**Engineering considerations:** Relationships fail fast through `require*` helpers. The route emits organization structured data and a real 404 for unknown slugs. Join behavior uses `DemoAction` rather than fake membership state.

## Event calendar and event detail

**Purpose:** Make participation practical by publishing time, duration, venue, cost, capacity, and what to bring.

**Implementation:** Events are separated against `directorySnapshot`, sorted, and grouped by calendar month. Detail pages show community and host relationships, capacity state, logistics, descriptive content, and Event JSON-LD.

**Engineering considerations:** Date functions avoid environment locale and timezone dependence. Online and in-person events produce different schema locations. RSVP actions do not mutate attendance.

## Discussion index and threads

**Purpose:** Make community knowledge readable before account creation.

**Implementation:** Discussions are globally sorted by last activity. Detail pages render the author, body, replies, unique participants, community context, and reply demonstration. `DiscussionForumPosting` schema includes visible comments and accurate comment counts.

**Engineering considerations:** The thread model is intentionally read-only. Participant ordering is deterministic, and structured data does not invent ratings or engagement metrics.

## Member directory and profiles

**Purpose:** Connect identity to organizing and participation.

**Implementation:** The directory distinguishes organizers from regular members. Detail pages derive joined communities, organized communities, hosted events, started discussions, and replied-to discussions.

**Engineering considerations:** Avatars are deterministic patterns derived from handles, so fictional people do not require fabricated photography. Follow controls remain honest demo actions. Person JSON-LD reflects only visible profile relationships.

## Cross-domain search

**Purpose:** Search communities, events, discussions, and members from one interface.

**Implementation:** The server flattens domain records into a common `SearchRecord` shape with precomputed lowercase haystacks. `SearchExplorer` filters those records by multi-term AND matching and optional record kinds in the browser.

**Engineering considerations:** Search has no network dependency, analytics, or index. The page is `noindex`, omitted from the sitemap, and disallowed in robots. Search state is ephemeral and intentionally not encoded in the URL.

## Organizer support, guidelines, and contact

**Purpose:** Complete the non-directory responsibilities of a community platform.

**Implementation:** Resources are typed content objects rendered as guides, checklists, templates, and policies. Guidelines and legal pages use shared layouts. Contact routes use role-specific `mailto:` links.

**Engineering considerations:** There is no form that discards submissions and no fake resource-download system. Content is ready to be replaced when adapting the blueprint.

## Honest demonstration actions

**Purpose:** Show where production mutations belong without claiming they happened.

**Implementation:** `DemoAction` toggles an inline explanation of what join, RSVP, follow, or reply would do in a deployment with accounts.

**Engineering considerations:** No counters change and nothing survives refresh. Inline disclosure is accessible and inspectable, unlike a transient success toast that would imply persistence.

## Lifecycle states

**Purpose:** Provide complete behavior outside the successful route state.

**Implementation:** App-level and route-level loading pages use geometry-matched skeletons. Empty results use a shared illustration and recovery action. The error boundary logs through the shared logger and offers reset/home/contact paths. The not-found page uses Commonry-specific editorial art and directory suggestions.

**Engineering considerations:** Skeletons reserve approximate final geometry. Status text is announced once. The error boundary does not expose stack traces; it may display the framework digest as a support reference.

## SEO and discovery infrastructure

**Purpose:** Make all public content discoverable without duplicating route knowledge.

**Implementation:** `createMetadata()` composes canonical, Open Graph, Twitter, robots, keywords, and absolute titles. Sitemap entries are generated from the same topic, community, event, discussion, and member arrays as the pages. Root layout emits Organization and WebSite schema; page-specific schema covers breadcrumbs, communities, events, discussions, people, and FAQs.

**Engineering considerations:** `noindex` pages omit canonical declarations to avoid conflicting indexing signals. Search is excluded from the sitemap. Open Graph uses a verified 1200×630 PNG; favicon, SVG icon, Apple icon, manifest, and metadata all reference the same brand system.

## Illustration system

**Purpose:** Give fictional communities a coherent visual identity without representing invented people through stock photographs.

**Implementation:** The visual layer has three scales:

1. `TopicGlyph` provides one hand-drawn SVG glyph per topic.
2. `Scene` composes five deterministic SVG layouts tinted by topic roles and selected by a stable slug hash.
3. `CommonryIllustration` maps eight original WebP editorial scenes to intrinsic dimensions and responsive `sizes` values.

The generated scenes cover the home hero, community discovery, events, discussions, member identity, Commonry philosophy, empty states, and 404 recovery. They range from 640 to 1536 pixels wide and are optimized for web delivery.

**Engineering considerations:** Intrinsic dimensions prevent layout shift. Above-the-fold assets may opt into priority loading. Meaningful images receive alt text; redundant empty-state art is decorative. The asset set uses one illustration language and does not modify the logo.

# Engineering Decisions

## Static content instead of a simulated backend

The blueprint deliberately uses TypeScript content modules. This makes the product graph inspectable, type-safe, build-time verifiable, and easy to replace. It does not demonstrate live moderation, persistence, authentication, notifications, or multi-user mutation.

**Tradeoff:** The application cannot demonstrate operational workflows. In return, it never misrepresents static behavior as production capability.

## Fixed snapshot instead of the current date

Relative activity and event status are measured against one exported snapshot.

**Tradeoff:** The demo does not age in real time. It gains deterministic screenshots, predictable builds, and identical server/client labels.

## Arithmetic date parsing instead of locale date objects

Marrowfield events are stored as local wall-clock strings. Manual parsing prevents a visitor's timezone from moving an event to another time or day.

**Tradeoff:** The code assumes one fictional offset for schema output and is not a general timezone engine. A production adaptation should use a real IANA timezone and a suitable date library or Temporal.

## URL-based directory filtering, local search

Topic filtering is indexable server URL state; broad text search is ephemeral browser state.

**Tradeoff:** The two discovery surfaces use different state models because they have different product and SEO purposes. This avoids forcing every interaction through either server navigation or client state.

## Static generation with closed dynamic route sets

Known content pages are prebuilt and unknown slugs return 404.

**Tradeoff:** New records require a build. This is appropriate for a content snapshot and provides fast, predictable detail pages.

## Server Component default with narrow client islands

Most pages and cards are server-rendered. Browser JavaScript is isolated to filtering, navigation state, demo disclosure, and reveal behavior.

**Tradeoff:** Interactive features receive serialized record data, but the site avoids converting the full application into a client bundle.

## CSS role variables for topic theming

Topic colors are mapped once to semantic custom properties.

**Tradeoff:** Inline custom properties are required at themed roots, but components remain independent of the content taxonomy and adding a topic does not require component edits.

## Deterministic generated visuals

Member accents, avatar patterns, and compact scenes are hashed from stable identifiers.

**Tradeoff:** Visual variety is bounded by a small variant library. It remains hydration-safe and ensures a record never changes appearance between pages.

## Editorial illustration over photography

Fictional communities are represented through original art rather than stock images.

**Tradeoff:** The result is ethically consistent and brand-coherent, but adopters serving real communities should replace the illustrations with commissioned work or consented photography as appropriate.

## No new motion dependency

The playful motion language is implemented with CSS and existing observer hooks.

**Tradeoff:** The choreography is intentionally modest. Bundle cost and runtime complexity stay low.

# Reusable Patterns

- Typed content graph plus a centralized read-model module for cross-record relationships.
- Fail-fast `require*` lookup helpers for build-time content integrity.
- Fixed demonstration snapshot for stable relative-time UI.
- Timezone-independent wall-clock parsing for SSR consistency.
- `dynamicParams = false` plus static param generation for hard 404 semantics.
- Metadata factory with explicit `noindex` behavior and canonical suppression.
- Sitemap generation from domain records rather than a manually synchronized URL list.
- JSON-LD builders that mirror visible data and relationships.
- CSS custom-property role mapping for taxonomy-driven theming.
- Deterministic seeded variants for avatars and illustrations.
- Mechanism/design separation in `Reveal`: JavaScript publishes state; CSS defines motion.
- Server-built browser-search records with client-only filtering.
- Inline honest-demo disclosures for unavailable mutations.
- Named section-spacing modes to prevent responsive utility conflicts.
- Central intrinsic-dimension registry for generated imagery.
- Accessible stretched-link cards with one semantic target.
- Shared loading, empty, error, and not-found patterns designed as first-class routes.

# Lessons Learned

- Community information architecture is relationship-heavy. Centralizing relationships is more reliable than letting each page reconstruct them.
- A deterministic reference date is critical for long-lived blueprints. Current-time logic makes documentation screenshots, tests, and server rendering decay.
- “Static” does not mean “incomplete.” A static blueprint can demonstrate sophisticated discovery and information architecture if it is honest about persistence boundaries.
- Query parameters are a better fit than local state when a filter represents a shareable content view.
- Search and directory filtering should not automatically share an implementation; indexing and state-lifetime requirements differ.
- Generated visuals need the same engineering discipline as code: a coherent art direction, real placement requirements, intrinsic sizing, compression, alt semantics, and an unused-asset audit.
- Playful design benefits from repeated small feedback moments more than large cinematic animations.
- Semantic color roles are safer than placing raw palette values throughout components, particularly when multiple accents need different on-color text.
- Framework lifecycle routes deserve the same hierarchy, accessibility, recovery paths, and visual identity as primary pages.
- Structured data should be assembled from the same records rendered on the page. Separate SEO content models drift and invite unsupported claims.

# Notable Components

## `CommonGround`

The signature discovery client island. Owns interest selection, replacement-at-limit behavior, overlap scoring, stable ranking, accessible control state, animated result entry, and honest disclosure of its local-only data model.

## `SearchExplorer`

Filters a normalized cross-domain record set. Supports multi-term AND matching, kind toggles, live counts, empty recovery, and no network access.

## `SiteHeader`

Implements floating navigation, independent raised and drawer state, responsive desktop/mobile composition, active-route semantics, body scroll locking, Escape handling, and drawer closure on navigation.

## `PageHeader` and `SectionHeading`

Establish consistent hierarchy, navigation offset, breadcrumbs, optional page controls, topic accent propagation, and optional responsive editorial art.

## `DemoAction`

The central honest-demonstration primitive. It turns unavailable write operations into accessible inline explanations without modifying data.

## `CommonryIllustration`

A typed registry and renderer for generated WebP art. It centralizes filenames, dimensions, responsive hints, priority behavior, frame treatment, and alt requirements.

## `Scene`

Creates lightweight deterministic card art from a stable seed, topic glyph, and topic CSS roles. It supplies visual variety without additional asset requests.

## `TopicGlyph`

Defines the shared line-art vocabulary for all 13 interests. Glyphs are decorative because their topic names always appear adjacent.

## `CommunityCard`, `EventCard`, `DiscussionCard`, and `MemberCard`

Convert typed records into consistent, semantically structured directory units. They resolve relationships through the content layer and use the shared card, avatar, glyph, date, and accent infrastructure.

## `Reveal`

An SSR-safe adapter between Intersection Observer state, reduced-motion preference, and blueprint-owned CSS choreography.

## `CardSkeletonGrid` and `PageSkeletonHeader`

Reusable loading geometry that mirrors real directory layouts and announces one concise status.

## SEO builders

`createMetadata`, `schema.ts`, and `sitemap.ts` form a coordinated discovery layer. They compose metadata and structured data from the central site configuration and content graph.

# Developer Notes

- Treat `.hubzero/` as immutable Blueprint Core. Do not edit it directly.
- Brand identity lives in `src/config/site.ts`, `src/config/navigation.ts`, `src/styles/theme.css`, `public/brand/`, `public/og.png`, and app icon assets.
- Replace fictional content through `src/content/`; preserve reference integrity among slugs, handles, and relationship arrays.
- When adding a dynamic record, ensure its content array is exported through `src/content/index.ts`. Static params, sitemap entries, and selectors derive from those arrays.
- Use `require*` only for relationships the model guarantees. Use `get*` when absence is a valid route or filter state.
- Keep `directorySnapshot` stable for demonstrations. If adapting to live data, replace the snapshot-derived selectors as one coordinated change.
- Do not pass wall-clock strings through `new Date()` for display. The current utilities intentionally prevent timezone conversion.
- New topic accents must implement all four roles: full, wash, on-color, and text-safe.
- `CommonryIllustration` is the source of truth for generated image dimensions. Add both the file and registry entry before use.
- Preserve Server Components by default. Do not move static pages or cards behind `"use client"` to simplify a small interaction.
- Search is deliberately browser-only and `noindex`. Adding a real search service requires revisiting URL state, privacy disclosure, indexing behavior, and loading/error states.
- Demo actions must not change counts or imply stored success until a real backend exists.
- Contact remains `mailto:`. Do not add a form without a real delivery path, validation, abuse controls, and privacy handling.
- The repository intentionally has no `LICENSE`; licensing remains a project-level decision.
- Canonical verification commands are `npm run lint`, `npm run typecheck`, and `npm run build`.

# Interesting Engineering

## One content graph drives UI, routes, and SEO

The same records generate navigation destinations, static route parameters, cross-links, counts, relative states, sitemap entries, and structured data. This minimizes the number of systems that can drift independently.

## Determinism is treated as a cross-cutting requirement

Dates, sorting, accents, avatar patterns, scene variants, and first-render media preferences all avoid nondeterministic inputs. Hydration safety emerges from the data and utility design rather than warning suppression.

## Color is a domain relationship

Accent colors encode topic identity across filters, cards, glyphs, page headers, and generated scenes. The four-role variable contract lets color carry meaning while preserving contrast and component reuse.

## Honest absence is implemented as a component

The blueprint does not merely mention that it lacks a backend in documentation. `DemoAction` makes that architectural boundary part of every relevant interaction, ensuring future adaptations must consciously replace it.

## Illustration has two performance tiers

Large narrative scenes are compressed WebP files rendered by `next/image`. High-frequency cards use tiny code-native SVG compositions. The interface gains visual richness without forcing every record to download a unique bitmap.

## Relative time is stable without freezing all date semantics

The application still sorts, groups, and formats realistic event/discussion dates. Only the reference clock is fixed. This preserves meaningful temporal behavior while keeping the blueprint reproducible.

# Limitations

- No authentication, authorization, accounts, sessions, or identity verification.
- No database, API, server actions, content management system, or persistence.
- No real join, leave, RSVP, follow, reply, moderation, notification, or community-creation workflow.
- No transactional email, contact form processing, file uploads, or messaging.
- No live search service, search analytics, typo tolerance, stemming, ranking index, or URL-persisted search query.
- No pagination or virtualization; all datasets are intentionally small enough to render directly.
- No real-time updates, presence, sockets, or optimistic mutation.
- No production moderation queue, reporting system, permissions model, or audit log.
- No localization framework. Content, formatting, schema language, and fictional timezone assumptions are US-English specific.
- `toSchemaDateTime()` uses a fictional fixed `-05:00` offset rather than an IANA timezone and daylight-saving rules.
- The reference snapshot does not advance automatically.
- Dynamic content additions require a rebuild.
- The visual theme is intentionally light and warm-paper based; there is no dark-mode toggle.
- Member avatars are deterministic abstract patterns, not uploaded or consent-managed profile images.
- The mobile drawer supports Escape, scroll lock, active state, and semantic expansion but is not implemented as a modal focus trap.
- There is no dedicated unit, integration, or end-to-end test suite. Release verification currently relies on lint, type checking, production build, and manual production-browser review.
- The included legal text is fictional demonstration content and is not legal advice.
- The included contact domain, address, telephone number, and organization do not exist.
- The repository intentionally has no license decision.

# Suggested Tags

- hubzero
- blueprint
- community
- community-directory
- community-platform
- local-groups
- events
- discussions
- member-profiles
- organizer-tools
- search
- static-content
- honest-demonstration
- nextjs
- app-router
- react
- typescript
- tailwind-css
- server-components
- static-generation
- structured-data
- json-ld
- seo
- accessibility
- responsive-design
- playful-design
- editorial-illustration
- deterministic-rendering
- hydration-safety

# Structured Summary

```yaml
name: Commonry Community Playful Blueprint
type: HubZero focused blueprint
status: release-complete
repository: https://github.com/HubZeroHQ/blueprint-community-playful
technologies:
  - Next.js 16.2.10
  - React 19.2.4
  - TypeScript
  - Tailwind CSS 4
  - CSS custom properties
architecture: community
design_language: playful
domains:
  - community discovery
  - interest directories
  - events
  - discussions
  - member identity
  - organizer support
  - public content SEO
primary_language: TypeScript
platforms:
  - web
  - responsive desktop
  - responsive tablet
  - responsive mobile
difficulty: intermediate-to-advanced
maturity: production-quality reference implementation
key_features:
  - URL-addressable community topic filters
  - Common Ground multi-interest matching
  - community, event, discussion, and member detail pages
  - browser-side cross-domain search
  - typed static content graph
  - honest non-persistent actions
  - lifecycle loading, empty, error, and not-found states
  - generated sitemap and route-aware metadata
  - Organization, WebSite, Breadcrumb, Event, DiscussionForumPosting, Person, and FAQ JSON-LD
  - cohesive SVG and WebP illustration system
engineering_highlights:
  - closed-set static dynamic routes with hard 404 behavior
  - deterministic snapshot-based relative time
  - timezone-independent wall-clock formatting
  - fail-fast content relationship resolution
  - semantic topic color roles through CSS variables
  - Server Component default with isolated client islands
  - progressively enhanced server-rendered reveal markers
  - intrinsic image dimension registry
related_projects:
  - HubZero Blueprint Core 2.1.0
  - HubZero Blueprint Base 2.1.1
keywords:
  - HubZero
  - Commonry
  - community architecture
  - playful design language
  - Next.js App Router
  - static generation
  - community directory
  - deterministic rendering
  - honest demonstration
  - accessibility
  - SEO
  - editorial illustration
```
