import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Download, GitFork, Link, Mail, MapPin, BookOpen, Layers } from 'lucide-react';
import { gsap } from 'gsap';
import { useLenis } from '../context/LenisContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { personalInfo, contact } from '../data/portfolio';
import { useMagnetic } from '../hooks/useCustomCursor';
import './GlassHome.css';

export const Hero = () => {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.28);
  const resumeRef = useMagnetic<HTMLAnchorElement>(0.28);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', { y: 22, opacity: 0, stagger: 0.09, duration: 0.95, ease: 'expo.out', clearProps: 'opacity,transform' });
      gsap.from('.glass-home-visual', { opacity: 0, duration: 1.05, clearProps: 'opacity' });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const explore = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!lenis || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lenis.scrollTo('#projects', { offset: -80, immediate: reducedMotion });
  };

  return (
    <section ref={heroRef} id="home" className="glass-home" aria-labelledby="hero-title">
      <div className="glass-home-visual">
        <iframe src="/portfolio-glass.html?v=4" title="Rotating 3D glass horse with Shivam Patil typography" loading="eager" />
      </div>
      <div className="glass-home-content">
      <div className="hero-copy">
        <div className="glass-home-intro">
        <p className="hero-kicker hero-reveal">{personalInfo.title}</p>
        <h1 id="hero-title" className="hero-reveal">
          <span>{personalInfo.name.first}</span>{' '}
          <span>{personalInfo.name.middle}</span>{' '}
          <span>{personalInfo.name.last}</span>
        </h1>
        </div>
        <div className="glass-home-details">
        <p className="hero-headline hero-reveal">{personalInfo.headline}</p>
        <p className="hero-roles hero-reveal">{personalInfo.subHeadline.replace(/\.$/, '').replaceAll('. ', ' / ')}</p>
        <div className="hero-actions hero-reveal">
          <a ref={ctaRef} className="hero-action hero-action-primary" href="#projects" onClick={explore}>Explore My Work <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a ref={resumeRef} className="hero-action" href={contact.resumeUrl}><Download size={18} aria-hidden="true" /> {contact.hasResume ? 'Download Resume' : 'Request Resume'}</a>
        </div>
        <div className="hero-socials hero-reveal">
          <a href={personalInfo.github} aria-label="GitHub"><GitFork size={22} /></a>
          <a href={personalInfo.linkedin} aria-label="LinkedIn"><Link size={22} /></a>
          <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={22} /></a>
        </div>
        </div>
      </div>
      <ul className="hero-facts" aria-label="Location and education">
        <li><MapPin size={17} /> Panvel, MH, India</li>
        <li><BookOpen size={17} /> MIT-WPU, Pune</li>
        <li><Layers size={17} /> Diploma · Second Year</li>
      </ul>
      <a href="#projects" onClick={explore} className="hero-explore" aria-label="Scroll to projects"><span><ArrowDown size={22} /></span>Scroll to explore</a>
      </div>
    </section>
  );
};
