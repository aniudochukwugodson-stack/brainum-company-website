"use client";

import { useId, useState } from "react";

// TODO(integration): post to a newsletter provider (e.g. Resend Audiences) via a Server Action.
export function NewsletterForm() {
  const [done, setDone] = useState(false);
  // Unique per instance: the form appears in the footer and on the blog page.
  const id = useId();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex w-full max-w-[380px] min-w-0 rounded-full border border-ink-3 bg-ink-2 p-[5px]"
    >
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input
        id={id}
        type="email"
        required
        placeholder="Monthly insights, no spam"
        className="w-0 min-w-0 flex-1 bg-transparent px-4 text-[15px] text-white placeholder:text-[#6e7a96] focus:outline-none"
      />
      <button type="submit" className="h-10 flex-none rounded-full bg-brand px-[18px] text-sm font-medium text-white">
        {done ? "Subscribed ✓" : "Subscribe"}
      </button>
    </form>
  );
}
