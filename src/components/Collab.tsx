import React from "react";
import Image from "next/image";

// Shown once a proposal is delivered: it flies off, gets stamped, then the two marks join
export default function Collab({ partner, onReset }: { partner: string; onReset: () => void }) {
  return (
    <div className="flex min-h-[40rem] flex-col items-center justify-center overflow-hidden text-center">
      <div aria-hidden className="relative grid h-80 w-full place-items-center [&>*]:[grid-area:1/1]">
        {/* 1. Paper plane */}
        <svg viewBox="0 0 120 100" className="send-plane w-32 opacity-0">
          <path d="M4 48 116 6 88 92 58 66Z" fill="#f1efec" />
          <path d="M58 66 116 6 40 56 46 88Z" fill="#EC2088" />
        </svg>

        {/* 2. Marks join, with the sun behind them */}
        <div className="send-marks relative grid place-items-center">
          <span className="send-sun absolute h-72 w-72 rounded-full border border-white/20" />
          <span className="send-sun absolute h-52 w-52 rounded-full border border-heritage/60" />
          <div className="relative flex">
            <span className="join-left grid h-24 w-24 place-items-center rounded-full bg-night ring-1 ring-white/30">
              <Image src="/logo.webp" alt="" width={70} height={43} />
            </span>
            <span className="join-right font-serif -ml-4 grid h-24 w-24 place-items-center rounded-full bg-heritage text-4xl text-white">
              {partner.trim().slice(0, 2).toUpperCase()}
            </span>
          </div>
        </div>

        {/* 3. Stamp */}
        <span className="send-stamp z-10 translate-x-10 translate-y-32 rounded-xl border-4 border-double border-heritage bg-night px-4 py-2 text-left font-semibold leading-tight text-heritage">
          Proposal received
          <span className="block font-serif text-lg">Hult Prize RCCIIT</span>
        </span>
      </div>

      <div role="status" className="send-text mt-8">
        <h3 className="break-words font-serif text-4xl md:text-5xl">
          Here’s to {partner} and us
        </h3>
        <p className="mt-3 text-lg text-white/70">Your proposal was sent. We will reply by email.</p>
      </div>
      <button type="button" onClick={onReset} className="send-text btn mt-8 border border-white/30">Send another</button>
    </div>
  );
}
