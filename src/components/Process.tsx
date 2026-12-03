'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { process } from '../data/portfolio';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const processIcons: Record<string, React.ReactNode> = {
  search: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  'book-open': (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19.5A7 7 0 0012 12c0-2.52 1.063-4.82 2.879-6.423M12 12a7 7 0 00-3.52 6.09" />
    </svg>
  ),
  'pen-tool': (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  ),
  code: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 16l4-16M6 12a4 4 0 118 0 4 4 0 01-8 0z" />
    </svg>
  ),
  'trending-up': (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
};

export const Process = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (!isVisible || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-step',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible, reducedMotion]);

  return (
    <section
      ref={ref}
      id="process"
      className="section relative noise-overlay film-grain overflow-hidden"
      aria-labelledby="process-title"
    >
      <div className="container-custom">
        <div className="section-header max-w-3xl">
          <span className="section-number">06</span>
          <h2 id="process-title" className="section-title">
            Creative Process
          </h2>
          <p className="font-body text-body-lg text-muted mt-4">
            How I approach building software and AI systems &mdash; from problem discovery to continuous improvement.
          </p>
        </div>

        <div ref={sectionRef} className="relative">


          <div className="relative space-y-8 lg:space-y-12">
            {process.map((step) => (
              <motion.div
                key={step.number}
                className="process-step relative"
              >
                <div className="grid md:grid-cols-[minmax(9rem,1fr)_minmax(0,2fr)] gap-6 lg:gap-12 items-start">
                  <div className="relative z-10">
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 w-6 h-6 rounded-full bg-background border-4 border-accent-gold z-20" />
                    <div className="text-center pt-10">
                      <span className="font-mono text-caption uppercase tracking-widest text-accent-gold block mb-2">
                        Step {step.number}
                      </span>
                      <h3 className="font-display text-display-md font-medium tracking-tight text-foreground">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <div className="relative p-5 rounded-xl bg-surface border border-border">
                    <div className="absolute left-0 top-10 w-1 h-full bg-accent-gold/20 hidden lg:block" />
                    <div className="pl-6 lg:pl-0">
                      <div className="w-16 h-16 rounded-2xl bg-surface/50 border border-border/30 flex items-center justify-center text-accent-gold mb-6 backdrop-blur-sm">
                        {processIcons[step.icon]}
                      </div>
                      <p className="font-body text-body-lg text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-24 pt-20"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-center">
              <p className="font-body text-body-lg text-muted max-w-2xl mx-auto mb-8">
                This process isn&apos;t linear &mdash; it&apos;s iterative. Each cycle through these stages refines the solution.
                The best systems emerge from repeated passes, not perfect first attempts.
              </p>
              <div className="flex items-center justify-center gap-4 text-muted">
                <span className="w-24 h-[1px] bg-border/30" />
                <span className="font-mono text-caption uppercase tracking-widest">Iterate</span>
                <span className="w-24 h-[1px] bg-border/30" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};