import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Candy } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400); // Small pause for visual satisfaction
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#0D0C0C] z-50 flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 bg-radial from-brand-red/10 to-transparent pointer-events-none"></div>
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center relative"
      >
        {/* Animated outer ring */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center mb-6">
          <svg className="w-full h-full transform -rotate-90 absolute">
            <circle
              cx="56"
              cy="56"
              r="48"
              stroke="#2D1111"
              strokeWidth="6"
              fill="transparent"
            />
            <circle
              cx="56"
              cy="56"
              r="48"
              stroke="#C62828"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 48}
              strokeDashoffset={2 * Math.PI * 48 * (1 - progress / 100)}
              strokeLinecap="round"
              className="transition-all duration-75"
            />
          </svg>
          
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="text-brand-yellow drop-shadow-[0_0_15px_rgba(255,193,7,0.4)]"
          >
            <Candy size={42} strokeWidth={1.5} />
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display font-extrabold text-3xl tracking-tight text-white mb-2"
        >
          EDINHO <span className="text-brand-yellow">DOCES</span>
        </motion.h1>
        
        <p className="text-xs text-stone-400 uppercase tracking-[0.25em] font-mono">
          Itapetininga-SP • Desde 2021
        </p>
        
        {/* Progress bar and text */}
        <div className="w-48 h-1 bg-[#1A1818] rounded-full mx-auto mt-6 overflow-hidden">
          <div 
            className="h-full bg-linear-to-r from-brand-red to-brand-yellow transition-all duration-75"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-xs text-brand-red-light font-semibold font-mono mt-2">{progress}%</p>
      </motion.div>
    </div>
  );
}
