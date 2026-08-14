"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { TopicGlyph } from "@/components/brand/TopicGlyph";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Community, Topic } from "@/content/types";
import { accentStyle } from "@/utils/accent";
import { cn } from "@/utils/cn";

const MAX_INTERESTS = 3;

interface CommonGroundProps {
  topics: Topic[];
  communities: Community[];
}

interface Match {
  community: Community;
  /** How many of the selected interests this community touches. */
  overlap: number;
}

/**
 * Commonry's signature experience.
 *
 * Pick up to three things you are actually interested in and the directory
 * narrows to the groups that touch them, ranked by how many they share. It is
 * the community architecture's central question — *where do I belong here?* —
 * answered in one screen instead of a filter page.
 *
 * It runs entirely on the content already sent with the page. Nothing is
 * fetched, nothing is stored, and the panel says so.
 */
export function CommonGround({ topics, communities }: CommonGroundProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const accentByTopic = useMemo(
    () => new Map(topics.map((topic) => [topic.slug, topic.accent])),
    [topics]
  );

  const toggle = (slug: string) =>
    setSelected((current) => {
      if (current.includes(slug)) {
        return current.filter((item) => item !== slug);
      }

      return [...current, slug].slice(-MAX_INTERESTS);
    });

  const matches = useMemo<Match[]>(() => {
    if (selected.length === 0) return [];

    return communities
      .map((community) => {
        const interests = [community.topicSlug, ...community.relatedTopicSlugs];

        return {
          community,
          overlap: selected.filter((slug) => interests.includes(slug)).length,
        };
      })
      .filter((match) => match.overlap > 0)
      .sort(
        (a, b) =>
          b.overlap - a.overlap ||
          b.community.memberCount - a.community.memberCount
      )
      .slice(0, 6);
  }, [communities, selected]);

  const atLimit = selected.length === MAX_INTERESTS;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
      <div>
        <fieldset>
          <legend className="font-display text-xl font-semibold">
            Pick up to three things you are into
          </legend>

          <p className="mt-2 text-ink-soft">
            {atLimit
              ? "That is three. Choosing another will replace the one you picked first."
              : `Choose ${MAX_INTERESTS - selected.length} more, or fewer — the directory narrows as you go.`}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2.5">
            {topics.map((topic) => {
              const isSelected = selected.includes(topic.slug);

              return (
                <li key={topic.slug}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggle(topic.slug)}
                    style={accentStyle(topic.accent)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-pill border-2 px-4 py-2.5",
                      "text-[0.95rem] font-semibold",
                      "transition-[transform,background-color,border-color,color]",
                      "duration-[var(--duration-fast)] ease-[var(--ease-spring)]",
                      "hover:-translate-y-0.5 active:scale-95 motion-reduce:transform-none",
                      isSelected
                        ? "border-[var(--topic)] bg-[var(--topic)] text-[var(--topic-on)]"
                        : "border-edge-strong bg-surface text-ink hover:border-[var(--topic)]"
                    )}
                  >
                    <TopicGlyph
                      topicSlug={topic.slug}
                      className={cn(
                        "h-5 w-5",
                        isSelected
                          ? "text-[var(--topic-on)]"
                          : "text-[var(--topic-text)]"
                      )}
                    />
                    {topic.name}

                    {/* State is carried by the icon and by aria-pressed, not
                        by color alone. */}
                    <span aria-hidden="true" className="text-base leading-none">
                      {isSelected ? "✓" : "+"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>

        {selected.length > 0 ? (
          <button
            type="button"
            onClick={() => setSelected([])}
            className="mt-6 text-sm font-semibold text-ink-soft underline decoration-edge-strong decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-grape"
          >
            Clear selection
          </button>
        ) : null}
      </div>

      <div
        aria-live="polite"
        className="self-start rounded-2xl border border-edge bg-surface p-5 sm:p-7"
      >
        {selected.length === 0 ? (
          <div className="flex h-full flex-col justify-center py-6">
            <p className="font-display text-2xl leading-snug font-semibold text-balance">
              Everyone here started by picking one thing.
            </p>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Choose an interest and the groups that actually meet about it will
              appear — with where they gather and how often, so you can tell
              whether it fits your week before you commit an evening.
            </p>
          </div>
        ) : matches.length === 0 ? (
          <EmptyState
            title="Nothing matches that combination yet"
            description="No community on Commonry currently covers all of those. Try removing one, or browse the full directory."
            action={
              <ButtonLink href="/communities" variant="outline">
                Browse all communities
              </ButtonLink>
            }
            className="border-0 bg-transparent px-0 py-4"
          />
        ) : (
          <>
            <p className="text-sm font-semibold text-ink-faint">
              {matches.length} {matches.length === 1 ? "group" : "groups"} in
              the directory
            </p>

            <ul className="mt-4 space-y-2.5">
              {matches.map(({ community, overlap }, index) => (
                <li
                  key={community.slug}
                  style={{
                    ...accentStyle(
                      accentByTopic.get(community.topicSlug) ?? "grape"
                    ),
                    animationDelay: `${index * 45}ms`,
                  }}
                  className="motion-safe:animate-[commonry-pop_260ms_var(--ease-spring)_both]"
                >
                  <Link
                    href={`/communities/${community.slug}`}
                    className={cn(
                      "flex items-center gap-4 rounded-xl border border-edge bg-paper p-4",
                      "transition-[transform,border-color,box-shadow]",
                      "duration-[var(--duration-fast)] ease-[var(--ease-spring)]",
                      "hover:-translate-y-0.5 hover:border-[var(--topic)] hover:shadow-lift",
                      "motion-reduce:transform-none"
                    )}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--topic-wash)] text-[var(--topic-text)]">
                      <TopicGlyph topicSlug={community.topicSlug} className="h-5 w-5" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-semibold">
                        {community.name}
                      </span>
                      <span className="block text-sm text-ink-soft">
                        {community.neighborhood} ·{" "}
                        {community.memberCount.toLocaleString("en-US")} members
                      </span>
                    </span>

                    <span className="shrink-0 text-sm font-semibold text-ink-faint">
                      {overlap === 1 ? "1 match" : `${overlap} matches`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm text-ink-soft">
              Matching runs against the communities listed on this page — a
              fixed directory snapshot, with no account and nothing saved.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
