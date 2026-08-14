"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";

import { TopicGlyph } from "@/components/brand/TopicGlyph";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { accentStyle } from "@/utils/accent";
import { cn } from "@/utils/cn";
import type { Accent } from "@/content/types";

export interface SearchRecord {
  id: string;
  kind: "Community" | "Event" | "Discussion" | "Member";
  title: string;
  description: string;
  href: string;
  accent: Accent;
  /** Topic glyph shown beside the result; omitted for members. */
  topicSlug?: string;
  /** Everything matched against, lowercased on the server. */
  haystack: string;
}

const KINDS = ["Community", "Event", "Discussion", "Member"] as const;

/**
 * Search runs over the records already sent with this page — the entire
 * Commonry directory is small enough to ship. There is no index, no request,
 * and no server behind the box, and the page says so rather than implying a
 * query went somewhere.
 */
export function SearchExplorer({ records }: { records: SearchRecord[] }) {
  const [query, setQuery] = useState("");
  const [kinds, setKinds] = useState<string[]>([]);
  const inputId = useId();

  const results = useMemo(() => {
    const terms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((term) => term.length > 1);

    return records.filter((record) => {
      if (kinds.length > 0 && !kinds.includes(record.kind)) return false;

      return terms.every((term) => record.haystack.includes(term));
    });
  }, [kinds, query, records]);

  const toggleKind = (kind: string) =>
    setKinds((current) =>
      current.includes(kind)
        ? current.filter((item) => item !== kind)
        : [...current, kind]
    );

  const filtered = query.trim().length > 0 || kinds.length > 0;

  return (
    <div>
      <div className="rounded-2xl border border-edge bg-surface p-5 shadow-lift sm:p-7">
        <label htmlFor={inputId} className="font-display text-lg font-semibold">
          Search the directory
        </label>

        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “sourdough”, “Northgate”, or “beginners”"
          autoComplete="off"
          className={cn(
            "mt-3 w-full rounded-pill border-2 border-edge-strong bg-paper px-5 py-3.5",
            "text-lg placeholder:text-ink-faint",
            "transition-colors duration-[var(--duration-fast)]",
            "focus:border-grape focus:outline-none"
          )}
        />

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold text-ink-faint">
            Narrow by type
          </legend>

          <ul className="mt-3 flex flex-wrap gap-2">
            {KINDS.map((kind) => {
              const active = kinds.includes(kind);

              return (
                <li key={kind}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleKind(kind)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-pill border-2 px-4 py-2",
                      "text-sm font-semibold transition-[transform,background-color,border-color,color]",
                      "duration-[var(--duration-fast)] ease-[var(--ease-spring)]",
                      "hover:-translate-y-0.5 motion-reduce:transform-none",
                      active
                        ? "border-grape bg-grape text-white"
                        : "border-edge-strong bg-surface text-ink hover:border-grape"
                    )}
                  >
                    {kind}
                    <span aria-hidden="true">{active ? "✓" : "+"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <p className="mt-5 border-t border-edge pt-4 text-sm text-ink-soft">
          Matching happens in your browser against the {records.length} records
          published on Commonry. Nothing is sent anywhere and nothing is
          recorded.
        </p>
      </div>

      <div aria-live="polite" className="mt-10">
        <p className="text-sm font-semibold text-ink-faint">
          {filtered
            ? `${results.length} ${results.length === 1 ? "result" : "results"}`
            : `Showing all ${records.length} records`}
        </p>

        {results.length === 0 ? (
          <EmptyState
            className="mt-6"
            title="Nothing matched that"
            description="No community, gathering, thread, or member in the directory contains all of those words. Try one word instead of several, or clear the type filters."
            action={
              <ButtonLink href="/communities" variant="outline">
                Browse the directory instead
              </ButtonLink>
            }
          />
        ) : (
          <ul className="mt-6 grid gap-3">
            {results.map((record) => (
              <li key={record.id} style={accentStyle(record.accent)}>
                <Link
                  href={record.href}
                  className={cn(
                    "flex items-start gap-4 rounded-xl border border-edge bg-surface p-4 sm:p-5",
                    "transition-[transform,border-color,box-shadow]",
                    "duration-[var(--duration-fast)] ease-[var(--ease-spring)]",
                    "hover:-translate-y-0.5 hover:border-[var(--topic)] hover:shadow-lift",
                    "motion-reduce:transform-none"
                  )}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--topic-wash)] text-[var(--topic-text)]">
                    {record.topicSlug ? (
                      <TopicGlyph topicSlug={record.topicSlug} className="h-5 w-5" />
                    ) : (
                      <PersonGlyph />
                    )}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="text-sm font-semibold text-[var(--topic-text)]">
                      {record.kind}
                    </span>
                    <span className="mt-0.5 block font-display text-lg leading-snug font-semibold">
                      {record.title}
                    </span>
                    <span className="mt-1 block text-ink-soft">
                      {record.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function PersonGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8.5" r="4" />
      <path d="M4.5 20.5c1.4-4 4-6 7.5-6s6.1 2 7.5 6" />
    </svg>
  );
}
