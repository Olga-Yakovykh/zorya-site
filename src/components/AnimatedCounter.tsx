import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  sublabel?: string;
}

const AnimatedCounter = ({ 
  end, 
  suffix = '', 
  prefix = '', 
  duration = 2, 
  label,
  sublabel
}: AnimatedCounterProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    
    // Easing function — slow start, fast middle, slow end
    const startTime = performance.now();
    const totalDuration = duration * 1000;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / totalDuration, 1);
      const easedProgress = easeOutCubic(progress);
      const current = Math.floor(easedProgress * end);
      
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
        setDone(true);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  // Format number without jumping widths
  // Use fixed-width display during animation
  const displayValue = done 
    ? `${prefix}${end.toLocaleString('uk-UA')}${suffix}`
    : `${prefix}${count}${suffix}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center"
    >
      {/* Number — fixed min-width prevents layout shift */}
      <div className="relative">
        <span 
          className="font-bebas text-[clamp(36px,5vw,56px)] text-primary leading-none block tabular-nums"
          style={{ minWidth: `${String(end).length + suffix.length + prefix.length}ch` }}
        >
          {displayValue}
        </span>
        
        {/* Subtle underline accent */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </div>

      {/* Label */}
      <span className="font-mono-tactical text-[10px] text-muted-foreground block mt-2 text-center">
        {label}
      </span>
      
      {/* Optional sublabel */}
      {sublabel && (
        <span className="font-mono-tactical text-[9px] text-muted-foreground block mt-1 text-center">
          {sublabel}
        </span>
      )}
    </motion.div>
  );
};

export default AnimatedCounter;