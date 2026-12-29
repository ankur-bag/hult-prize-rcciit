"use client";
import React from "react";

const STEPS = [
  { title: "Form your team", text: "Find classmates who care about the same problem." },
  { title: "Pitch on campus", text: "Present your venture to the jury at the RCCIIT on-campus round." },
  { title: "Regional Summits", text: "Campus winners are fast-tracked to compete against other universities." },
  { title: "Compete for $1M", text: "The global winning team receives 1 million USD in seed funding." },
];

// Scroll position (fraction of the pinned stretch) where the coin rests on each step
const rest = (i: number) => 0.08 + i * 0.28;

function goTo(i: number) {
  const el = document.getElementById("how")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * (rest(i) + 0.03), behavior: still ? "auto" : "smooth" });
}

// The climb: four arches, each taller. The coin hops up them while the screen holds still.
export default function Journey() {
  return (
    <section id="how" data-track className="relative h-[380vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <h2 data-split className="title wrap relative z-20 pt-24">Four steps, each one higher</h2>
        <div className="absolute inset-y-0 left-1/2 w-[min(86rem,100%)] -translate-x-1/2 max-md:px-3 md:px-8">
          <ol className="relative h-full">
            {STEPS.map((s, i) => (
              <li key={s.title} className="step absolute bottom-[13rem] left-[calc(var(--i)*25%)] h-[calc(12svh+var(--i)*7svh)] w-1/4 px-1 md:bottom-0 md:h-[calc(46svh+var(--i)*8svh)] md:px-2" style={{ "--i": i } as React.CSSProperties}>
                <div data-rise className="arch relative flex h-full flex-col items-center rounded-t-full p-2 md:p-4">
                  <span data-dock data-at={rest(i)} data-until={rest(i) + 0.06} data-turn={(i + 2) * 6.2832} data-hop={i ? 1 : undefined} className="socket w-full max-w-[min(10rem,17svh)] shrink-0" />
                  <button type="button" onClick={() => goTo(i)} aria-label={`Step ${i + 1}: ${s.title}`} className="absolute inset-0 z-20 cursor-pointer rounded-t-full" />
                  <div className="step-text pointer-events-none relative z-20 mt-auto w-full pb-6 text-left max-md:absolute max-md:left-[calc(var(--i)*(-100%-0.5rem))] max-md:top-full max-md:w-[400%] max-md:px-3 max-md:pt-6 md:px-2">
                    <span aria-hidden className="block font-serif text-6xl leading-none md:text-7xl">{i + 1}</span>
                    <h3 className="mt-2 text-2xl leading-tight tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-white/80">{s.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
