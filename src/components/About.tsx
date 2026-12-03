'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { personalInfo, aboutCopy } from '../data/portfolio';
import { AboutArtwork } from './AboutArtwork';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const About = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.15 });

  useEffect(() => {
    if (!isVisible || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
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
      id="about"
      className="section relative noise-overlay"
      aria-labelledby="about-title"
    >
      <div className="container-custom">
        <div className="section-header max-w-3xl">
          <span className="section-number">01</span>
          <h2 id="about-title" className="section-title">
            About Me
          </h2>
        </div>

        <div ref={sectionRef} className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-7 lg:col-start-1">
            <div className="space-y-8">
              <motion.p
                className="about-reveal font-body text-body-lg text-muted leading-relaxed max-w-2xl"
              >
                {aboutCopy}
              </motion.p>

              <motion.div
                className="about-reveal"
              >
                <h3 className="font-display text-display-sm font-medium tracking-tight mb-6 text-foreground">
                  What I&apos;m Exploring
                </h3>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {personalInfo.interests.map((interest, index) => (
                    <li key={index} className="flex items-center gap-3 font-body text-body text-muted group">
                      <motion.span
                        className="w-2 h-2 rounded-full bg-accent-gold/50 flex-shrink-0 transition-all duration-300 group-hover:bg-accent-gold group-hover:scale-150"
                        whileHover={{ scale: 1.5 }}
                      />
                      {interest}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="about-reveal pt-8 border-t border-border/50"
              >
                <h3 className="font-display text-display-sm font-medium tracking-tight mb-6 text-foreground">
                  Currently
                </h3>
                <dl className="space-y-5 font-body text-body text-muted">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <dt className="font-medium text-foreground min-w-[140px] uppercase tracking-wider text-caption text-muted">Education</dt>
                    <dd>{personalInfo.education}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <dt className="font-medium text-foreground min-w-[140px] uppercase tracking-wider text-caption text-muted">Location</dt>
                    <dd>{personalInfo.location}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <dt className="font-medium text-foreground min-w-[140px] uppercase tracking-wider text-caption text-muted">Focus</dt>
                    <dd className="text-accent-gold/90">{personalInfo.interests.join(', ')}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <dt className="font-medium text-foreground min-w-[140px] uppercase tracking-wider text-caption text-muted">Athletics</dt>
                    <dd>{personalInfo.sports}</dd>
                  </div>
                </dl>
              </motion.div>
            </div>
          </div>

          <div className="about-art-slot lg:col-span-5 lg:col-start-8">
            <AboutArtwork />
          </div>
        </div>
      </div>
    </section>
  );
};