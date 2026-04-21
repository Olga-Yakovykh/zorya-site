import { useLang } from '@/contexts/LanguageContext';
import { useDonateModal } from '@/contexts/DonateModalContext';
import { Link } from 'react-router-dom';
import CopyIBAN, { bankData } from '@/components/CopyIBAN';

const Footer = () => {
  const { t } = useLang();
  const { openDonate } = useDonateModal();

  const navLinks = [
    { to: '/', label: t('Головна', 'Home') },
    { to: '/vehicles', label: t('Передані авто', 'Vehicles') },
    { to: '/about', label: t('Про фонд', 'About') },
    { to: '/how-it-works', label: t('Як це працює', 'How It Works') },
    { to: '/contacts', label: t('Контакти', 'Contacts') },
    { to: '/privacy', label: t('Політика конфіденційності', 'Privacy Policy') },
    { to: '/refund', label: t('Умови повернення', 'Refund Policy') },
  ];

  const newLocal = <div className="flex items-center gap-2 mb-3">
    <span className="w-1.5 h-1.5 bg-primary pulse-dot inline-block" />
    <span className="font-mono-tactical text-[11px] text-foreground tracking-widest">ZORYA.SYSTEM // ONLINE</span>
  </div>;
  return (
    <footer>
      <div className="border-t border-border bg-background py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1 — Brand + Registration */}
          <div>
            {newLocal}
            <div className="border-t border-border pt-4">
              <div className="font-mono-tactical text-[10px] text-muted-foreground space-y-1">
                <p className="text-foreground text-[11px]">БЛАГОДІЙНИЙ ФОНД ЗОРЯ ПЕРЕМОГИ</p>
                <p>ЄДРПОУ: <span className="text-foreground">45193047</span></p>
                <p className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-primary pulse-dot inline-block" />
                  ✓ {t('Зареєстровано з 16.10.2023', 'Registered since 16.10.2023')}
                </p>
                <p>{t('65044, Україна, Одеська обл.,', '65044, Ukraine, Odesa region,')}</p>
                <p>{t('м. Одеса, вул. Пироговська, буд. 3', 'Odesa, Pyrohovska str., 3')}</p>
                <p><a href="tel:+380662873843" className="hover:text-primary transition-colors">+380662873843</a></p>
              </div>
            </div>
          </div>

          {/* Column 2 — Navigation */}
          <div>
            <h3 className="font-mono-tactical text-[11px] text-foreground tracking-widest mb-4">
              {t('НАВІГАЦІЯ', 'NAVIGATION')}
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="font-mono-tactical text-[10px] text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Donate */}
          <div>
            <h3 className="font-mono-tactical text-[11px] text-foreground tracking-widest mb-4">
              {t('ЗАДОНАТИТИ', 'DONATE')}
            </h3>
            <p className="font-mono-tactical text-[10px] text-muted-foreground mb-3">
              {t('РЕКВІЗИТИ ПРИВАТБАНК', 'PRIVATBANK DETAILS')}
            </p>
            <div className="space-y-2 mb-4">
              {bankData.map(b => (
                <CopyIBAN key={b.currency} currency={b.currency} iban={b.iban} />
              ))}
            </div>
            <button onClick={openDonate} className="btn-unified text-center block w-full">
              {t('ЗАДОНАТИТИ →', 'DONATE →')}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[hsl(90_20%_3%)] border-t border-border py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 font-mono-tactical text-[9px]">
          <span className="text-dim" aria-hidden="true">LAT 46.4825° N · E 30.7233°</span>
          <span className="flex items-center gap-2 text-foreground/60">
            <span className="w-1.5 h-1.5 bg-primary pulse-dot inline-block" />
            STATUS: OPERATIONAL // 35 UNITS DEPLOYED
          </span>
          <span className="text-foreground/60">© 2026 БФ «ЗОРЯ ПЕРЕМОГИ»</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
