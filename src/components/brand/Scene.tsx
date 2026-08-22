import { TopicGlyph } from "@/components/brand/TopicGlyph";
import { cn } from "@/utils/cn";
import { variantFromSeed } from "@/utils/accent";

/**
 * Commonry's art direction is drawn, not photographed.
 *
 * A directory of fictional hobby groups cannot honestly illustrate itself with
 * photographs of people who do not exist, and generic stock imagery would
 * flatten thirteen deliberately different communities into one look. Instead
 * every community, event, and discussion gets a composed illustration built
 * from the same four shapes, tinted by its topic accent and laid out by a
 * variant chosen from its slug - so the same community always looks the same,
 * and no two adjacent cards look alike.
 *
 * Scenes are decorative. The subject is always named in adjacent text, so they
 * carry no alt text of their own.
 */

const compositions = [
  // Arc rising from the lower left, with a satellite ring.
  <g key="a">
    <path
      d="M-10 96c0-42 34-76 76-76 26 0 48 13 62 33"
      fill="none"
      stroke="var(--topic)"
      strokeWidth="10"
      strokeLinecap="round"
      opacity="0.32"
    />
    <circle cx="104" cy="30" r="15" fill="var(--topic)" opacity="0.85" />
    <circle cx="26" cy="28" r="7" fill="var(--color-ink)" opacity="0.14" />
  </g>,
  // Overlapping discs, echoing the brand mark.
  <g key="b">
    <g style={{ mixBlendMode: "multiply" }}>
      <circle cx="40" cy="38" r="30" fill="var(--topic)" opacity="0.5" />
      <circle cx="76" cy="56" r="30" fill="var(--topic)" opacity="0.3" />
    </g>
    <circle cx="106" cy="22" r="6" fill="var(--topic)" />
  </g>,
  // A soft hill with a low sun.
  <g key="c">
    <circle cx="92" cy="34" r="18" fill="var(--topic)" opacity="0.85" />
    <path
      d="M-6 96c14-30 38-46 62-46s44 14 60 40v14H-6Z"
      fill="var(--topic)"
      opacity="0.28"
    />
    <circle cx="22" cy="26" r="5" fill="var(--color-ink)" opacity="0.16" />
  </g>,
  // A row of stacked bars, gathering toward the right.
  <g key="d">
    <rect x="8" y="52" width="18" height="44" rx="9" fill="var(--topic)" opacity="0.28" />
    <rect x="34" y="38" width="18" height="58" rx="9" fill="var(--topic)" opacity="0.4" />
    <rect x="60" y="24" width="18" height="72" rx="9" fill="var(--topic)" opacity="0.55" />
    <circle cx="99" cy="30" r="13" fill="var(--topic)" opacity="0.9" />
  </g>,
  // A loose scatter of dots converging into one large form.
  <g key="e">
    <circle cx="86" cy="58" r="32" fill="var(--topic)" opacity="0.35" />
    <circle cx="26" cy="30" r="9" fill="var(--topic)" opacity="0.9" />
    <circle cx="48" cy="66" r="6" fill="var(--topic)" opacity="0.7" />
    <circle cx="18" cy="70" r="12" fill="var(--color-ink)" opacity="0.1" />
  </g>,
];

interface SceneProps {
  /** Stable identifier - the same seed always produces the same composition. */
  seed: string;
  topicSlug: string;
  className?: string;
}

export function Scene({ seed, topicSlug, className }: SceneProps) {
  const composition = compositions[variantFromSeed(seed, compositions.length)];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate overflow-hidden bg-[var(--topic-wash)]",
        className
      )}
    >
      <svg
        viewBox="0 0 120 96"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {composition}
      </svg>

      <div className="relative flex h-full w-full items-center justify-center">
        <span className="rounded-full bg-surface/85 p-3 text-ink shadow-lift backdrop-blur-[1px]">
          <TopicGlyph topicSlug={topicSlug} className="h-7 w-7" />
        </span>
      </div>
    </div>
  );
}
