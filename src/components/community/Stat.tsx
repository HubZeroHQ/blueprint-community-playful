import { cn } from "@/utils/cn";

export interface StatItem {
  value: string;
  label: string;
  detail?: string;
}

/** Directory figures, shown as a row of counted facts rather than a hero claim. */
export function StatGrid({
  items,
  className,
}: {
  items: StatItem[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4",
        className
      )}
    >
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-sm font-semibold text-ink-faint">{item.label}</dt>
          <dd className="mt-1 font-display text-3xl leading-none font-semibold tracking-[-0.02em] sm:text-4xl">
            {item.value}
          </dd>
          {item.detail ? (
            <p className="mt-2 text-sm text-ink-soft">{item.detail}</p>
          ) : null}
        </div>
      ))}
    </dl>
  );
}

/**
 * How full a gathering is. The number is stated in text as well as drawn, so
 * the bar is never the only way to read the state.
 */
export function ParticipationBar({
  going,
  capacity,
}: {
  going: number;
  capacity: number;
}) {
  const percentage = Math.min(100, Math.round((going / capacity) * 100));
  const full = going >= capacity;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-semibold">
          {going} of {capacity} places taken
        </p>
        <p className="text-sm text-ink-soft">
          {full ? "Waiting list open" : `${capacity - going} still free`}
        </p>
      </div>

      <div
        className="mt-2 h-2.5 overflow-hidden rounded-pill bg-paper-deep"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-pill bg-[var(--topic)]"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
