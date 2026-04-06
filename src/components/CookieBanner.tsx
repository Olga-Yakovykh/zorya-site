import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/contexts/LanguageContext';

const STORAGE_KEY = 'zorya_cookie_consent';

const CookieBanner = () => {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[200] border-t border-border bg-background/95 backdrop-blur-xl"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
            <div className="flex-1 min-w-0">
              <p className="font-mono-tactical text-[9px] text-primary tracking-widest uppercase mb-1">
                // COOKIES
              </p>
              <p className="font-mono-tactical text-[10px] text-muted-foreground leading-relaxed">
                {t(
                  'Ми використовуємо cookies для аналітики (Google Analytics). Ви можете прийняти або відхилити їх.',
                  'We use cookies for analytics (Google Analytics). You may accept or decline them.'
                )}{' '}
                <Link to="/privacy" className="text-primary hover:underline">
                  {t('Детальніше', 'Learn more')}
                </Link>
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={decline}
                className="font-mono-tactical text-[10px] px-4 py-2 border border-border text-muted-foreground hover:border-white/30 hover:text-foreground transition-all uppercase"
              >
                {t('ВІДХИЛИТИ', 'DECLINE')}
              </button>
              <button
                onClick={accept}
                className="btn-unified"
              >
                {t('ПРИЙНЯТИ →', 'ACCEPT →')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
