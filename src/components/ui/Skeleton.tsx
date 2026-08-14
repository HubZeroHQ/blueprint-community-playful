import { Container } from "@/components/layout/Container";
import { cn } from "@/utils/cn";

/**
 * Placeholder shapes for a route that is still resolving. They mirror the real
 * card proportions so the layout does not jump when content arrives, and the
 * whole region is announced once rather than shape by shape.
 */
function Bar({ className }: { className?: string }) {
  return (
    <span
      className={cn("block rounded-pill bg-paper-deep", className)}
      aria-hidden="true"
    />
  );
}

export function CardSkeletonGrid({
  count = 6,
  columns = "sm:grid-cols-2 lg:grid-cols-3",
  label = "Loading the directory",
}: {
  count?: number;
  columns?: string;
  label?: string;
}) {
  return (
    <div role="status" aria-live="polite" className="animate-pulse">
      <span className="sr-only">{label}</span>

      <div className={cn("grid gap-6", columns)}>
        {Array.from({ length: count }, (_, index) => (
          <div
            key={index}
            className="rounded-xl border border-edge bg-surface p-6"
          >
            <Bar className="h-24 rounded-lg" />
            <Bar className="mt-5 h-3 w-24" />
            <Bar className="mt-3 h-5 w-3/4" />
            <Bar className="mt-3 h-3 w-full" />
            <Bar className="mt-2 h-3 w-5/6" />
            <Bar className="mt-6 h-3 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** The page header shell shown above a skeleton grid. */
export function PageSkeletonHeader() {
  return (
    <Container className="pt-[calc(var(--header-height)+2rem)] pb-10">
      <Bar className="h-3 w-40" />
      <Bar className="mt-6 h-10 w-2/3 rounded-lg" />
      <Bar className="mt-5 h-4 w-full max-w-xl" />
    </Container>
  );
}
