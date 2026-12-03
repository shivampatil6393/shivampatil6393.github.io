import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type DOMTarget = Element | string | Element[] | NodeListOf<Element>;

export const initGSAP = () => {
  if (typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
};

export const createRevealAnimation = (
  elements: DOMTarget,
  options: {
    y?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    delay?: number;
  } = {}
) => {
  const { y = 40, duration = 0.8, stagger = 0.1, ease = 'expo.out', delay = 0 } = options;

  return gsap.fromTo(
    elements,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease,
      delay,
    }
  );
};

export const createScrollReveal = (
  elements: DOMTarget,
  options: {
    trigger?: DOMTarget;
    start?: string;
    end?: string;
    y?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    scrub?: boolean | number;
    once?: boolean;
  } = {}
) => {
  const {
    trigger,
    start = 'top 80%',
    end = 'bottom 20%',
    y = 40,
    duration = 0.8,
    stagger = 0.1,
    ease = 'expo.out',
    scrub = false,
    once = true,
  } = options;

  return gsap.fromTo(
    elements,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease,
      scrollTrigger: {
        trigger: trigger || elements,
        start,
        end,
        scrub,
        once,
        toggleActions: once ? 'play none none reverse' : 'play none none reverse',
      },
    }
  );
};

export const createTextReveal = (
  elements: DOMTarget,
  options: {
    trigger?: DOMTarget;
    start?: string;
    stagger?: number;
    delay?: number;
  } = {}
) => {
  const { trigger, start = 'top 85%', stagger = 0.05, delay = 0 } = options;

  return gsap.fromTo(
    elements,
    { opacity: 0, y: '100%' },
    {
      opacity: 1,
      y: '0%',
      duration: 0.8,
      stagger,
      delay,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: trigger || elements,
        start,
        once: true,
        toggleActions: 'play none none reverse',
      },
    }
  );
};

export const createCounterAnimation = (
  element: DOMTarget,
  endValue: number,
  options: {
    duration?: number;
    ease?: string;
    decimals?: number;
    prefix?: string;
    suffix?: string;
  } = {}
) => {
  const { duration = 2, ease = 'expo.out', decimals = 0, prefix = '', suffix = '' } = options;

  const obj = { value: 0 };

  return gsap.to(obj, {
    value: endValue,
    duration,
    ease,
    onUpdate: () => {
      const el = gsap.utils.toArray(element)[0] as HTMLElement;
      if (el) {
        el.textContent = `${prefix}${obj.value.toFixed(decimals)}${suffix}`;
      }
    },
  });
};

export const createParallax = (
  element: DOMTarget,
  options: {
    speed?: number;
    trigger?: DOMTarget;
    start?: string;
    end?: string;
  } = {}
) => {
  const { speed = 0.5, trigger, start = 'top bottom', end = 'bottom top' } = options;

  return gsap.to(element, {
    yPercent: -100 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: trigger || element,
      start,
      end,
      scrub: true,
    },
  });
};

export const createHorizontalScroll = (
  container: DOMTarget,
  options: {
    items?: DOMTarget;
    speed?: number;
    ease?: string;
  } = {}
) => {
  const { items, speed = 1, ease = 'none' } = options;

  const containerEl = gsap.utils.toArray(container)[0] as HTMLElement;
  const itemsEl = gsap.utils.toArray(items || containerEl?.children);

  if (!containerEl || !itemsEl.length) return;

  const totalWidth = itemsEl.reduce((acc: number, item) => acc + (item as HTMLElement).offsetWidth, 0);
  const containerWidth = containerEl.offsetWidth;

  return gsap.to(itemsEl, {
    x: () => -(totalWidth - containerWidth),
    ease,
    scrollTrigger: {
      trigger: containerEl,
      start: 'top top',
      end: () => `+=${totalWidth - containerWidth}`,
      pin: true,
      scrub: speed,
      invalidateOnRefresh: true,
    },
  });
};

export const createMarquee = (
  elements: DOMTarget,
  options: {
    speed?: number;
    direction?: 'left' | 'right';
    paused?: boolean;
  } = {}
) => {
  const { speed = 50, direction = 'left', paused = false } = options;
  const els = gsap.utils.toArray(elements);

  const timeline = gsap.timeline({ repeat: -1, paused });

  els.forEach((el) => {
    const element = el as HTMLElement;
    const width = element.offsetWidth;
    const distance = direction === 'left' ? -width : width;

    timeline.to(element, {
      x: distance,
      duration: speed,
      ease: 'none',
    }, 0);
  });

  return timeline;
};

export const splitText = (element: HTMLElement, options: { type?: 'lines' | 'words' | 'chars' } = {}) => {
  const { type = 'lines' } = options;
  const text = element.textContent || '';
  element.textContent = '';

  const wrapper = document.createElement('div');
  wrapper.style.display = 'inline-block';
  wrapper.style.position = 'relative';

  if (type === 'lines') {
    const lines = text.split('\n').filter(line => line.trim());
    lines.forEach((line) => {
      const lineEl = document.createElement('div');
      lineEl.style.overflow = 'hidden';
      lineEl.innerHTML = `<span style="display: inline-block; transform: translateY(100%);">${line}</span>`;
      wrapper.appendChild(lineEl);
    });
  } else if (type === 'words') {
    const words = text.split(' ');
    words.forEach((word, i) => {
      const wordEl = document.createElement('span');
      wordEl.style.display = 'inline-block';
      wordEl.style.overflow = 'hidden';
      wordEl.innerHTML = `<span style="display: inline-block; transform: translateY(100%);">${word}</span>`;
      wrapper.appendChild(wordEl);
      if (i < words.length - 1) wrapper.appendChild(document.createTextNode(' '));
    });
  } else if (type === 'chars') {
    const chars = text.split('');
    chars.forEach((char) => {
      const charEl = document.createElement('span');
      charEl.style.display = 'inline-block';
      charEl.style.overflow = 'hidden';
      charEl.innerHTML = `<span style="display: inline-block; transform: translateY(100%);">${char}</span>`;
      wrapper.appendChild(charEl);
    });
  }

  element.appendChild(wrapper);
  return wrapper.querySelectorAll('span > span');
};

export const animateSplitText = (
  element: HTMLElement,
  options: {
    type?: 'lines' | 'words' | 'chars';
    stagger?: number;
    duration?: number;
    ease?: string;
    delay?: number;
  } = {}
) => {
  const { type = 'lines', stagger = 0.05, duration = 0.8, ease = 'expo.out', delay = 0 } = options;
  const chars = splitText(element, { type });

  return gsap.fromTo(
    chars,
    { y: '100%', opacity: 0 },
    { y: '0%', opacity: 1, duration, stagger, ease, delay }
  );
};

export const killAllScrollTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};

export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh();
};

export { gsap, ScrollTrigger };