'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { athletics } from '../data/portfolio';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Athletics = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.1 });
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isVisible || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.athletics-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.athletics-image',
        { scale: 1.05, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top 80%',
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
      id="athletics"
      className="section relative noise-overlay film-grain"
      aria-labelledby="athletics-title"
    >
      <div className="container-custom">
        <div className="section-header max-w-3xl">
          <span className="section-number">05</span>
          <h2 id="athletics-title" className="section-title">
            Beyond Technology
          </h2>
          <p className="font-body text-body-lg text-muted mt-4 athletics-reveal">
            Built with discipline. Driven by ambition.
          </p>
        </div>

        <div ref={sectionRef} className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5 lg:col-start-1">
            <motion.div
              className="athletics-reveal space-y-10"
            >
              <div>
                <h3 className="font-display text-display-md font-medium tracking-tight mb-4 text-foreground">
                  {athletics.sport}
                </h3>
                <p className="font-body text-body text-accent-gold uppercase tracking-wider mb-6">
                  {athletics.level}
                </p>
                <p className="font-body text-body-lg text-muted leading-relaxed">
                  {athletics.philosophy}
                </p>
              </div>

            </motion.div>
          </div>

          {athletics.images.length > 0 && <div className="lg:col-span-7 lg:col-start-6">
            <motion.div
              className="athletics-reveal"
            >
              <h3 className="font-display text-display-sm font-medium tracking-tight mb-8 text-foreground">
                Training &amp; Competition
              </h3>
              <div
                ref={galleryRef}
                className="grid grid-cols-2 md:grid-cols-3 gap-4"
                role="list"
                aria-label="Athletics photography gallery"
              >
                {athletics.images.map((image, index) => (
                  <motion.div
                    key={index}
                    className="athletics-image relative group cursor-pointer"
                    role="listitem"
                    onClick={() => setModalIndex(index)}
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setModalIndex(index); } }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url(${image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                      <div className="w-full">
                        <span className="font-mono text-caption uppercase tracking-wider text-accent-gold">
                          Image {index + 1}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>}
        </div>
      </div>

      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
            onClick={() => setModalIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Athletics photo ${modalIndex + 1} of ${athletics.images.length}`}
          >
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground transition-colors hidden md:block"
              onClick={(e) => { e.stopPropagation(); setModalIndex((modalIndex - 1 + athletics.images.length) % athletics.images.length); }}
              aria-label="Previous image"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground transition-colors hidden md:block"
              onClick={(e) => { e.stopPropagation(); setModalIndex((modalIndex + 1) % athletics.images.length); }}
              aria-label="Next image"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground transition-colors"
              onClick={(e) => { e.stopPropagation(); setModalIndex(null); }}
              aria-label="Close gallery"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <motion.div
              className="relative max-w-5xl max-h-[90vh] w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-surface">
                <img
                  src={athletics.images[modalIndex]}
                  alt={`Athletics training/competition photo ${modalIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="font-body text-body-sm text-muted">
                  Image {modalIndex + 1} of {athletics.images.length}
                </p>
              </div>
            </motion.div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 md:hidden">
              <button
                className="p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground transition-colors"
                onClick={(e) => { e.stopPropagation(); setModalIndex((modalIndex - 1 + athletics.images.length) % athletics.images.length); }}
                aria-label="Previous image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                className="p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground transition-colors"
                onClick={(e) => { e.stopPropagation(); setModalIndex((modalIndex + 1) % athletics.images.length); }}
                aria-label="Next image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};