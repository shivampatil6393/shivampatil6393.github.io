import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { GitFork, ExternalLink } from 'lucide-react';
import { personalInfo, type projects } from '../data/portfolio';

export default function ProjectCaseStudy({ openProject, reducedMotion }: { openProject: typeof projects[0]; reducedMotion: boolean }) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-study-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'expo.out',
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [openProject, reducedMotion]);

  return (
    <div ref={contentRef} className="relative min-h-screen">
      <div className="case-study-header relative">
        <div
          className="case-study-hero-image absolute inset-0"
          style={{
            backgroundImage: openProject.images[0] || openProject.thumbnail ? `url(${openProject.images[0] || openProject.thumbnail})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-accent-gold/5 via-transparent to-transparent opacity-30" />
        <div className="case-study-content container-custom relative pb-16 md:pb-24">
          <div className="max-w-4xl">
            <span className="case-study-reveal font-mono text-caption uppercase tracking-widest text-accent-gold block mb-4">
              Project {openProject.number}
            </span>
            <h1 id="case-study-title" className="case-study-reveal font-display text-display-xl break-words font-medium tracking-tight text-foreground mb-6">
              {openProject.title}
            </h1>
            <p className="case-study-reveal font-body text-body-lg text-muted leading-relaxed max-w-2xl">
              {openProject.tagline}
            </p>

            <div className="case-study-reveal mt-8 flex flex-wrap gap-3">
              {openProject.focus.map(topic => <span key={topic} className="skill-tag">{topic}</span>)}
            </div>

            <div className="case-study-reveal mt-6 flex items-center gap-4">
              {openProject.github && (
                <a
                  href={openProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GitFork className="w-4 h-4 mr-2" />
                  {openProject.github === personalInfo.github ? 'GitHub Profile' : 'View Code'}
                </a>
              )}
              {openProject.live && (
                <a
                  href={openProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 lg:col-start-1 space-y-20">
            <motion.div
              className="case-study-reveal"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="font-display text-display-md font-medium tracking-tight mb-6 text-foreground">
                Overview
              </h3>
              <p className="font-body text-body-lg text-muted leading-relaxed">
                {openProject.description}
              </p>
            </motion.div>

          </div>

          <div className="lg:col-span-5 lg:col-start-8 space-y-8">
            <motion.div
              className="case-study-reveal sticky top-24 space-y-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {(openProject.images.length > 0 || openProject.thumbnail) && <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface relative group">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: `url(${openProject.images[1] || openProject.images[0] || openProject.thumbnail})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>}

              {openProject.images[2] && (
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface relative group">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `url(${openProject.images[2]})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              )}

              <div className="bg-surface/50 border border-border/30 rounded-xl p-6 backdrop-blur-sm">
                <h4 className="font-display text-display-sm font-medium tracking-tight mb-4 text-foreground">
                  Links
                </h4>
                <div className="space-y-3">
                  {openProject.github && (
                    <a
                      href={openProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-body text-muted hover:text-accent-gold transition-colors duration-300"
                    >
                      <GitFork className="w-5 h-5" />
                      <span>{openProject.github === personalInfo.github ? 'GitHub Profile' : 'View on GitHub'}</span>
                    </a>
                  )}
                  {openProject.live && (
                    <a
                      href={openProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-body text-muted hover:text-accent-gold transition-colors duration-300"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
