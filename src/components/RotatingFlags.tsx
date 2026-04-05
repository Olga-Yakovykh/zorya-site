import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const countries = [
  { flag: '🇩🇪', ua: 'Німеччина', en: 'Germany' },
  { flag: '🇬🇧', ua: 'Великобританія', en: 'Great Britain' },
  { flag: '🇵🇱', ua: 'Польща', en: 'Poland' },
  { flag: '🇨🇿', ua: 'Чехія', en: 'Czechia' },
  { flag: '🇷🇴', ua: 'Румунія', en: 'Romania' },
];

interface RotatingFlagsProps {
  lang: 'ua' | 'en';
}

const RotatingFlags = ({ lang }: RotatingFlagsProps) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % countries.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const c = countries[index];

  return (
    <div className="h-[48px] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2"
        >
          <span className="text-[28px]">{c.flag}</span>
          <span className="font-bebas text-[28px] text-primary leading-none">
            {lang === 'ua' ? c.ua : c.en}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RotatingFlags;
