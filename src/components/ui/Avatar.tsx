import { accentFromSeed, accentStyle, variantFromSeed } from "@/utils/accent";
import { cn } from "@/utils/cn";

const sizes = {
  sm: "h-8 w-8 text-[0.7rem]",
  md: "h-11 w-11 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
} as const;

/** Four background treatments, so a row of avatars never reads as uniform. */
const patterns = [
  "radial-gradient(circle at 30% 25%, color-mix(in srgb, var(--topic) 55%, white) 0%, var(--topic-wash) 70%)",
  "linear-gradient(140deg, var(--topic-wash) 0%, color-mix(in srgb, var(--topic) 45%, white) 100%)",
  "radial-gradient(circle at 75% 80%, color-mix(in srgb, var(--topic) 50%, white) 0%, var(--topic-wash) 65%)",
  "linear-gradient(215deg, color-mix(in srgb, var(--topic) 40%, white) 0%, var(--topic-wash) 90%)",
];

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

interface AvatarProps {
  name: string;
  /** Stable seed for the color and pattern — the member's handle. */
  seed: string;
  size?: keyof typeof sizes;
  className?: string;
}

/**
 * Members are represented by an initialed, generated avatar rather than a
 * portrait. Commonry's members are fictional, and inventing photographs of
 * people who do not exist is exactly the kind of dishonesty this blueprint
 * avoids elsewhere.
 */
export function Avatar({ name, seed, size = "md", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        ...accentStyle(accentFromSeed(seed)),
        backgroundImage: patterns[variantFromSeed(seed, patterns.length)],
      }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        "font-display font-semibold text-ink ring-2 ring-surface",
        sizes[size],
        className
      )}
    >
      {initials(name)}
    </span>
  );
}

/** A short stack of avatars, used to show who is in a room. */
export function AvatarGroup({
  people,
  max = 4,
  size = "sm",
}: {
  people: { name: string; handle: string }[];
  max?: number;
  size?: keyof typeof sizes;
}) {
  const shown = people.slice(0, max);
  const remaining = people.length - shown.length;

  return (
    <span className="inline-flex items-center">
      <span className="flex -space-x-2">
        {shown.map((person) => (
          <Avatar
            key={person.handle}
            name={person.name}
            seed={person.handle}
            size={size}
          />
        ))}
      </span>

      {remaining > 0 ? (
        <span className="ml-2 text-sm text-ink-soft">+{remaining} more</span>
      ) : null}
    </span>
  );
}
