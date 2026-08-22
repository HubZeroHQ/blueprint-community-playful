import { cn } from "@/utils/cn";

/**
 * Commonry's icon language: one hand-drawn glyph per topic, all built from the
 * same 24-unit grid, the same 1.75 stroke weight, and the same rounded caps.
 * They stand in for photography throughout the site - a directory of hobby
 * communities is better served by a consistent drawn language than by stock
 * images of people who do not exist.
 */
const paths: Record<string, React.ReactNode> = {
  // Making - a pot on a wheel.
  making: (
    <>
      <path d="M7.5 8.5c0-1.7 2.9-3 6.5-3s6.5 1.3 6.5 3c0 2.6-2 4.1-2 6.5 0 2 1.2 3 1.2 4.5H8.3c0-1.5 1.2-2.5 1.2-4.5 0-2.4-2-3.9-2-6.5Z" />
      <path d="M4 19.5h16" />
      <path d="M6.5 22.5h11" />
    </>
  ),
  // Photography - an aperture.
  photography: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v8l6.9 4" />
      <path d="M5.1 16 12 12 5.1 8" />
      <path d="M12 20v-8" />
    </>
  ),
  // Food - a jar with a rising ferment.
  food: (
    <>
      <path d="M7 7.5h10v11a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18.5v-11Z" />
      <path d="M6 4.5h12" />
      <path d="M7 14c1.6-1.4 3.3-1.4 5 0s3.4 1.4 5 0" />
    </>
  ),
  // Local exploration - public stairs.
  outdoors: (
    <>
      <path d="M3 20.5h4v-4h4v-4h4v-4h5" />
      <path d="M3 20.5V21" />
      <circle cx="19.5" cy="6" r="2.5" />
    </>
  ),
  // Technology - a small board.
  technology: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" />
      <path d="M10.5 10.5h3v3h-3z" />
      <path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
    </>
  ),
  // Books - an open book with a margin note.
  books: (
    <>
      <path d="M12 7.5C10.3 6 8.2 5.4 4.5 5.5v12c3.7-.1 5.8.5 7.5 2 1.7-1.5 3.8-2.1 7.5-2v-12c-3.7-.1-5.8.5-7.5 2Z" />
      <path d="M12 7.5v12" />
      <path d="M15.5 10.5h2.5M15.5 13.5h2" />
    </>
  ),
  // Music - a cassette.
  music: (
    <>
      <rect x="3.5" y="6.5" width="17" height="11" rx="2.5" />
      <circle cx="9" cy="12" r="1.75" />
      <circle cx="15" cy="12" r="1.75" />
      <path d="M7.5 17.5l1.5-2.5h6l1.5 2.5" />
    </>
  ),
  // Gardening - a cutting in a pot.
  gardening: (
    <>
      <path d="M7 13.5h10l-1 6.5a1.5 1.5 0 0 1-1.5 1.3h-5A1.5 1.5 0 0 1 8 20l-1-6.5Z" />
      <path d="M12 13.5V8" />
      <path d="M12 9c-2.6 0-4-1.4-4-4 2.6 0 4 1.4 4 4Z" />
      <path d="M12 10.5c2.4 0 3.7-1.3 3.7-3.7-2.4 0-3.7 1.3-3.7 3.7Z" />
    </>
  ),
  // Design - a letterform on a baseline.
  design: (
    <>
      <path d="M6 17.5 12 5l6 12.5" />
      <path d="M8.4 13h7.2" />
      <path d="M3.5 20.5h17" />
    </>
  ),
  // Running - a looped route.
  running: (
    <>
      <path d="M6.5 17.5c-2 0-3.5-1.2-3.5-3s1.5-3 3.5-3h11c2 0 3.5-1.2 3.5-3s-1.5-3-3.5-3h-8" />
      <circle cx="6.5" cy="17.5" r="0.5" />
      <path d="M11.5 3 8.5 5.5l3 2.5" />
    </>
  ),
  // Independent work - a desk lamp.
  independent: (
    <>
      <path d="M4.5 20.5h7" />
      <path d="M8 20.5V10" />
      <path d="M8 10 14.5 4" />
      <path d="M12 3.5h7.5L21 9.5h-7.5Z" />
    </>
  ),
  // Volunteering - a hand offering.
  volunteering: (
    <>
      <path d="M4 13.5c2.2-1.2 4-1.2 5.5.5l2 2h3a1.5 1.5 0 0 1 0 3H9" />
      <path d="M4 13.5v6.5" />
      <path d="M13.5 10.5c-1.9-1.4-2.8-2.6-2.8-3.8a2 2 0 0 1 3.6-1.1 2 2 0 0 1 3.6 1.1c0 1.2-.9 2.4-2.8 3.8l-.8.6Z" />
    </>
  ),
  // Learning together - a lamp of the shared kind.
  learning: (
    <>
      <path d="M8.5 16.5a6 6 0 1 1 7 0v2h-7Z" />
      <path d="M9.5 20.5h5" />
      <path d="M10.5 12.5 12 11l1.5 1.5" />
    </>
  ),
};

interface TopicGlyphProps {
  topicSlug: string;
  className?: string;
}

/** Purely decorative - the topic is always named in adjacent text. */
export function TopicGlyph({ topicSlug, className }: TopicGlyphProps) {
  const glyph = paths[topicSlug];

  if (!glyph) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      {glyph}
    </svg>
  );
}
