'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 'ceiba-software',
    company: 'Ceiba Software',
    role: 'Software Architecture Intern',
    period: 'Dec 2026 - Present',
    location: 'Medellín, Colombia · Remote',
    summary: 'Joining Ceiba Software as a Software Architecture Intern, focusing on software architecture, technical design and the engineering principles behind scalable software solutions.',
  },
  {
    id: 'compila',
    company: 'Compila',
    role: 'Junior Full-Stack Developer',
    period: 'Feb 2026 - Dec 2026',
    location: 'Bogotá, Colombia · Remote',
    summary: 'Contributed to the development of multiple web platforms and digital products for clients across different industries, working across frontend, backend, database architecture, third-party integrations and production deployment.',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.experience-heading',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.experience-heading',
              start: 'top 82%',
              end: 'top 58%',
              scrub: 0.7,
            },
          },
        );

        gsap.utils.toArray<HTMLElement>('.experience-card').forEach((card) => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 0.7,
            },
          });

          timeline
            .fromTo(
              card,
              { x: 88, opacity: 0 },
              { x: 0, opacity: 1, duration: 1, ease: 'none' }
            )
            .fromTo(
              card.querySelectorAll('.experience-detail'),
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: 'none' },
              0.15
            );
        });

        gsap.utils.toArray<HTMLElement>('.experience-project').forEach((project) => {
          gsap.fromTo(
            project,
            { x: 40, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: project,
                start: 'top 88%',
                end: 'top 68%',
                scrub: 0.6,
              },
            }
          );
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="overflow-x-clip border-t border-foreground/10 px-6 py-16 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <header className="experience-heading mb-10 sm:mb-14">
          <h2
            id="experience-title"
            className="text-4xl font-black tracking-[-0.06em] sm:text-6xl"
          >
            Professional Experience
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/70 sm:text-lg">
            Complete products, from architecture through to deployment.
          </p>
        </header>

        <div className="grid gap-6">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="experience-card border border-foreground/20 bg-background p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
                <div className="experience-detail">
                  <p className="font-mono text-xs text-foreground/65 sm:text-sm">
                    {experience.company} <span aria-hidden="true">/</span> {experience.period}
                  </p>
                  <h3 className="mt-5 max-w-xl text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[0.94] tracking-[-0.06em]">
                    {experience.role}
                  </h3>
                  <p className="mt-4 text-sm text-foreground/65 sm:text-base">
                    {experience.location}
                  </p>
                </div>

                <div className="experience-detail flex items-center">
                  <p className="max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
                    {experience.summary}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
