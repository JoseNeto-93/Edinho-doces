import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { STATS } from '../data';
import { CounterStat } from '../types';

export default function AnimatedCounters() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <section 
      ref={containerRef}
      className="relative py-20 bg-linear-to-b from-[#0D0C0C] to-[#121111] overflow-hidden border-y border-white/5"
    >
      <div className="absolute inset-0 bg-radial from-brand-yellow/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat) => (
            <CounterTile key={stat.id} stat={stat} trigger={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Single Counter Tile Component with native step animation logic
function CounterTile({ stat, trigger }: { stat: CounterStat; trigger: boolean; key?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let start = 0;
    const end = stat.value;
    const duration = 2000; // 2 seconds animation duration
    const stepTime = Math.max(Math.floor(duration / end), 12);
    
    // Quick increment helper that scales based on target size
    const timer = setInterval(() => {
      start += Math.ceil(end / 120); // increment chunk
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [trigger, stat.value]);

  return (
    <div className="flex flex-col items-center text-center p-4">
      {/* Visual background ripple backing */}
      <div className="relative flex items-center justify-center mb-4">
        <div className="absolute w-12 h-12 rounded-full bg-brand-red/10 blur-md"></div>
        <span className="relative font-display font-black text-4xl sm:text-5xl text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          {stat.suffix === '+' && '+'}
          {count.toLocaleString()}
          {stat.suffix === '%' && '%'}
        </span>
      </div>
      
      <div className="w-12 h-[3px] bg-brand-yellow rounded-full mb-3 shadow-[0_2px_8px_rgba(255,193,7,0.3)]"></div>
      
      <p className="text-stone-300 font-sans font-semibold text-xs sm:text-sm uppercase tracking-wider">
        {stat.label}
      </p>
    </div>
  );
}
