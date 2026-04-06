import { useLang } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const Privacy = () => {
  const { t } = useLang();

  return (
    <div className="pt-14 bg-background min-h-screen">
      <section className="bg-card py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <p className="font-mono-tactical text-[10px] text-primary tracking-widest uppercase mb-2">
            // {t('ЮРИДИЧНА ІНФОРМАЦІЯ', 'LEGAL INFORMATION')}
          </p>
          <h1 className="font-bebas text-[clamp(40px,8vw,72px)] leading-[0.9]">
            <span className="text-foreground block">{t('ПОЛІТИКА', 'PRIVACY')}</span>
            <span className="text-primary block">{t('КОНФІДЕНЦІЙНОСТІ', 'POLICY')}</span>
          </h1>
          <p className="font-mono-tactical text-[10px] text-muted-foreground mt-4">
            {t('Дата набрання чинності: квітень 2026', 'Effective date: April 2026')}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl space-y-12">

          {/* 1 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">01 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t('ЗАГАЛЬНІ ПОЛОЖЕННЯ', 'GENERAL PROVISIONS')}</h2>
            <div className="text-muted-foreground text-sm font-light leading-relaxed space-y-3 border-l-2 border-border pl-4">
              <p>{t(
                'Благодійний фонд «Зоря Перемоги» (ЄДРПОУ 45193047, далі — «Фонд») поважає вашу приватність та зобов'язується захищати персональні дані, які ви нам надаєте.',
                'The Charitable Foundation "Zorya Peremohy" (EDRPOU 45193047, hereinafter "Foundation") respects your privacy and is committed to protecting the personal data you provide to us.'
              )}</p>
              <p>{t(
                'Ця Політика конфіденційності описує, які дані ми збираємо, як їх використовуємо та захищаємо.',
                'This Privacy Policy describes what data we collect, how we use it, and how we protect it.'
              )}</p>
            </div>
          </div>

          {/* 2 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">02 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t('КОНТРОЛЕР ДАНИХ', 'DATA CONTROLLER')}</h2>
            <div className="border border-border bg-card p-6 font-mono-tactical text-[10px] space-y-2">
              <p className="text-foreground">{t('БЛАГОДІЙНИЙ ФОНД «ЗОРЯ ПЕРЕМОГИ»', 'CHARITABLE FOUNDATION "ZORYA PEREMOHY"')}</p>
              <p className="text-muted-foreground">ЄДРПОУ / EDRPOU: <span className="text-foreground">45193047</span></p>
              <p className="text-muted-foreground">{t('Адреса', 'Address')}: <span className="text-foreground">{t('вул. Пироговська 6/3, Одеса, 65044, Україна', '6/3 Pyrohovska Str., Odesa, 65044, Ukraine')}</span></p>
              <p className="text-muted-foreground">{t('Телефон', 'Phone')}: <a href="tel:+380662873843" className="text-primary hover:underline">+38 066 287 38 43</a></p>
            </div>
          </div>

          {/* 3 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">03 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t('ЯКІ ДАНІ МИ ЗБИРАЄМО', 'WHAT DATA WE COLLECT')}</h2>
            <div className="space-y-4 text-sm text-muted-foreground font-light leading-relaxed border-l-2 border-border pl-4">
              <div>
                <p className="text-foreground font-medium mb-1">{t('Google Analytics', 'Google Analytics')}</p>
                <p>{t('Ми використовуємо Google Analytics для аналізу трафіку сайту. Збираються: IP-адреса (анонімізована), тип браузера, сторінки перегляду, час перебування. Дані передаються до Google LLC (США) відповідно до їх Умов використання.', 'We use Google Analytics to analyze website traffic. Data collected includes: anonymized IP address, browser type, pages visited, and time spent. Data is transferred to Google LLC (USA) per their Terms of Service.')}</p>
              </div>
              <div>
                <p className="text-foreground font-medium mb-1">{t('Платіжна система LiqPay / Приватбанк', 'LiqPay / Privatbank Payment System')}</p>
                <p>{t('При здійсненні донату ви переходите на захищену платіжну сторінку LiqPay. Ми не зберігаємо дані банківських карток. Обробка платежів здійснюється LiqPay відповідно до стандарту PCI DSS.', 'When making a donation you are redirected to the secure LiqPay payment page. We do not store card data. Payment processing is handled by LiqPay in accordance with PCI DSS standard.')}</p>
              </div>
              <div>
                <p className="text-foreground font-medium mb-1">{t('Контактні форми', 'Contact Forms')}</p>
                <p>{t('При заповненні форм на сайті ми збираємо: назву підрозділу, контактний телефон або Telegram, опис запиту. Ці дані використовуються виключно для обробки вашого звернення.', 'When filling in forms on the website we collect: unit name, contact phone or Telegram, request description. This data is used solely to process your inquiry.')}</p>
              </div>
              <div>
                <p className="text-foreground font-medium mb-1">Cookies</p>
                <p>{t('Ми використовуємо технічно необхідні cookies та аналітичні cookies (Google Analytics). Ви можете відмовитись від аналітичних cookies через банер на сайті.', 'We use technically necessary cookies and analytical cookies (Google Analytics). You may decline analytical cookies via the consent banner on the website.')}</p>
              </div>
            </div>
          </div>

          {/* 4 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">04 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t('МЕТА ОБРОБКИ', 'PURPOSE OF PROCESSING')}</h2>
            <div className="space-y-2">
              {[
                t('Аналіз відвідуваності та покращення сайту', 'Website traffic analysis and improvement'),
                t('Обробка благодійних донатів', 'Processing charitable donations'),
                t('Відповідь на запити підрозділів ЗСУ', 'Responding to UAF unit requests'),
                t('Зв'язок із донорами та партнерами', 'Communication with donors and partners'),
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 border border-border/50 p-3 font-mono-tactical text-[10px] text-muted-foreground">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">05 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t('ВАШІ ПРАВА', 'YOUR RIGHTS')}</h2>
            <div className="text-sm text-muted-foreground font-light leading-relaxed border-l-2 border-border pl-4 space-y-2">
              <p>{t('Відповідно до законодавства України та GDPR ви маєте право:', 'Under Ukrainian law and GDPR you have the right to:')}</p>
              <ul className="space-y-1 list-none">
                {[
                  t('отримати доступ до своїх персональних даних', 'access your personal data'),
                  t('вимагати виправлення або видалення даних', 'request correction or deletion of data'),
                  t('відкликати згоду на обробку даних', 'withdraw consent to data processing'),
                  t('подати скаргу до Уповноваженого з прав людини України', 'lodge a complaint with the Ukrainian Ombudsman'),
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2">{t('Для реалізації прав звертайтесь за телефоном:', 'To exercise your rights, contact us at:')} <a href="tel:+380662873843" className="text-primary hover:underline">+38 066 287 38 43</a></p>
            </div>
          </div>

          {/* 6 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">06 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t('ЗБЕРІГАННЯ ТА ЗАХИСТ', 'STORAGE & SECURITY')}</h2>
            <div className="text-sm text-muted-foreground font-light leading-relaxed border-l-2 border-border pl-4">
              <p>{t(
                'Ми зберігаємо персональні дані лише стільки, скільки необхідно для досягнення мети їх збору. Дані захищені технічними та організаційними заходами відповідно до чинного законодавства України.',
                'We retain personal data only as long as necessary to achieve the purpose of its collection. Data is protected by technical and organizational measures in accordance with applicable Ukrainian law.'
              )}</p>
            </div>
          </div>

          {/* 7 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">07 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">{t('ЗМІНИ ДО ПОЛІТИКИ', 'CHANGES TO THIS POLICY')}</h2>
            <div className="text-sm text-muted-foreground font-light leading-relaxed border-l-2 border-border pl-4">
              <p>{t(
                'Ми можемо оновлювати цю Політику. Про суттєві зміни повідомлятимемо на сайті. Поточна версія датована квітнем 2026 року.',
                'We may update this Policy. Significant changes will be announced on the website. The current version is dated April 2026.'
              )}</p>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <Link to="/" className="btn-unified inline-block">
              {t('← НА ГОЛОВНУ', '← BACK TO HOME')}
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Privacy;
