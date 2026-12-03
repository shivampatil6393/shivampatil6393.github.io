'use client';

import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitFork, ExternalLink, ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { projects, personalInfo } from '../data/portfolio';
import { useMagnetic } from '../hooks/useCustomCursor';

const ProjectCaseStudy = lazy(() => import('./ProjectCaseStudy'));

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const imageMagneticRef = useMagnetic<HTMLDivElement>(0.15);

  return (
    <motion.div
      className="project-card group relative overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, boxShadow: '0 30px 60px -15px rgba(201,169,98,0.15)' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <div
          ref={imageMagneticRef}
          className="project-card-image absolute inset-0"
          style={{
            backgroundImage: project.thumbnail ? `url(${project.thumbnail})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute inset-0 flex items-end p-6 md:p-8 project-card-content">
          <div className="w-full z-10">
            <span className="project-number">{project.number}</span>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description line-clamp-2">{project.tagline}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.focus.map(topic => <span key={topic} className="skill-tag">{topic}</span>)}
            </div>

            <div className="mt-6 flex items-center gap-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-body-sm text-muted hover:text-accent-gold transition-colors duration-300"
                  onClick={(e) => e.stopPropagation()}
                >
                  <GitFork className="w-4 h-4" />
                  {project.github === personalInfo.github ? 'GitHub' : 'Code'}
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-body-sm text-muted hover:text-accent-gold transition-colors duration-300"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </a>
              )}
              <span className="flex items-center gap-2 text-caption uppercase tracking-wider text-accent-gold">
                View Case Study
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export const Projects = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [ref] = useIntersectionObserver({ triggerOnce: true, threshold: 0.1 });
  const [openProject, setOpenProject] = useState<typeof projects[0] | null>(null);
  const [isHorizontal, setIsHorizontal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setIsHorizontal(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!openProject) return;
    if (e.key === 'Escape') {
      setOpenProject(null);
      setCurrentIndex(projects.findIndex(p => p.id === openProject?.id));
    } else if (e.key === 'ArrowLeft') {
      const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
      setOpenProject(projects[prevIndex]);
      setCurrentIndex(prevIndex);
    } else if (e.key === 'ArrowRight') {
      const nextIndex = (currentIndex + 1) % projects.length;
      setOpenProject(projects[nextIndex]);
      setCurrentIndex(nextIndex);
    }
  };

  useEffect(() => {
    if (openProject) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [openProject]);

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <>
      <section
        ref={ref}
        id="projects"
        className="section relative noise-overlay film-grain"
        aria-labelledby="projects-title"
      >
        <div className="container-custom">
          <div className="section-header">
            <span className="section-number">02</span>
            <h2 id="projects-title" className="section-title">
              Selected Projects
            </h2>
          </div>

          <div ref={sectionRef} className="space-y-24">
            {featuredProjects.length > 0 && (
              <div>
                <h3 className="font-display text-display-sm font-medium tracking-tight mb-10 text-foreground">
                  Featured Work
                </h3>
                <div
                  ref={galleryRef}
                  className={`grid gap-6 ${isHorizontal ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}
                  role="list"
                  aria-label="Featured projects"
                >
                  {featuredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      role="listitem"
                      onClick={() => {
                        setOpenProject(project);
                        setCurrentIndex(projects.findIndex(p => p.id === project.id));
                      }}
                    >
                      <ProjectCard project={project} index={index} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {otherProjects.length > 0 && (
              <div>
                <h3 className="font-display text-display-sm font-medium tracking-tight mb-10 text-foreground">
                  Other Projects
                </h3>
                <div
                  className={`grid gap-6 ${isHorizontal ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}
                  role="list"
                  aria-label="Other projects"
                >
                  {otherProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      role="listitem"
                      onClick={() => {
                        setOpenProject(project);
                        setCurrentIndex(projects.findIndex(p => p.id === project.id));
                      }}
                    >
                      <ProjectCard project={project} index={index + featuredProjects.length} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {openProject && (
          <motion.div
            className="fixed inset-0 z-[100] bg-background overflow-y-auto"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={`${openProject.title} case study`}
          >
            <button
              className="fixed top-6 right-6 z-20 p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground hover:border-accent-gold/50 transition-all duration-300"
              onClick={() => setOpenProject(null)}
              aria-label="Close case study"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              className="fixed left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground hover:border-accent-gold/50 transition-all duration-300 hidden md:block"
              onClick={() => {
                const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
                setOpenProject(projects[prevIndex]);
                setCurrentIndex(prevIndex);
              }}
              aria-label="Previous project"
              disabled={projects.length === 1}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              className="fixed right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-surface/50 border border-border/30 text-muted hover:text-foreground hover:border-accent-gold/50 transition-all duration-300 hidden md:block"
              onClick={() => {
                const nextIndex = (currentIndex + 1) % projects.length;
                setOpenProject(projects[nextIndex]);
                setCurrentIndex(nextIndex);
              }}
              aria-label="Next project"
              disabled={projects.length === 1}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <Suspense fallback={<p role="status" className="container-custom py-24 text-muted">Loading case study…</p>}>
              <ProjectCaseStudy openProject={openProject} reducedMotion={reducedMotion} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};