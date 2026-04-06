import { useLang } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const Privacy = () => {
  const { t } = useLang();

  return (
    <div className="pt-14 bg-background min-h-screen">
      <section className="bg-card py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <p className="font-mono-tactical text-[10px] text-primary tracking-widest uppercase mb-2">
            // {t(`ЮРИДИЧНА ІНФОРМАЦІЯ`, 'LEGAL INFORMATION')}
          </p>
          <h1 className="font-bebas text-[clamp(40px,8vw,72px)] leading-[0.9]">
            <span className="text-foreground block">{t(`ПОЛІТИКА`, 'PRIVACY')}</span>
            <span className="text-primary block">{t(`КОНФІДЕНЦІЙНОСТІ`, 'POLICY')}</span>
          </h1>
          <p className="font-mono-tactical text-[10px] text-muted-foreground mt-4">
            {t(`Дата набрання чинності: квітень 2026`, 'Effective date: April 2026')}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl space-y-12">

          {/* 1 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">01 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t(`ЗАГАЛЬНІ ПОЛОЖЕННЯ`, 'GENERAL PROVISIONS')}</h2>
            <div className="text-muted-foreground text-sm font-light leading-relaxed space-y-3 border-l-2 border-border pl-4">
              <p>{t(
                `Благодійний фонд «Зоря Перемоги» (ЄДРПОУ 45193047, далі — «Фонд») поважає вашу приватність та зобов'язується захищати персональні дані, які ви нам надаєте.`,
                `The Charitable Foundation "Zorya Peremohy" (EDRPOU 45193047, hereinafter "Foundation") respects your privacy and is committed to protecting the personal data you provide to us.`
              )}</p>
              <p>{t(
                `Ця Політика конфіденційності описує, які дані ми збираємо, як їх використовуємо та захищаємо.`,
                `This Privacy Policy describes what data we collect, how we use it, and how we protect it.`
              )}</p>
            </div>
          </div>

          {/* 2 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">02 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t(`КОНТРОЛЕР ДАНИХ`, 'DATA CONTROLLER')}</h2>
            <div className="border border-border bg-card p-6 font-mono-tactical text-[10px] space-y-2">
              <p className="text-foreground">{t(`БЛАГОДІЙНИЙ ФОНД «ЗОРЯ ПЕРЕМОГИ»`, 'CHARITABLE FOUNDATION "ZORYA PEREMOHY"')}</p>
              <p className="text-muted-foreground">ЄДРПОУ / EDRPOU: <span className="text-foreground">45193047</span></p>
              <p className="text-muted-foreground">
                {t(`Адреса`, 'Address')}:{" "}
                <span className="text-foreground">
                  {t(`вул. Пироговська 6/3, Одеса, 65044, Україна`, '6/3 Pyrohovska Str., Odesa, 65044, Ukraine')}
                </span>
              </p>
              <p className="text-muted-foreground">
                {t(`Телефон`, 'Phone')}:{" "}
                <a href="tel:+380662873843" className="text-primary hover:underline">
                  +38 066 287 38 43
                </a>
              </p>
            </div>
          </div>

          {/* 3 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">03 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t(`ЯКІ ДАНІ МИ ЗБИРАЄМО`, 'WHAT DATA WE COLLECT')}</h2>
            <div className="space-y-4 text-sm text-muted-foreground font-light leading-relaxed border-l-2 border-border pl-4">
              <div>
                <p className="text-foreground font-medium mb-1">{t(`Google Analytics`, 'Google Analytics')}</p>
                <p>{t(
                  `Ми використовуємо Google Analytics для аналізу трафіку сайту. Збираються: IP-адреса (анонімізована), тип браузера, сторінки перегляду, час перебування.`,
                  `We use Google Analytics to analyze website traffic. Data collected includes: anonymized IP address, browser type, pages visited, and time spent.`
                )}</p>
              </div>
            </div>
          </div>

          {/* 4 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">04 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t(`МЕТА ОБРОБКИ`, 'PURPOSE OF PROCESSING')}</h2>
            <div className="space-y-2">
              {[
                t(`Аналіз відвідуваності та покращення сайту`, 'Website traffic analysis and improvement'),
                t(`Обробка благодійних донатів`, 'Processing charitable donations'),
                t(`Відповідь на запити підрозділів ЗСУ`, 'Responding to UAF unit requests'),
                t(`Зв'язок із донорами та партнерами`, 'Communication with donors and partners'),
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 border border-border/50 p-3 font-mono-tactical text-[10px] text-muted-foreground">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <Link to="/" className="btn-unified inline-block">
              {t(`← НА ГОЛОВНУ`, '← BACK TO HOME')}
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Privacy;