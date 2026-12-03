'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ChevronUp, Award, GraduationCap, Briefcase } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { education, internships, certifications } from '../data/portfolio';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TimelineItemProps {
  item: typeof education[0] | typeof internships[0];
  index: number;
  type: 'education' | 'internship';
}

const TimelineItem = ({ item, index, type }: TimelineItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const isEducation = type === 'education';
  const institution = isEducation ? (item as typeof education[0]).institution : (item as typeof internships[0]).company;
  const degreeOrRole = isEducation ? (item as typeof education[0]).degree : (item as typeof internships[0]).role;
  const location = isEducation ? '' : (item as typeof internships[0]).location;
  const year = 'year' in item ? item.year : undefined;
  const result = 'result' in item ? item.result : undefined;

  return (
    <motion.div
      className="timeline-item"
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="timeline-dot" />
      <div className="timeline-content">
        <div
          className="flex items-start gap-2 p-3 sm:gap-4 sm:p-6 bg-surface/50 border border-border/30 rounded-xl cursor-pointer hover:border-accent-gold/30 hover:bg-surface transition-all duration-300"
          onClick={() => setIsExpanded(!isExpanded)}
          role="button"
          aria-expanded={isExpanded}
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsExpanded(!isExpanded); } }}
        >
          <div className="flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center">
            {type === 'education' ? (
              <GraduationCap className="w-6 h-6 text-accent-gold" />
            ) : (
              <Briefcase className="w-6 h-6 text-accent-gold" />
            )}
          </div>
          <div className="flex-1 min-w-0 wrap-anywhere">
            <div className="flex flex-wrap items-baseline gap-2 mb-2">
              <h4 className="font-display text-display-sm font-medium tracking-tight text-foreground">
                {institution}
              </h4>
              <span className="px-2 py-1 text-caption uppercase tracking-wider bg-accent-gold/10 text-accent-gold rounded-full">
                {type === 'education' ? 'Education' : 'Internship'}
              </span>
            </div>
            <p className="font-body text-body text-muted mb-1">{degreeOrRole}</p>
            <p className="font-body text-body-sm text-muted">{year && `${year} · `}{item.period}{location && ` · ${location}`}</p>
            {result && <p className="mt-1 text-body-sm text-accent-gold">Academic percentage: {result}</p>}
          </div>
          <div className="flex-shrink-0 flex items-center">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-muted" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted" />
            )}
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              ref={contentRef}
              className="mt-4 ml-16 pl-4 border-l border-border/30"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="pt-4 space-y-4">
                <p className="font-body text-body text-muted">{item.description}</p>
                {isEducation && (item as typeof education[0]).achievements && (item as typeof education[0]).achievements.length > 0 && (
                  <ul className="space-y-2">
                    {(item as typeof education[0]).achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 font-body text-body text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-gold/50 flex-shrink-0 mt-1.5" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}
                {!isEducation && (item as typeof internships[0]).achievements && (item as typeof internships[0]).achievements.length > 0 && (
                  <ul className="space-y-2">
                    {(item as typeof internships[0]).achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 font-body text-body text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-gold/50 flex-shrink-0 mt-1.5" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}
                {!isEducation && (item as typeof internships[0]).technologies && (item as typeof internships[0]).technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {(item as typeof internships[0]).technologies.map((tech) => (
                      <span key={tech} className="skill-tag">{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

interface CertificateCardProps {
  cert: typeof certifications[0];
  index: number;
}

const CertificateCard = ({ cert, index, onClick }: CertificateCardProps & { onClick: () => void }) => {
  const reducedMotion = useReducedMotion();
  return (
    <motion.button
      type="button"
      className="certificate-card group flex min-h-40 flex-col items-start justify-between gap-4 p-5 text-left"
      initial={reducedMotion ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      aria-haspopup="dialog"
    >
      <span className="flex items-center gap-2 font-mono text-caption uppercase tracking-wider text-accent-gold">
        <Award size={18} aria-hidden="true" /> Certificate
      </span>
      <span>
        <span className="block font-display text-display-sm font-medium tracking-tight text-foreground">{cert.title}</span>
        <span className="block font-body text-body-sm text-muted">{cert.issuer}</span>
      </span>
    </motion.button>
  );
};

export const Education = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.1 });
  const [modalCert, setModalCert] = useState<typeof certifications[0] | null>(null);

  useEffect(() => {
    if (!isVisible || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-item',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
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
      id="education"
      className="section relative noise-overlay film-grain"
      aria-labelledby="education-title"
    >
      <div className="container-custom">
        <div className="section-header max-w-3xl">
          <span className="section-number">04</span>
          <h2 id="education-title" className="section-title">
            Education
          </h2>
        </div>

        <div ref={sectionRef} className="space-y-24">
          <div>
            <h3 className="font-display text-display-sm font-medium tracking-tight mb-10 text-foreground">
              Academic Journey
            </h3>
            <div className="relative">
              <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-border/50" aria-hidden="true" />
              {education.map((item, index) => (
                <TimelineItem key={item.id} item={item} index={index} type="education" />
              ))}
            </div>
          </div>

          {internships.length > 0 && (
            <div>
              <h3 className="font-display text-display-sm font-medium tracking-tight mb-10 text-foreground">
                Professional Experience
              </h3>
              <div className="relative">
                <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-border/50" aria-hidden="true" />
                {internships.map((item, index) => (
                  <TimelineItem key={item.id} item={item} index={index} type="internship" />
                ))}
              </div>
            </div>
          )}

          {certifications.length > 0 && <div>
            <h3 className="font-display text-display-sm font-medium tracking-tight mb-10 text-foreground">
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  index={index}
                  onClick={() => setModalCert(cert)}
                />
              ))}
            </div>
          </div>}
        </div>
      </div>

      <AnimatePresence>
        {modalCert && (
          <motion.div
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
            onClick={() => setModalCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              className="relative max-w-2xl w-full max-h-[90vh] overflow-auto rounded-xl border border-border bg-surface p-6 pr-16 md:p-8 md:pr-20"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground transition-colors"
                onClick={() => setModalCert(null)}
                aria-label="Close certificate"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {modalCert.image && <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface mb-6">
                <img
                  src={modalCert.image}
                  alt={`${modalCert.title} certificate from ${modalCert.issuer}`}
                  className="w-full h-full object-cover"
                />
              </div>}

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-accent-gold flex-shrink-0" />
                  <div>
                    <h3 id="cert-modal-title" className="font-display text-display-md font-medium tracking-tight text-foreground">
                      {modalCert.title}
                    </h3>
                    <p className="font-body text-body text-muted">{modalCert.issuer}</p>
                  </div>
                </div>


              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};