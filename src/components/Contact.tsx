import React from "react";
import { EMAIL, MAILTO } from "../utils/data";

export default function Contact() {
  return (
    <section id="contact" className="py-28 md:py-40">
      <div className="wrap relative z-20">
        <div className="text-center">
          <h2 data-split className="text-balance font-serif text-[clamp(3.5rem,13vw,12rem)] leading-[.92] tracking-[-0.03em]">Come build with us</h2>
          <a href={MAILTO} className="btn mt-10 max-w-full break-all border border-white/40 py-3 md:text-xl">{EMAIL}</a>
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-[2fr_3fr]">
          <div data-fade className="space-y-8 text-lg">
            <address className="not-italic">
              RCC Institute of Information Technology
              <br />Canal S Rd, Beleghata,
              <br />Kolkata – 700 015, West Bengal, India
            </address>
            <p>
              <a href="tel:+918013832570" className="hover:text-heritage">+91 80138 32570</a>
              <br />
              <a href="tel:+918777723225" className="hover:text-heritage">+91 87777 23225</a>
            </p>
          </div>
          <div className="h-[420px] overflow-hidden rounded-[2rem] bg-[#1b1a1f]">
            <iframe
              title="Map showing RCC Institute of Information Technology"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2228021835876!2d88.39382967507734!3d22.559261579501158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027686b848fb8d%3A0xed09795e4836e886!2sRCC%20Institute%20of%20Information%20Technology!5e1!3m2!1sen!2sin!4v1765637211556!5m2!1sen!2sin"
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
