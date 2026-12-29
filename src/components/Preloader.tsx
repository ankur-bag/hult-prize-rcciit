import React from "react";
import Image from "next/image";

// CSS only, so it always clears even if JavaScript fails. Sits under the pink frame.
export default function Preloader() {
  return (
    <div aria-hidden className="preloader pointer-events-none fixed inset-0 z-[80]">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="preloader-col" style={{ "--i": i } as React.CSSProperties} />
      ))}
      <div className="preloader-mark absolute inset-0 grid place-items-center">
        <div className="relative grid h-56 w-56 place-items-center rounded-full border border-white/10">
          <svg viewBox="0 0 100 100" className="absolute inset-[-1px] -rotate-90">
            <circle cx="50" cy="50" r="49.5" pathLength="1" className="preloader-ring" />
          </svg>
          <div className="preloader-logo">
            <Image src="/logo.webp" alt="" width={130} height={80} preload />
          </div>
        </div>
      </div>
    </div>
  );
}
