import { Container } from "@/components/layout/Container";

/**
 * The three circles of the brand mark, drifting apart and back together.
 * It is announced as a live region rather than being visual only, and the
 * animation is dropped entirely under reduced motion.
 */
export default function Loading() {
  return (
    <main
      id="main-content"
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center pt-[var(--header-height)]"
    >
      <Container className="flex flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-2"
        >
          {["bg-tangerine", "bg-grape", "bg-lagoon"].map((color, index) => (
            <span
              key={color}
              data-drift
              style={{ ["--drift-delay" as string]: `${index * 0.18}s` }}
              className={`h-4 w-4 rounded-full ${color} opacity-80`}
            />
          ))}
        </div>

        <h1 className="mt-6 font-display text-lg font-semibold">
          Gathering everyone…
        </h1>

        <p className="mt-1 text-sm text-ink-soft">
          One moment while the directory loads.
        </p>
      </Container>
    </main>
  );
}
