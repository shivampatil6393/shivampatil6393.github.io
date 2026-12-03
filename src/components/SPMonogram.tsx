import { motion } from 'framer-motion';

interface SPMonogramProps {
  size?: number;
  className?: string;
  animated?: boolean;
  strokeWidth?: number;
}

export const SPMonogram = ({
  size = 120,
  className = '',
  animated = false,
  strokeWidth = 2,
}: SPMonogramProps) => {
  const pathLength = 400;

  return (
    <motion.svg
      className={`sp-monogram ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={animated ? { rotate: -90, scale: 0.5, opacity: 0 } : undefined}
      animate={animated ? { rotate: 0, scale: 1, opacity: 1 } : undefined}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      style={{ transformOrigin: 'center center' }}
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle
        cx="60"
        cy="60"
        r="56"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeDasharray={pathLength}
        strokeDashoffset={animated ? pathLength : 0}
        strokeLinecap="round"
        filter="url(#glow)"
        style={{
          transition: animated ? 'stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s' : 'none',
        }}
      />

      <g stroke="currentColor" strokeWidth={strokeWidth * 1.2} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M35 30 L35 90 M35 30 L70 30 M35 60 L70 60"
          strokeDasharray={300}
          strokeDashoffset={animated ? 300 : 0}
          opacity={animated ? 0 : 1}
          style={{
            transition: animated
              ? 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s, opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s'
              : 'none',
          }}
        />

        <path
          d="M85 30 C100 30 100 60 85 60 C70 60 70 90 85 90"
          strokeDasharray={200}
          strokeDashoffset={animated ? 200 : 0}
          opacity={animated ? 0 : 1}
          style={{
            transition: animated
              ? 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s, opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s'
              : 'none',
          }}
        />
      </g>

      <circle
        cx="60"
        cy="60"
        r="56"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.5}
        strokeDasharray="8 12"
        opacity={0.3}
        className="rotate-animation"
      />
    </motion.svg>
  );
};

export const SPMonogramLoading = ({ size = 120 }: { size?: number }) => {
  return (
    <svg className="sp-monogram" width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth={2} strokeLinecap="round" opacity={0.2} />
      <circle
        cx="60"
        cy="60"
        r="56"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={280}
        strokeDashoffset={0}
        className="animate-spin"
        style={{ animation: 'spin 2s linear infinite' }}
      />
      <g stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.6}>
        <path d="M35 30 L35 90 M35 30 L70 30 M35 60 L70 60" />
        <path d="M85 30 C100 30 100 60 85 60 C70 60 70 90 85 90" />
      </g>
    </svg>
  );
};