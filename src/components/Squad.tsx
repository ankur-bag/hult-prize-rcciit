import React from "react";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { TEAM } from "../utils/data";

export default function Squad() {
  return (
    <section id="team" className="py-28 md:py-40">
      <div className="wrap max-w-[64rem]">
        <div className="flex items-center justify-between gap-6">
          <h2 data-split className="title relative z-20">The students running it</h2>
          <span data-dock data-turn="37.3" data-roll="-0.14" aria-hidden className="aspect-square w-24 shrink-0 md:w-48" />
        </div>

        <div className="relative z-20 mt-14 grid gap-5 md:grid-cols-2">
          {TEAM.map((m, i) => (
            <article data-fade key={m.name} className={`group ${i ? "md:mt-20" : ""}`}>
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#1b1a1f]">
                {m.img ? (
                  <Image src={m.img} alt={m.name} fill sizes="(min-width: 768px) 470px, 100vw" className="object-cover grayscale transition duration-700 group-hover:grayscale-0" />
                ) : (
                  <span aria-hidden className="grid h-full place-items-center font-serif text-9xl text-white/70 transition-colors duration-700 group-hover:text-heritage">{m.name.split(" ").map((w) => w[0]).join("")}</span>
                )}
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl">{m.name}</h3>
                  <p className="text-white/60">{m.role}</p>
                  {m.quote && <p className="mt-2 text-white/70">“{m.quote}”</p>}
                </div>
                {m.linkedin && (
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-ink">
                    <Linkedin size={20} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
