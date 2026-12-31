import { useRef } from 'react';

// Retain the ref API used by existing components without pointer tracking.
export const useMagnetic = <T extends HTMLElement = HTMLElement>(_strength = 0.3) => useRef<T | null>(null);
export const useCustomCursor = () => ({ position: { x: 0, y: 0 }, followerPosition: { x: 0, y: 0 }, visible: false, active: false });
