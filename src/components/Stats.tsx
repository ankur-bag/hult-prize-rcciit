import React from "react";

// Figures as published on hultprize.org
const STATS = [
  { value: 130, suffix: "+", label: "participating countries" },
  { value: 200, suffix: "K+", label: "participants every year" },
  { value: 50, suffix: "K+", label: "entrepreneurs" },
];

export default function Stats() {
  return (
    <section aria-label="Hult Prize worldwide" className="py-28 md:py-40">
      <div className="wrap">
        <h2 data-split className="title relative z-20 max-w-[16ch]">One campus round, inside a worldwide competition</h2>
        <dl className="relative z-20 mt-20">
          {STATS.map((s) => (
            <div key={s.label} className="group">
              <div data-line className="h-px bg-white/20" />
              <div data-fade className="flex flex-col-reverse gap-1 py-6 md:flex-row-reverse md:items-end md:justify-between">
                <dt className="text-xl text-white/70 transition-colors duration-500 group-hover:text-white md:pb-5 md:text-2xl">{s.label}</dt>
                <dd className="font-serif text-[clamp(5.5rem,17vw,16rem)] leading-[.85] tabular-nums transition-[translate,color] duration-700 group-hover:translate-x-4 group-hover:text-heritage">
                  <span data-count>{s.value}</span>{s.suffix}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
