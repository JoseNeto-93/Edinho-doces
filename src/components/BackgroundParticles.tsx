import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number; // percentage width
  size: number;
  delay: number;
  duration: number;
  shape: 'circle' | 'square' | 'triangle' | 'sparkle' | 'heart';
  color: string;
}

const SHAPES: ('circle' | 'square' | 'triangle' | 'sparkle' | 'heart')[] = [
  'circle', 'square', 'triangle', 'sparkle', 'heart'
];

const COLORS = [
  'rgba(198, 40, 40, 0.15)',   // Brand Red (transparent)
  'rgba(255, 193, 7, 0.15)',   // Brand Yellow (transparent)
  'rgba(244, 143, 177, 0.12)',  // Light candy pink
  'rgba(255, 255, 255, 0.08)', // Gentle white sparkle
  'rgba(224, 168, 0, 0.12)'    // Amber gold confections
];

export default function BackgroundParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles
    const list: Particle[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 95, // avoid sticking 100% to edge
      size: Math.random() * 16 + 8, // 8px to 24px
      delay: Math.random() * 8, // up to 8s start delay
      duration: Math.random() * 12 + 16, // slow drift: 16 to 28s
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    }));
    setParticles(list);
  }, []);

  return (
    <div className="absolute inset-x-0 top-0 bottom-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => {
        const style = {
          left: `${p.x}%`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.duration}s`,
        };

        return (
          <div
            key={p.id}
            className="candy-particle"
            style={style}
          >
            {p.shape === 'circle' && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)]">
                <circle cx="12" cy="12" r="10" />
              </svg>
            )}
            
            {p.shape === 'square' && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full rotate-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)]">
                <rect x="3" y="3" width="18" height="18" rx="4" />
              </svg>
            )}

            {p.shape === 'triangle' && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full -rotate-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)]">
                <path d="M12 2L2 22h20L12 2z" />
              </svg>
            )}

            {p.shape === 'sparkle' && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full animate-pulse drop-shadow-[0_0_8px_rgba(255,193,7,0.3)]">
                <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
              </svg>
            )}

            {p.shape === 'heart' && (
              <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)]">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
