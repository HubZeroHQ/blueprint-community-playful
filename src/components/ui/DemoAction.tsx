"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

interface DemoActionProps {
  label: string;
  /** What this control would do in a deployment with accounts behind it. */
  explanation: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Join, RSVP, and follow controls in this blueprint have nothing to save to.
 *
 * Rather than pretending — a toast claiming a seat was reserved, a counter
 * that resets on refresh — activating one opens a short note explaining what
 * it would do in a real deployment. The interaction is demonstrated honestly
 * instead of simulated. See `.hubzero/principles.md`, Honest Demonstration
 * Over Simulated Functionality.
 */
export function DemoAction({
  label,
  explanation,
  variant = "primary",
  size = "md",
  className,
}: DemoActionProps) {
  const [open, setOpen] = useState(false);
  const noteId = useId();

  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <Button
        variant={variant}
        size={size}
        aria-expanded={open}
        aria-controls={noteId}
        onClick={() => setOpen((current) => !current)}
      >
        {label}
      </Button>

      <p
        id={noteId}
        hidden={!open}
        className={cn(
          "max-w-prose rounded-lg border border-edge bg-sunbeam-wash",
          "px-4 py-3 text-sm leading-relaxed text-ink"
        )}
      >
        <strong className="font-semibold">Demonstration only. </strong>
        {explanation}
      </p>
    </div>
  );
}
