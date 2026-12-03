'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, GitFork, Link, Download, Send, Check, AlertCircle, Loader2, Copy } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { contact, personalInfo } from '../data/portfolio';
import { copyToClipboard, validateForm, submitContactForm, mailtoLink, contactEndpoint } from '../utils/email';
import { useMagnetic } from '../hooks/useCustomCursor';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Contact = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const magneticRef = useMagnetic<HTMLAnchorElement>(0.3);
  const buttonMagneticRef = useMagnetic<HTMLButtonElement>(0.3);

  useEffect(() => {
    if (!isVisible || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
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
    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible, reducedMotion]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!contactEndpoint) {
      window.location.href = mailtoLink(contact.email, formData.subject, `${formData.message}

${formData.name}
${formData.email}`);
      return;
    }

    setSubmitStatus('loading');
    setSubmitMessage('');

    try {
      const result = await submitContactForm(formData);
      if (result.success) {
        setSubmitStatus('success');
        setSubmitMessage(result.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
        if (formRef.current) formRef.current.reset();
      } else {
        setSubmitStatus('error');
        setSubmitMessage(result.message);
      }
    } catch {
      setSubmitStatus('error');
      setSubmitMessage('An unexpected error occurred. Please try again.');
    }
  };

  const handleEmailCopy = async () => {
    const success = await copyToClipboard(contact.email);
    if (success) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="section relative noise-overlay"
      aria-labelledby="contact-title"
    >
      <div className="container-custom">
        <div ref={sectionRef} className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 lg:col-start-1 contact-reveal">
            <span className="section-number">07</span>
            <h2 id="contact-title" className="font-display text-hero-sm md:text-hero font-medium tracking-tight text-foreground mb-6 leading-[0.95]">
              {contact.headline.split('\n').map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </h2>
            <p className="font-body text-body-lg text-muted leading-relaxed mb-10">
              {contact.subHeadline}
            </p>

            <div className="space-y-6">
              <a
                ref={magneticRef}
                href={mailtoLink(contact.email, 'Project Inquiry', `Hi ${personalInfo.name.first},\n\nI'd like to discuss...`)}
                className="contact-reveal flex items-center gap-4 p-4 bg-surface border border-border rounded-xl hover:border-accent-gold/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-accent-gold" />
                </div>
                <div>
                  <p className="font-body text-caption uppercase tracking-wider text-muted">Email</p>
                  <p className="font-body text-body text-foreground">{contact.email}</p>
                </div>
              </a>

              <a
                ref={magneticRef}
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-reveal flex items-center gap-4 p-4 bg-surface border border-border rounded-xl hover:border-accent-gold/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center flex-shrink-0">
                  <GitFork className="w-6 h-6 text-accent-gold" />
                </div>
                <div>
                  <p className="font-body text-caption uppercase tracking-wider text-muted">GitHub</p>
                  <p className="font-body text-body text-foreground">github.com/shivampatil6393</p>
                </div>
              </a>

              <a
                ref={magneticRef}
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-reveal flex items-center gap-4 p-4 bg-surface border border-border rounded-xl hover:border-accent-gold/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center flex-shrink-0">
                  <Link className="w-6 h-6 text-accent-gold" />
                </div>
                <div>
                  <p className="font-body text-caption uppercase tracking-wider text-muted">LinkedIn</p>
                  <p className="font-body text-body text-foreground">linkedin.com/in/shivam-patil-575023311</p>
                </div>
              </a>

              <a
                ref={magneticRef}
                href={contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-reveal magnetic-btn btn-primary w-fit mt-4"
              >
                <Download className="w-4 h-4 mr-2" />
                {contact.hasResume ? 'Download Resume' : 'Request Resume'}
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-border contact-reveal">
              <p className="font-body text-caption uppercase tracking-widest text-muted mb-3">
                Quick Actions
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  ref={buttonMagneticRef}
                  onClick={handleEmailCopy}
                  className="magnetic-btn px-4 py-2 bg-surface border border-border text-body-sm text-muted hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300 rounded-lg"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Email
                    </>
                  )}
                </button>
                <a
                  ref={magneticRef}
                  href={mailtoLink(contact.email, 'Project Inquiry', `Hi ${personalInfo.name.first},\n\nI'd like to discuss...`)}
                  className="magnetic-btn px-4 py-2 bg-surface border border-border text-body-sm text-muted hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300 rounded-lg flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  New Message
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 contact-reveal">
            <div className="bg-surface border border-border rounded-2xl p-6 md:p-8">
              <h3 className="font-display text-display-md font-medium tracking-tight mb-8">
                Send a Message
              </h3>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder=" "
                      className="form-input"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      disabled={submitStatus === 'loading'}
                    />
                    <label htmlFor="name" className="form-label">
                      Your Name
                    </label>
                    {errors.name && (
                      <p id="name-error" className="text-sm text-red-400 mt-1" role="alert">{errors.name}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=" "
                      className="form-input"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      disabled={submitStatus === 'loading'}
                    />
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    {errors.email && (
                      <p id="email-error" className="text-sm text-red-400 mt-1" role="alert">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder=" "
                    className="form-input"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    disabled={submitStatus === 'loading'}
                  />
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  {errors.subject && (
                    <p id="subject-error" className="text-sm text-red-400 mt-1" role="alert">{errors.subject}</p>
                  )}
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=" "
                    rows={5}
                    className="form-input resize-none"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    disabled={submitStatus === 'loading'}
                  />
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  {errors.message && (
                    <p id="message-error" className="text-sm text-red-400 mt-1" role="alert">{errors.message}</p>
                  )}
                </div>

                <button
                  ref={buttonMagneticRef}
                  type="submit"
                  className="magnetic-btn btn-primary w-full md:w-auto"
                  disabled={submitStatus === 'loading'}
                >
                  {submitStatus === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Sent Successfully
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      {contactEndpoint ? 'Send Message' : 'Open Email Draft'}
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <motion.p
                    className="text-green-400 font-body text-body-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {submitMessage}
                  </motion.p>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    className="flex items-center gap-2 text-red-400 font-body text-body-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{submitMessage}</span>
                  </motion.div>
                )}

                <p className="font-body text-caption text-muted text-center md:text-left">
                  By submitting this form, you agree to share your name and email for the purpose of responding to your inquiry.
                  {contactEndpoint ? ' This form uses Formspree for processing.' : ' This opens your email app. The message is not sent until you send it there.'}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};