import Link from "next/link";

import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbJsonLd } from "@/seo/schema";

export interface Crumb {
  label: string;
  href: string;
}

/**
 * Breadcrumbs carry the same trail twice - once for the visitor, once as
 * BreadcrumbList structured data - so the two can never disagree.
 * The final crumb is the current page and is not a link.
 */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />

      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft">
          {trail.map((crumb, index) => {
            const isCurrent = index === trail.length - 1;

            return (
              <li key={crumb.href} className="flex items-center gap-2">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-ink-faint">
                    /
                  </span>
                ) : null}

                {isCurrent ? (
                  <span aria-current="page" className="font-semibold text-ink">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="underline decoration-edge-strong decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-grape"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
