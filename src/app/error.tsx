"use client";

import { useEffect } from "react";

import { Container } from "@/components/layout/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { logger } from "@/lib/logger";

interface ErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

/**
 * The error boundary replaces the whole page, including the header, so it
 * carries its own heading hierarchy and its own way back into the site.
 */
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    logger.error("Unhandled error rendering a Commonry page", error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center py-24 pt-[calc(var(--header-height)+3rem)]"
    >
      <Container>
        <svg viewBox="0 0 96 48" aria-hidden="true" className="h-14 w-28">
          <g style={{ mixBlendMode: "multiply" }}>
            <circle cx="24" cy="20" r="14" fill="var(--color-grape)" opacity="0.85" />
            <circle cx="15" cy="34" r="14" fill="var(--color-tangerine)" opacity="0.85" />
            <circle
              cx="46"
              cy="30"
              r="14"
              fill="none"
              stroke="var(--color-lagoon)"
              strokeWidth="3"
              strokeDasharray="6 7"
            />
          </g>
        </svg>

        <h1 role="alert" className="mt-8 max-w-3xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
          Something went wrong on our side
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          This page did not finish rendering. Trying again usually resolves it -
          if it does not, the rest of the directory is still fine.
        </p>

        {error.digest ? (
          <p className="mt-4 text-sm text-ink-faint">
            Reference: <code className="font-mono">{error.digest}</code>
          </p>
        ) : null}

        <div className="mt-9 flex flex-wrap gap-3">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <ButtonLink href="/" variant="outline" size="lg">
            Back home
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost" size="lg">
            Tell us about it
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
