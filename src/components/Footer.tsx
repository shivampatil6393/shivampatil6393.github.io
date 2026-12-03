'use client';

import { motion } from 'framer-motion';
import { GitFork, Link, Mail, Heart, Sparkles } from 'lucide-react';
import { personalInfo, contact } from '../data/portfolio';
import { useMagnetic } from '../hooks/useCustomCursor';

export const Footer = () => {
  const socialMagneticRef = useMagnetic<HTMLAnchorElement>(0.15);

  return (
    <footer className="relative border-t border-border noise-overlay" role="contentinfo">
      <div className="container-custom py-12 md:py-16">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
              <svg className="w-8 h-8 text-accent-gold" fill="none" stroke="currentColor" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth={2} strokeLinecap="round" opacity={0.3} />
                <path d="M35 30 L35 90 M35 30 L70 30 M35 60 L70 60" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                <path d="M85 30 C100 30 100 60 85 60 C70 60 70 90 85 90" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-display text-display-lg font-medium tracking-tight">
                {personalInfo.name.first}
              </span>
            </div>
            <p className="font-body text-body text-muted max-w-xs mx-auto lg:mx-0">
              {personalInfo.headline}
            </p>
          </div>

          <div className="text-center">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
                <li>
                  <a href="#projects" className="footer-link font-body text-body-sm uppercase tracking-wider">
                    Work
                  </a>
                </li>
                <li>
                  <a href="#about" className="footer-link font-body text-body-sm uppercase tracking-wider">
                    About
                  </a>
                </li>
                <li>
                  <a href="#skills" className="footer-link font-body text-body-sm uppercase tracking-wider">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#athletics" className="footer-link font-body text-body-sm uppercase tracking-wider">
                    Athletics
                  </a>
                </li>
                <li>
                  <a href="#process" className="footer-link font-body text-body-sm uppercase tracking-wider">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#contact" className="footer-link font-body text-body-sm uppercase tracking-wider">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="text-center lg:text-right">
            <div className="flex items-center justify-center lg:justify-end gap-4 mb-4">
              <a
                ref={socialMagneticRef}
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn p-2 rounded-full bg-surface border border-border text-muted hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
                aria-label="GitHub"
              >
                <GitFork className="w-5 h-5" />
              </a>
              <a
                ref={socialMagneticRef}
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn p-2 rounded-full bg-surface border border-border text-muted hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Link className="w-5 h-5" />
              </a>
              <a
                ref={socialMagneticRef}
                href={`mailto:${contact.email}`}
                className="magnetic-btn p-2 rounded-full bg-surface border border-border text-muted hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="font-body text-caption uppercase tracking-widest text-muted">
              Built with {' '}
              <span className="flex inline-flex items-center gap-1">
                <Heart className="w-3 h-3 text-red-400" aria-hidden="true" />
              </span>{' '}
              and {' '}
              <span className="flex inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-accent-gold" aria-hidden="true" />
              </span>{' '}
              by {personalInfo.name.first}
            </p>
            <p className="font-body text-caption text-muted mt-2">
              © {new Date().getFullYear()} {personalInfo.name.first} {personalInfo.name.last}. All rights reserved.
            </p>
          </div>
        </div>

        <div className="hidden lg:block mt-12 pt-8 border-t border-border overflow-hidden">
          <motion.div
            className="flex items-center justify-center gap-4"
            animate={{ x: [0, -10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <span className="font-mono text-caption uppercase tracking-widest text-muted">
              SHIVAM RAGHUNATH PATIL
            </span>
            <span className="w-[1px] h-4 bg-border" />
            <span className="font-mono text-caption uppercase tracking-widest text-muted">
              {personalInfo.title}
            </span>
            <span className="w-[1px] h-4 bg-border" />
            <span className="font-mono text-caption uppercase tracking-widest text-muted">
              MIT-WPU · PANVEL
            </span>
            <span className="w-[1px] h-4 bg-border" />
            <span className="font-mono text-caption uppercase tracking-widest text-muted">
              SHIVAM RAGHUNATH PATIL
            </span>
            <span className="w-[1px] h-4 bg-border" />
            <span className="font-mono text-caption uppercase tracking-widest text-muted">
              {personalInfo.title}
            </span>
            <span className="w-[1px] h-4 bg-border" />
            <span className="font-mono text-caption uppercase tracking-widest text-muted">
              MIT-WPU · PANVEL
            </span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};