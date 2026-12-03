'use client';

import { useEffect } from 'react';
import { useCustomCursor } from '../hooks/useCustomCursor';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const CustomCursor = () => {
  const { position, followerPosition, visible, active } = useCustomCursor();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .animate-spin {
        animation: spin 2s linear infinite;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, [reducedMotion]);

  if (reducedMotion || !visible) return null;

  return (
    <>
      <div
        className={`custom-cursor-follower ${!visible ? 'hidden' : ''} ${active ? 'active' : ''}`}
        style={{
          transform: `translate(${followerPosition.x}px, ${followerPosition.y}px) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      />
      <div
        className={`custom-cursor ${!visible ? 'hidden' : ''} ${active ? 'active' : ''}`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      />
    </>
  );
};