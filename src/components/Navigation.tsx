'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GitFork, Link, Download } from 'lucide-react';
import { useLenis } from '../context/LenisContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { personalInfo, contact } from '../data/portfolio';
import { useMagnetic } from '../hooks/useCustomCursor';

const navSections = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#education' },
  { label: 'Athletics', href: '#athletics' },
  { label: 'Process', href: '#process' },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();
  const buttonMagneticRef = useMagnetic<HTMLButtonElement>(0.4);
  const anchorMagneticRef = useMagnetic<HTMLAnchorElement>(0.4);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    navSections.forEach((section) => {
      const element = document.querySelector(section.href);
      if (element) observer.observe(element);
    });

    const contactElement = document.querySelector('#contact');
    if (contactElement) observer.observe(contactElement);

    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    if (href === '#home') {
      if (lenis) lenis.scrollTo(0, { immediate: reducedMotion });
      else window.scrollTo(0, 0);
    } else {
      const element = document.querySelector(href);
      if (element) {
        if (lenis) lenis.scrollTo(element, { offset: -80, immediate: reducedMotion });
        else element.scrollIntoView();
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-expo ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border/50'
            : 'bg-transparent'
        }`}
        role="banner"
      >
        <nav className="editorial-nav" aria-label="Main navigation">
          <div className="flex items-center justify-between gap-6 h-18">
            <div className="flex items-center gap-4">
              <button
                ref={buttonMagneticRef}
                className="magnetic-btn p-2 rounded-full hover:bg-surface/50 transition-colors"
                onClick={() => scrollTo('#home')}
                aria-label="Go to home"
              >
                <span className="editorial-brand">SP</span>
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-[clamp(1rem,2.5vw,2.8rem)]">
              {navSections.map((section, index) => (
                <button
                  key={section.href}
                  ref={buttonMagneticRef}
                  className={`magnetic-btn nav-link relative ${activeSection === section.href ? 'active text-foreground' : 'text-muted'}`}
                  onClick={() => scrollTo(section.href)}
                >
                  <span className="mr-2 opacity-60">0{index + 1}</span>{section.label}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-[clamp(.75rem,2.25vw,2.8rem)]">
              <span title={personalInfo.availability} className="hidden xl:inline-flex items-center gap-2 text-sm whitespace-nowrap"><span className="size-1.5 rounded-full bg-green-400" />Available for Internship</span>
              <button type="button" className="whitespace-nowrap rounded-full border border-foreground/65 px-5 py-3 text-sm hover:bg-foreground hover:text-background" onClick={() => scrollTo('#contact')}>Get in Touch ↗</button>
            </div>
            <button
              ref={buttonMagneticRef}
              className="lg:hidden magnetic-btn p-2 rounded-full bg-surface/50 border border-border/30 text-foreground"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-background flex flex-col overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="container-custom flex-1 flex flex-col justify-center py-12">
              <motion.div
                className="flex flex-col items-start gap-5"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {navSections.map((section, index) => (
                  <button
                    key={section.href}
                    ref={buttonMagneticRef}
                    className={`magnetic-btn nav-link text-display-sm font-medium ${activeSection === section.href ? 'active text-foreground' : 'text-muted'} w-full text-left`}
                    onClick={() => scrollTo(section.href)}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    {section.label}
                  </button>
                ))}
                <button className="nav-link" onClick={() => scrollTo('#contact')}>Get in Touch</button>
              </motion.div>

              <motion.div
                className="mt-8 flex flex-col gap-3"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  ref={anchorMagneticRef}
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn flex items-center gap-3 text-body text-muted hover:text-accent-gold transition-colors duration-300"
                >
                  <GitFork className="w-6 h-6" />
                  GitHub
                </a>
                <a
                  ref={anchorMagneticRef}
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn flex items-center gap-3 text-body text-muted hover:text-accent-gold transition-colors duration-300"
                >
                  <Link className="w-6 h-6" />
                  LinkedIn
                </a>
                <a
                  ref={anchorMagneticRef}
                  href={contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn btn-primary w-fit mt-4"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {contact.hasResume ? 'Download Resume' : 'Request Resume'}
                </a>
              </motion.div>

              <motion.div
                className="mt-6 pt-5 border-t border-border/30"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-body text-body-sm text-muted uppercase tracking-widest">
                  {personalInfo.availability}
                </p>
              </motion.div>
            </div>

            <button
              className="fixed top-4 right-4 p-3 rounded-full bg-surface/50 border border-border/30 text-foreground hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};