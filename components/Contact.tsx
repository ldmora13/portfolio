"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import FancyButton from "@/components/ui/button/FancyButton";
import { TransitionLink } from "@/components/transitions/TransitionLink";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".home-contact-content",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
          },
        },
      );
    });
    return () => media.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-contact-title"
      className="overflow-hidden border-t border-foreground/10 px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="home-contact-content mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <div>
          <h2 id="home-contact-title" className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            Let&apos;s build something meaningful
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground/65 sm:text-lg">
             Have an idea or project? I&apos;d love to hear from you.
          </p>
        </div>
        <TransitionLink
          href="/contact"
          aria-label="Get in touch"
          className="group inline-flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        >
          <FancyButton>Get in touch</FancyButton>
          <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </TransitionLink>
      </div>
    </section>
  );
}
