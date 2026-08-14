import type { CSSProperties, ReactNode } from "react";

import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { cn } from "@/utils/cn";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  trail?: Crumb[];
  /** Controls, filters, or metadata that belong with the title. */
  children?: ReactNode;
  /** Optional editorial artwork for the page's primary narrative moment. */
  visual?: ReactNode;
  className?: string;
  /** Carries the page's topic accent down to everything inside. */
  style?: CSSProperties;
}

/**
 * The opening block of every page except the home page. It owns the offset
 * beneath the floating navigation so no page has to remember it.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  trail,
  children,
  visual,
  className,
  style,
}: PageHeaderProps) {
  return (
    <header
      style={style}
      className={cn(
        "relative overflow-hidden pt-[calc(var(--header-height)+2rem)] pb-10 md:pb-14",
        className
      )}
    >
      {/* A single soft form, tinted by the page's topic accent. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[var(--topic-wash)] blur-2xl md:h-96 md:w-96"
      />

      <Container className="relative">
        {trail ? <Breadcrumbs trail={trail} /> : null}

        <div
          className={cn(
            visual &&
              "grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:gap-12"
          )}
        >
          <div>
            {eyebrow ? (
              <p
                className={cn(
                  "font-display text-sm font-semibold tracking-wide text-[var(--topic-text)] uppercase",
                  trail && "mt-6"
                )}
              >
                {eyebrow}
              </p>
            ) : null}

            <h1
              className={cn(
                "font-display text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-balance sm:text-5xl md:text-6xl",
                (eyebrow || trail) && "mt-3"
              )}
            >
              {title}
            </h1>

            {description ? (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
                {description}
              </p>
            ) : null}

            {children ? <div className="mt-8">{children}</div> : null}
          </div>

          {visual ? <div className="min-w-0">{visual}</div> : null}
        </div>
      </Container>
    </header>
  );
}

/** Section heading used consistently down every page. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="font-display text-sm font-semibold tracking-wide text-[var(--topic-text)] uppercase">
            {eyebrow}
          </p>
        ) : null}

        <h2 className="mt-2 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-4xl">
          {title}
        </h2>

        {description ? (
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
