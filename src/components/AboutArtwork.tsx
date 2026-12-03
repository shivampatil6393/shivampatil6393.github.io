import { useEffect, useRef, useState } from 'react';
import './AboutArtwork.css';

export function AboutArtwork() {
  const frameRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const host = sceneRef.current;
    if (!frame || !host) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let generation = 0;
    let dispose: (() => void) | undefined;
    const reset = () => {
      generation++;
      dispose?.();
      dispose = undefined;
      setLive(false);
    };
    const load = async () => {
      if (motion.matches || !visible) return;
      const attempt = ++generation;
      try {
        const { mountAboutScene } = await import('./aboutScene');
        if (attempt !== generation) return;
        dispose = mountAboutScene(host, frame, () => setLive(false));
        setLive(Boolean(dispose));
      } catch {
        // The SVG remains the finished artwork if the 3D layer cannot start.
      }
    };
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      visible = true;
      observer.disconnect();
      void load();
    }, { rootMargin: '160px 0px' });
    const preference = () => { reset(); void load(); };
    observer.observe(frame);
    motion.addEventListener('change', preference);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', preference);
      reset();
    };
  }, []);

  return (
    <figure ref={frameRef} className="about-art" data-live={live}>
      <div className="about-art__label" aria-hidden="true"><span>01 / Inference</span><span>Systems study</span></div>
      <div className="about-art__stage" aria-hidden="true">
        <svg className="about-art__network" viewBox="0 0 480 420" fill="none">
          <g stroke="currentColor" strokeWidth=".8">
            <path d="M13 289h68l43-43M32 336h84l72-72M352 163l53-53h62M314 272l73 72h72M359 225h70l37-37M60 88h47l56 56M82 110l57 57M393 296h57" />
            <path d="M88 370h304M111 386h258M240 26v368" opacity=".22" />
          </g>
          <g fill="currentColor"><circle cx="81" cy="289" r="2.5"/><circle cx="116" cy="336" r="2"/><circle cx="405" cy="110" r="2.5"/><circle cx="387" cy="344" r="2"/><circle cx="429" cy="225" r="2"/><circle cx="107" cy="88" r="2.5"/><circle cx="450" cy="296" r="2"/></g>
        </svg>
        <svg className="about-art__fallback" viewBox="0 0 480 420" fill="none">
          <defs>
            <linearGradient id="about-chip-face" x1="120" y1="90" x2="353" y2="290" gradientUnits="userSpaceOnUse"><stop stopColor="#655443"/><stop offset=".48" stopColor="#1c1b1e"/><stop offset="1" stopColor="#30281f"/></linearGradient>
          </defs>
          {[68, 34, 0].map((offset, index) => (
            <g key={offset} transform={`translate(0 ${offset})`}>
              <path d="m105 189 135-77 135 77v17l-135 78-135-78z" fill="#171410" stroke="#8f7250" />
              <path d="m105 189 135-77 135 77-135 78z" fill="url(#about-chip-face)" stroke="#d7b580" strokeOpacity={index === 2 ? '.85' : '.45'} />
              <path d="m140 189 100-57 100 57-100 57z" stroke="#d7b580" strokeOpacity=".36" />
            </g>
          ))}
          <path d="m195 189 45-26 45 26-45 26z" fill="#cbb18b" stroke="#f3ddbb" />
          <path d="m174 189 16-9m61-36 16 9m24 45 16-9m-106 34 16 9" stroke="#f3ddbb" />
        </svg>
        <div ref={sceneRef} className="about-art__scene" />
        <div className="about-art__code about-art__code--top">import model</div>
        <div className="about-art__code about-art__code--bottom">{'return model(input)'}</div>
      </div>
      <figcaption className="about-art__caption"><span>From code to inference</span><span aria-hidden="true">AI / SE</span></figcaption>
    </figure>
  );
}
