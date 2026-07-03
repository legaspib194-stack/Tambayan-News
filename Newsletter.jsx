"use client";

import { useState } from "react";
import { trackLeadClick } from "./Analytics";

/**
 * Mailchimp embedded-form pattern: point MAILCHIMP_ACTION_URL at your list's
 * real "post" action URL (Audience > Signup forms > Embedded form, grab the
 * <form action="..."> value). The hidden bot-field name matches Mailchimp's
 * own honeypot convention — leave it as-is.
 */
const MAILCHIMP_ACTION_URL = process.env.NEXT_PUBLIC_MAILCHIMP_ACTION_URL;

export default function Newsletter() {
  const [status, setStatus] = useState("idle");

  if (!MAILCHIMP_ACTION_URL) return null;

  return (
    <section id="newsletter" className="bg-ocean/10">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-8 rounded-2xl bg-ocean-deep p-8 text-sand md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              Araw-araw na balita, diretso sa inbox mo.
            </h2>
            <p className="mt-2 max-w-lg text-sand/80">
              Isang maikling email kada umaga — walang spam, pwede mag-unsubscribe
              anumang oras.
            </p>
          </div>

          <form
            action={MAILCHIMP_ACTION_URL}
            method="post"
            target="_blank"
            onSubmit={() => {
              setStatus("submitted");
              trackLeadClick("newsletter_signup");
            }}
            className="flex w-full max-w-sm flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="EMAIL"
              required
              placeholder="you@email.com"
              className="w-full rounded-full px-4 py-3 text-ink placeholder:text-ink/40 focus:outline-none"
            />
            {/* Mailchimp honeypot field — keep hidden, do not remove */}
            <div aria-hidden="true" className="absolute -left-[5000px]">
              <input type="text" name="b_honeypot" tabIndex="-1" defaultValue="" />
            </div>
            <button
              type="submit"
              className="whitespace-nowrap rounded-full bg-mango px-6 py-3 font-semibold text-ocean-deep transition-transform hover:scale-105"
            >
              Mag-subscribe
            </button>
          </form>

          {status === "submitted" && (
            <p className="text-sm text-mango md:col-span-2">
              Salamat! Kumpirmahin sa email na ipapadala namin.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
