"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import BoardingPass from "@/components/ui/BoardingPass";
import Crosshair from "@/components/ui/Crosshair";
import { TopographyBackground } from "@/components/ui/background/TopographyBackground";
import { TransitionLink } from "@/components/transitions/TransitionLink";

const socials = [
  {
    label: "LinkedIn",
    detail: "Let's talk about opportunities",
    href: "https://www.linkedin.com/in/luis-david-mora-337253268/",
    Icon: FaLinkedin,
  },
  {
    label: "Email",
    detail: "morap.dev@gmail.com",
    href: "mailto:morap.dev@gmail.com",
    Icon: Mail,
  },
  {
    label: "GitHub",
    detail: "Explore my work and projects",
    href: "https://github.com/ldmora13",
    Icon: FaGithub,
  },
];

export default function ContactPage() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(".contact-kicker", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 })
        .fromTo(".contact-title-line", { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 0.75, stagger: 0.08 }, "-=0.18")
        .fromTo(".contact-intro", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
        .fromTo(".contact-pass", { y: 24, rotate: 2, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 0.7 }, "-=0.35")
        .fromTo(".contact-networks", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.35");

      gsap.to(".contact-orbit", {
        rotate: 360,
        duration: 42,
        ease: "none",
        repeat: -1,
        transformOrigin: "center center",
      });
    });

    return () => media.revert();
  }, { scope: pageRef });

  return (
    <main
      id="top"
      ref={pageRef}
      className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-background text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <TopographyBackground
          className="absolute inset-0 h-full w-full opacity-80"
          lineColor="rgba(116, 116, 116, 0.26)"
          levels={13}
          speed={0.42}
          scale={0.9}
          peak={0.75}
          interactive={false}
        />
        <div className="contact-orbit absolute -right-48 top-24 size-[34rem] rounded-full border border-foreground/[0.07] sm:right-[-9rem] sm:top-20 sm:size-[48rem]">
          <div className="absolute left-[18%] top-[17%] size-2 rounded-full bg-amber-500 shadow-[0_0_22px_4px_rgba(245,158,11,0.42)]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/45 to-background" />
      </div>

      <div className="pointer-events-none fixed inset-0 z-50 hidden lg:block" aria-hidden="true">
        <Crosshair color="#e9a746" opacity={0.45} thickness={1} gap={7} smoothing={0.45} showCoordinates={false} targetEffect="lock" clickPulse />
      </div>

      <header className="relative z-10 flex h-14 shrink-0 items-center justify-between px-5 sm:px-10">
        <TransitionLink href="/" className="font-mono text-[10px] tracking-[0.16em] transition-opacity hover:opacity-60 sm:text-xs">MORA / PORTFOLIO</TransitionLink>
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-5 py-8 sm:gap-12 sm:px-10 sm:py-12">
        <section className="grid grid-cols-1 items-center gap-8 md:flex-1 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:gap-10">
          <div className="relative flex flex-col justify-center lg:py-5">
            <p className="contact-kicker mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-foreground/55 sm:mb-5">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
              AVAILABLE
            </p>
            <h1 className="text-[clamp(2.8rem,6vw,5.6rem)] font-semibold leading-[0.9] tracking-[-0.075em]">
              <span className="block overflow-hidden pb-1"><span className="contact-title-line block">Let&apos;s make</span></span>
              <span className="block overflow-hidden pb-2 md:hidden"><span className="contact-title-line block">it matter<span className="text-amber-500">.</span></span></span>
              <span className="hidden overflow-hidden pb-1 md:block"><span className="contact-title-line block text-foreground/45">something</span></span>
              <span className="hidden overflow-hidden pb-2 md:block"><span className="contact-title-line block">matter<span className="text-amber-500">.</span></span></span>
            </h1>
            <p className="contact-intro mt-4 max-w-lg text-sm leading-relaxed text-foreground/65 sm:mt-5 sm:text-base">
              Have an idea, a product, or a technical challenge? Let&apos;s talk about how to bring it to life.
            </p>
          </div>

          <div className="contact-pass relative mx-auto w-full max-w-md md:max-w-[410px] md:justify-self-end">
            <div className="relative z-10">
              <BoardingPass
                className="max-w-none"
                cardClassName="shadow-[0_24px_70px_rgba(0,0,0,0.15)]"
                flight={{
                  airline: "MORA",
                  number: "",
                  from: { code: "MDE", city: "Medellín, Colombia", time: "" },
                  to: { code: "WEB", city: "ANYWHERE", time: "" },
                  date: "",
                  gate: "OPEN",
                  boards: "TO",
                  seat: "YOUR",
                  group: "IDEA",
                  passenger: "Luis David Mora",
                  status: "boarding",
                  note: "",
                }}
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-networks-title" className="contact-networks flex flex-col justify-center border-t border-foreground/15 pt-5">
          <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
            <h2 id="contact-networks-title" className="font-mono text-[10px] tracking-[0.2em] text-foreground/45 sm:text-xs">DIRECT CHANNELS</h2>
            <p className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.08em] text-foreground/50 sm:text-[10px] sm:tracking-[0.12em]">
              <MapPin aria-hidden="true" className="size-3" /> MEDELLÍN, COLOMBIA · UTC−5
            </p>
          </div>
          <div className="grid grid-cols-1 divide-y divide-foreground/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {socials.map(({ label, detail, href, Icon }) => {
              const external = href.startsWith("https://");
              return (
                <a
                  className="group flex min-h-[76px] items-center justify-between gap-4 py-4 transition-colors hover:text-amber-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 sm:min-h-24 sm:px-5 sm:py-5 first:sm:pl-0 last:sm:pr-0"
                  href={href}
                  key={label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.035] transition-colors group-hover:border-amber-500/30 group-hover:bg-amber-500/[0.08]">
                      <Icon aria-hidden="true" className="size-5 text-foreground/60 transition-colors group-hover:text-amber-500" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-base font-medium sm:text-lg">{label}</span>
                      <span className="block text-xs leading-relaxed text-foreground/55 sm:text-sm">{detail}</span>
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-foreground/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-5" />
                </a>
              );
            })}
          </div>
        </section>
      </div>
      <footer className="relative z-10 flex flex-col gap-3 border-t border-foreground/10 px-6 py-5 font-mono text-[9px] tracking-[0.14em] text-foreground/45 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>LUIS DAVID MORA · MEDELLÍN, COLOMBIA</span>
      </footer>
    </main>
  );
}
