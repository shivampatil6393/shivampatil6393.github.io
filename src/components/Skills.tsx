'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { skills } from '../data/portfolio';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const skillCategories = [
  { key: 'programming', label: 'Programming', icon: 'code' },
  { key: 'aiMl', label: 'AI & Machine Learning', icon: 'cpu' },
  { key: 'frameworks', label: 'Frameworks & Libraries', icon: 'layers' },
  { key: 'databases', label: 'Databases', icon: 'database' },
  { key: 'developerTools', label: 'Developer Tools', icon: 'terminal' },
  { key: 'cloudDeployment', label: 'Cloud & Deployment', icon: 'cloud' },
];

export const Skills = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (!isVisible || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-category',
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
        '.skill-tag',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.02,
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
      id="skills"
      className="section relative noise-overlay film-grain"
      aria-labelledby="skills-title"
    >
      <div className="container-custom">
        <div className="section-header max-w-3xl">
          <span className="section-number">03</span>
          <h2 id="skills-title" className="section-title">
            Technical Skills
          </h2>
          <p className="font-body text-body-lg text-muted mt-4">
            Tools and topics across software development, AI, and cloud computing.
          </p>
        </div>

        <div ref={sectionRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => {
            const categorySkills = skills[category.key as keyof typeof skills] || [];

            return (
              <motion.div
                key={category.key}
                className="skill-category group"
                style={{ transitionDelay: `${catIndex * 80}ms` }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-surface/50 border border-border/30 flex items-center justify-center text-accent-gold group-hover:scale-110 transition-transform duration-300 group-hover:border-accent-gold/50 group-hover:bg-surface">
                    {category.icon === 'code' && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 16l4-16M6 12a4 4 0 118 0 4 4 0 01-8 0z" />
                      </svg>
                    )}
                    {category.icon === 'cpu' && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                    )}
                    {category.icon === 'layers' && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                      </svg>
                    )}
                    {category.icon === 'database' && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                      </svg>
                    )}
                    {category.icon === 'terminal' && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                    {category.icon === 'cloud' && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-display-sm font-medium tracking-tight text-foreground">
                      {category.label}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill, index) => (
                    <span
                      key={skill.name}
                      className="skill-tag"
                      style={{ transitionDelay: `${index * 30}ms` }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};