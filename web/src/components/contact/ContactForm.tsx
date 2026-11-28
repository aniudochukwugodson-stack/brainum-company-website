"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { sendEnquiry, type ContactState } from "@/app/contact/actions";
import { briefOptions } from "@/content/home";
import { cn } from "@/lib/cn";
import { ArrowRight, Check } from "@/components/ui/icons";

const budgets = ["Not sure yet", "Under ₦10M / $7k", "₦10M–₦30M / $7k–$20k", "₦30M–₦80M / $20k–$55k", "₦80M+ / $55k+"];
const timelines = ["As soon as possible", "Within 3 months", "3–6 months", "Just exploring"];

const field =
  "w-full rounded-xl border border-line-2 bg-white px-4 py-3 text-[15.5px] text-ink transition-[border-color,box-shadow] outline-none placeholder:text-muted-2 focus:border-brand focus:shadow-[0_0_0_4px_rgb(30_75_255/.12)] aria-invalid:border-[#d92d20]";
const label = "mb-2 block text-sm font-medium";

/** Reads the brief from the URL (sent by the home-page brief builder) and pre-fills the form. */
export function ContactFormWithBrief() {
  const params = useSearchParams();
  const pick = (k: keyof typeof briefOptions) => params.get(k) ?? "";
  return (
    <ContactForm
      key={params.toString()}
      defaults={{ type: pick("type"), industry: pick("industry"), goal: pick("goal") }}
    />
  );
}

export function ContactForm({ defaults = {} }: { defaults?: Partial<Record<"type" | "industry" | "goal", string>> }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendEnquiry, { status: "idle" });

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="grid min-h-[520px] place-items-center rounded-card border border-line bg-white p-10 text-center"
      >
        <div>
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand text-white shadow-brand">
            <Check className="size-7" />
          </span>
          <h2 className="mt-6 text-[clamp(28px,3vw,40px)]">
            Thanks{state.name ? `, ${state.name}` : ""}. Brief received.
          </h2>
          <p className="mx-auto mt-3 max-w-[40ch] text-muted">
            A strategist will reply within one working day — usually much sooner. Keep an eye on your inbox (and spam
            folder, just in case).
          </p>
        </div>
      </div>
    );
  }

  const err = state.status === "error" ? state : undefined;
  const v = (k: string, fallback = "") => err?.values?.[k as keyof typeof err.values] ?? fallback;
  const fe = err?.fieldErrors ?? {};

  // Keep any value that came from the brief builder, even if it isn't one of the preset options.
  const withValue = (opts: string[], val?: string) => (val && !opts.includes(val) ? [val, ...opts] : opts);

  return (
    <form action={action} noValidate className="rounded-card border border-line bg-white p-[clamp(22px,3.5vw,44px)]">
      {err && (
        <p
          role="alert"
          className="mb-6 rounded-xl border border-[#fecdca] bg-[#fef3f2] px-4 py-3 text-[14.5px] text-[#b42318]"
        >
          {err.message}
        </p>
      )}

      {/* The brief, as a sentence */}
      <fieldset className="mb-8 rounded-inner bg-paper p-5">
        <legend className="sr-only">Your brief</legend>
        <div className="mb-3 font-mono text-xs text-muted">YOUR BRIEF</div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-3 text-[17px] leading-relaxed">
          <span>We want to build</span>
          <Select
            name="type"
            label="Project type"
            options={withValue(briefOptions.type, defaults.type)}
            value={v("type", defaults.type)}
          />
          <span>for</span>
          <Select
            name="industry"
            label="Industry"
            options={withValue(briefOptions.industry, defaults.industry)}
            value={v("industry", defaults.industry)}
          />
          <span>that will</span>
          <Select
            name="goal"
            label="Goal"
            options={withValue(briefOptions.goal, defaults.goal)}
            value={v("goal", defaults.goal)}
          />
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Your name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v("name")}
            aria-invalid={!!fe.name}
            aria-describedby={fe.name ? "name-error" : undefined}
            className={field}
          />
          {fe.name && <FieldError id="name-error">{fe.name}</FieldError>}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v("email")}
            aria-invalid={!!fe.email}
            aria-describedby={fe.email ? "email-error" : undefined}
            className={field}
          />
          {fe.email && <FieldError id="email-error">{fe.email}</FieldError>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="company" className={label}>
            Company <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            defaultValue={v("company")}
            className={field}
          />
        </div>

        <Chips name="budget" legend="Rough budget" options={budgets} value={v("budget", budgets[0])} />
        <Chips
          name="timeline"
          legend="When do you want to start?"
          options={timelines}
          value={v("timeline", timelines[1])}
        />

        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Tell us about the project
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            defaultValue={v("message")}
            placeholder="What's the problem, who has it, and what does success look like?"
            aria-invalid={!!fe.message}
            aria-describedby={fe.message ? "message-error" : undefined}
            className={cn(field, "resize-y")}
          />
          {fe.message && <FieldError id="message-error">{fe.message}</FieldError>}
        </div>
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
        <p className="max-w-[44ch] text-[13.5px] text-muted">
          We only use your details to reply to this enquiry. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-ink">
            privacy notice
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-brand px-7 font-medium text-white shadow-brand transition-[transform,background-color] duration-300 ease-out-expo hover:-translate-y-px hover:bg-brand-600 disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Sending…" : "Send brief"}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
        </button>
      </div>
    </form>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[13.5px] text-[#b42318]">
      {children}
    </p>
  );
}

function Select({ name, label, options, value }: { name: string; label: string; options: string[]; value?: string }) {
  return (
    <span className="relative inline-flex">
      <label htmlFor={`brief-${name}`} className="sr-only">
        {label}
      </label>
      <select
        id={`brief-${name}`}
        name={name}
        defaultValue={value || options[0]}
        className="cursor-pointer appearance-none rounded-lg border border-brand-100 bg-white py-1.5 pr-8 pl-3 font-medium text-brand outline-none focus-visible:border-brand focus-visible:shadow-[0_0_0_4px_rgb(30_75_255/.12)]"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-[7px] -translate-y-[70%] rotate-45 border-r-2 border-b-2 border-brand"
      />
    </span>
  );
}

function Chips({ name, legend, options, value }: { name: string; legend: string; options: string[]; value: string }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className={label}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} defaultChecked={o === value} className="peer sr-only" />
            <span className="block rounded-full border border-line-2 bg-white px-4 py-2 text-[14.5px] transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand hover:border-ink">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
