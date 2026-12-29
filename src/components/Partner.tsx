"use client";
import React, { useState } from "react";
import Collab from "./Collab";
import { EMAIL } from "../utils/data";

const PERKS = [
  "Sponsorship and brand visibility",
  "Mentorship and workshop opportunities",
  "Jury participation in quarter-finals",
  "Access to student ventures and talent",
];

const TYPES = ["Sponsorship", "Mentorship", "Workshops / Training", "Other Collaboration"];

const STATUS = {
  idle: "",
  sending: "Sending your proposal…",
  sent: "Proposal sent. We will reply by email.",
  failed: `Your proposal was not sent. Try again, or email ${EMAIL}.`,
};

export default function Partner() {
  const [status, setStatus] = useState<keyof typeof STATUS>("idle");
  const [sentBy, setSentBy] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) return setStatus("failed");
      setSentBy((form.elements.namedItem("organization") as HTMLInputElement).value);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="partner" className="py-28 md:py-40">
      <div className="wrap">
        <h2 data-split className="title relative z-20">There is a space here for you</h2>

        <div data-anchor className="mt-16 grid gap-16 lg:grid-cols-[5fr_6fr]">
          {/* The coin seats itself in this slot and stays while the form scrolls */}
          <div className="flex flex-col items-center gap-8 text-center lg:sticky lg:top-24 lg:self-start">
            <span data-dock data-last data-turn="43.9823" aria-hidden className="socket socket-last aspect-square w-[min(16rem,62vw,30svh)]" />
            <p data-fade className="relative z-20 max-w-sm text-xl text-white/75">
              Companies, NGOs and ecosystem partners help shape the next generation of social entrepreneurs.
            </p>
            <ul className="relative z-20 w-full max-w-md text-left">
              {PERKS.map((p) => (
                <li data-fade key={p} className="border-t border-white/15 py-3 text-lg">{p}</li>
              ))}
            </ul>
          </div>

          <div className="relative z-20">
          {status === "sent" ? (
            <div className="rounded-[2rem] border border-white/15 bg-[#18171b] p-6 md:p-10">
              <Collab partner={sentBy} onReset={() => setStatus("idle")} />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7 font-semibold">
              <h3 className="font-serif text-4xl">Send a proposal</h3>
              <div className="grid gap-7 sm:grid-cols-2">
                <label className="block">Full name<input name="name" required maxLength={100} autoComplete="name" className="field" /></label>
                <label className="block">Organisation or brand<input name="organization" required maxLength={150} autoComplete="organization" className="field" /></label>
              </div>
              <label className="block">Official email<input name="email" type="email" required maxLength={200} autoComplete="email" className="field" /></label>
              <fieldset>
                <legend>Partnership type</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TYPES.map((t, i) => (
                    <label key={t} className="flex min-h-11 cursor-pointer items-center rounded-full border border-white/25 px-5 font-normal transition duration-300 hover:border-white active:scale-95 has-[:checked]:border-white has-[:checked]:bg-white has-[:checked]:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-heritage">
                      <input type="radio" name="type" value={t} defaultChecked={i === 0} className="sr-only" />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="block">Message<textarea name="message" rows={3} maxLength={5000} className="field resize-none" /></label>
              <button type="submit" disabled={status === "sending"} className="btn w-full bg-white text-ink disabled:opacity-60">Send proposal</button>
              <p role="status" className="min-h-6 font-normal text-white/80">{STATUS[status]}</p>
            </form>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
