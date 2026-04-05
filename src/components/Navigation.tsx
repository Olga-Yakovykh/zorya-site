import { useLang } from '@/contexts/LanguageContext';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = () => {
  const { lang, setLang, t } = useLang();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const links = [
    { path: '/', ua: 'ГОЛОВНА', en: 'HOME' },
    { path: '/vehicles', ua: 'ПЕРЕДАНІ АВТО', en: 'VEHICLES' },
    { path: '/about', ua: 'ПРО ФОНД', en: 'ABOUT' },
    { path: '/how-it-works', ua: 'ЯК ЦЕ ПРАЦЮЄ', en: 'HOW IT WORKS' },
    { path: '/contacts', ua: 'КОНТАКТИ', en: 'CONTACTS' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/98 backdrop-blur-md' : 'bg-background/95 backdrop-blur-sm'
      }`}>
        <div className="container mx-auto flex items-center justify-between h-14 px-4">
          <Link to="/" className="flex items-center gap-2 font-mono-tactical text-xs">
            <span className="w-2 h-2 bg-primary pulse-dot inline-block" />
            <span className="text-muted-foreground">ZORYA.SYSTEM // <span className="text-primary">ONLINE</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`font-mono-tactical text-[10px] px-3 py-4 transition-colors ${
                  location.pathname === l.path
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t(l.ua, l.en)}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <div className="flex font-mono-tactical text-[10px]">
              <button
                onClick={() => setLang('ua')}
                className={`px-3 py-1.5 transition-colors ${
                  lang === 'ua' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                UA
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 transition-colors ${
                  lang === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
            </div>

            {/* Burger button — mobile only */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 text-foreground"
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-14 z-40 bg-background/70 backdrop-blur-2xl md:hidden flex flex-col"
          >
            <div className="flex flex-col py-6 px-6 gap-1">
              {links.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  onClick={() => setMenuOpen(false)}
                  className={`font-mono-tactical text-[13px] tracking-[0.1em] py-3 border-b border-border transition-colors ${
                    location.pathname === l.path
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }`}
                >
                  {t(l.ua, l.en)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
