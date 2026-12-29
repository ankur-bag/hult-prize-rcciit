import React from "react";
import { Plus } from "lucide-react";
import { EMAIL } from "../utils/data";

const FAQS = [
  ["What is the Hult Prize?", "A global student startup competition for ventures that solve social and environmental problems. It began in 2010."],
  ["Who can take part at RCCIIT?", "Students of RCC Institute of Information Technology. Get in touch with us for this year’s team rules."],
  ["Do I need a finished product?", "No. Start with a problem you care about. Our workshops help you shape the solution and the pitch."],
  ["What happens if my team wins on campus?", "You are fast-tracked to the Regional Summits."],
  ["How do I register?", `Email ${EMAIL} and our team will guide you.`],
];

export default function Faq() {
  return (
    <section id="faq" className="py-28 md:py-36">
      <div className="wrap relative z-20 grid gap-12 lg:grid-cols-[2fr_3fr]">
        <h2 data-split className="title">Questions students ask</h2>
        <div>
          {FAQS.map(([q, a]) => (
            <details data-fade key={q} name="faq" className="group border-b border-white/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-xl transition-colors md:text-2xl [&::-webkit-details-marker]:hidden">
                {q}
                <Plus aria-hidden className="shrink-0 text-heritage transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="pb-6 max-w-xl text-lg text-white/70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
