"use client";

import { useState } from "react";
import { briefOptions } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Clock, Lock } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/primitives";

type Field = keyof typeof briefOptions;
const labels: Record<Field, string> = { type: "Project type", industry: "Industry", goal: "Goal" };

/** A select that sizes itself to the chosen option, styled as an inline word. */
function Pick({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  return (
    <span className="relative inline-block">
      {/* Invisible sizer sets the width from the chosen text; the select is laid over it.
          (A select's own width is its longest option, so it can't size itself.) */}
      <span aria-hidden="true" className="invisible pr-[1.05em] pl-[.05em] whitespace-pre">
        {value}
      </span>
      <label htmlFor={`brief-${field}`} className="sr-only">
        {labels[field]}
      </label>
      <select
        id={`brief-${field}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 size-full cursor-pointer appearance-none rounded-none border-0 border-b-2 border-dashed border-signal/55 bg-transparent pr-[1.05em] pl-[.05em] tracking-[inherit] text-signal transition-colors hover:border-signal hover:bg-signal/5 focus-visible:outline-signal"
      >
        {briefOptions[field].map((o) => (
          <option key={o} value={o} className="bg-white text-base tracking-normal text-ink">
            {o}
          </option>
        ))}
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[.2em] size-[.32em] -translate-y-[70%] rotate-45 border-r-2 border-b-2 border-signal"
      />
    </span>
  );
}

export function BriefBuilder() {
  const [brief, setBrief] = useState({
    type: briefOptions.type[0],
    industry: briefOptions.industry[0],
    goal: briefOptions.goal[0],
  });
  const set = (field: Field) => (v: string) => setBrief((b) => ({ ...b, [field]: v }));
  const href = `/contact?${new URLSearchParams(brief).toString()}`;

  return (
    <div className="relative overflow-hidden rounded-[clamp(22px,3vw,34px)] bg-ink p-[clamp(36px,6vw,80px)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[260px] -right-[200px] size-[620px] bg-[radial-gradient(circle,rgb(30_75_255/.55),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.04)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div className="relative">
        <Eyebrow dark>Start a project</Eyebrow>
        <p className="mt-[26px] mb-10 text-[clamp(26px,4vw,52px)] leading-[1.35] font-medium tracking-[-0.035em]">
          We want to build <Pick field="type" value={brief.type} onChange={set("type")} /> for{" "}
          <Pick field="industry" value={brief.industry} onChange={set("industry")} /> that will{" "}
          <Pick field="goal" value={brief.goal} onChange={set("goal")} />.
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <ButtonLink href={href} size="lg" arrow>
            Send this brief
          </ButtonLink>
          <small className="inline-flex items-center gap-2 text-sm text-[#8e9ab6]">
            <Clock className="size-4 text-signal" />A strategist replies within 24 hours
          </small>
          <small className="inline-flex items-center gap-2 text-sm text-[#8e9ab6]">
            <Lock className="size-4 text-signal" />
            NDA on request
          </small>
        </div>
      </div>
    </div>
  );
}
