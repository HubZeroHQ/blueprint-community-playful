import Image from "next/image";

import { cn } from "@/utils/cn";

const illustrations = {
  "common-ground-hero": { width: 1536, height: 1024 },
  "community-discovery": { width: 1440, height: 810 },
  "community-members": { width: 1200, height: 900 },
  "empty-gathering": { width: 640, height: 480 },
  "local-gathering": { width: 1440, height: 810 },
  "missing-common-ground": { width: 1200, height: 800 },
  "shared-ideas": { width: 1440, height: 810 },
  "shared-interests": { width: 1440, height: 810 },
} as const;

export type CommonryIllustrationName = keyof typeof illustrations;

interface CommonryIllustrationProps {
  name: CommonryIllustrationName;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Commonry's generated editorial scenes. Intrinsic dimensions are kept beside
 * the asset name so every placement reserves its space before the file loads.
 */
export function CommonryIllustration({
  name,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: CommonryIllustrationProps) {
  const { width, height } = illustrations[name];

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-edge bg-paper-deep shadow-lift",
        className
      )}
    >
      <Image
        src={`/images/commonry/${name}.webp`}
        width={width}
        height={height}
        alt={alt}
        priority={priority}
        sizes={sizes}
        className={cn("h-auto w-full", imageClassName)}
      />
    </figure>
  );
}
