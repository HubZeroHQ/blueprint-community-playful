import { cn } from "@/utils/cn";
import { site } from "@/config/site";

/**
 * The Commonry mark: three circles that overlap into a shared middle.
 * Common ground, drawn literally. It is the one piece of brand artwork the
 * whole identity is built from - the favicon, the app icon, and the Open
 * Graph image are all this shape at different sizes.
 */
export function CommonryMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-9 w-9", className)}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}

      <g style={{ mixBlendMode: "multiply" }}>
        <circle cx="24" cy="16.5" r="12" fill="var(--color-grape)" opacity="0.9" />
        <circle cx="15" cy="31" r="12" fill="var(--color-tangerine)" opacity="0.9" />
        <circle cx="33" cy="31" r="12" fill="var(--color-lagoon)" opacity="0.9" />
      </g>
    </svg>
  );
}

interface LogoProps {
  className?: string;
  /** Applied to the mark alone, for the header's hover greeting. */
  markClassName?: string;
  /**
   * Rendered inside a link that already names itself, the wordmark is
   * decorative and the accessible name comes from the link instead.
   */
  decorative?: boolean;
}

/**
 * The primary logo lockup: the mark locked to the wordmark. Every surface that
 * shows the brand renders this rather than repeating the two by hand. For
 * compact contexts - favicons, app icons - use `CommonryMark` on its own.
 */
export function Logo({
  className,
  markClassName,
  decorative = false,
}: LogoProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-hidden={decorative || undefined}
    >
      <CommonryMark className={cn("h-8 w-8 shrink-0", markClassName)} />

      <span className="font-display text-[1.4rem] leading-none font-semibold tracking-[-0.02em] text-ink">
        {site.name}
      </span>
    </span>
  );
}
