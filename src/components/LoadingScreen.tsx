'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPMonogramLoading } from './SPMonogram';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface LoadingScreenProps {
  isLoading: boolean;
  onComplete: () => void;
}

export const LoadingScreen = ({ isLoading, onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [showCurtain, setShowCurtain] = useState(false);
  const reducedMotion = useReducedMotion();
  const progressRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isLoading) return;

    const duration = reducedMotion ? 300 : 2500;
    const startTime = performance.now();

    const animateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progressValue = Math.min(elapsed / duration, 1);

      progressRef.current = progressValue;
      setProgress(Math.round(progressValue * 100));

      if (progressValue < 1) {
        animationFrameRef.current = requestAnimationFrame(animateProgress);
      } else {
        setTimeout(() => {
          setShowCurtain(true);
          setTimeout(() => {
            onComplete();
          }, reducedMotion ? 200 : 800);
        }, reducedMotion ? 100 : 400);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animateProgress);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isLoading, reducedMotion, onComplete]);

  if (!isLoading && !showCurtain) {
    return null;
  }

  const curtainVariants = {
    hidden: { scaleY: 0, originY: 0 },
    visible: { scaleY: 1, originY: 0 },
    exit: { scaleY: 0, originY: 1 },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="loading-screen fixed inset-0 bg-background z-[10000] flex flex-col items-center justify-center"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={curtainVariants}
        transition={{ duration: reducedMotion ? 0.3 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-col items-center justify-center h-full w-full">
          <SPMonogramLoading size={120} />

          <motion.div
            className="font-mono text-caption tracking-widest text-muted uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            INITIALIZING
          </motion.div>

          <motion.div
            className="font-display text-hero-sm font-medium tracking-tight mt-8 text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="clip-text">
              <span>SHIVAM</span>
            </span>
            <span className="clip-text">
              <span>RAGHUNATH</span>
            </span>
            <span className="clip-text">
              <span>PATIL</span>
            </span>
          </motion.div>

          <motion.div
            className="font-body text-body text-muted mt-4 max-w-md text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            I build intelligent systems for a world that never stops evolving.
          </motion.div>

          <motion.div
            className="mt-12 flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="font-mono text-display-md tabular-nums text-accent-gold"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {progress.toString().padStart(3, '0')}%
            </motion.div>
            <motion.div
              className="h-[2px] w-48 bg-border relative overflow-hidden"
              style={{ transformOrigin: 'left center' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.3, ease: 'linear' }}
            >
              <div className="absolute top-0 left-0 h-full w-full bg-accent-gold origin-left" style={{ transform: `scaleX(${progress / 100})` }} />
            </motion.div>
          </motion.div>
        </div>

        <AnimatePresence>
          {showCurtain && (
            <motion.div
              className="absolute inset-0 bg-background"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={curtainVariants}
              transition={{ duration: reducedMotion ? 0.3 : 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};