import { Helmet } from 'react-helmet-async';
import { useLang } from '@/contexts/LanguageContext';
import { useDonateModal } from '@/contexts/DonateModalContext';
import ScrollReveal from '@/components/ScrollReveal';
import { motion } from 'framer-motion';

// REPLACE WITH REAL PHOTOS
import heroImg from '/nanner_front.webp';

const HowItWorks = () => {
  const { t } = useLang();
  const { openDonate } = useDonateModal();

  return (
    <div className="pt-14">
      <Helmet>
        <title>{t('Як це працює — Зоря Перемоги', 'How It Works — Zorya Peremohy')}</title>
        <meta name="description" content={t('Від донату до фронту: як фонд Зоря Перемоги збирає кошти, знаходить авто в Європі, готує та передає ЗСУ.', 'From donation to frontline: how Zorya Peremohy Foundation raises funds, sources vehicles in Europe, and delivers them to the UAF.')} />
        <meta property="og:title" content={t('Як це працює — Зоря Перемоги', 'How It Works — Zorya Peremohy')} />
        <meta property="og:url" content="https://www.zorya.od.ua/how-it-works" />
      </Helmet>

      {/* ═══ CINEMATIC HERO ═══ */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img
          src={heroImg}
          alt=""
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover saturate-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />

        <div className="relative h-full container mx-auto px-4 flex flex-col justify-end pb-16">
          <ScrollReveal>
            <span className="font-mono-tactical text-[9px] text-primary mb-4 block tracking-[0.2em]">
              // {t('ДОКУМЕНТАЛЬНИЙ РЕПОРТАЖ', 'DOCUMENTARY REPORT')}
            </span>
            <h1 className="font-bebas text-[clamp(48px,12vw,120px)] leading-[1] mb-4">
              <span className="text-foreground block">{t('ВІД ДОНАТУ', 'FROM DONATION')}</span>
              <span className="text-primary block">{t('ДО ФРОНТУ', 'TO FRONTLINE')}</span>
            </h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-lg font-light leading-relaxed">
              {t(
                'Шлях вашого донату: як ми закуповуємо, готуємо та доставляємо автівки на фронт',
                'The Journey of Your Donation: How We Procure, Prepare, and Deliver Vehicles to the Frontline'
              )}
            </p>
          </ScrollReveal>
        </div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* ═══ CHAPTER 1 — FUNDRAISING ═══ */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.2em]">
                {t('РОЗДІЛ', 'CHAPTER')} 01 //
              </span>
              <h2 className="font-bebas text-[clamp(36px,8vw,72px)] leading-[1] mt-2 mb-6">
                <span className="text-foreground block">{t('ЗБІР', 'FUND')}</span>
                <span className="text-primary block">{t('КОШТІВ', 'RAISING')}</span>
              </h2>
              <div className="border-l-[3px] border-l-primary pl-6 space-y-4">
                <p className="text-foreground text-sm md:text-base font-light leading-relaxed">
                  {t(
                    'Все починається з вас. Донори з усієї України об’єднуються та переказують кошти на рахунки фонду, забезпечуючи безперервну підтримку фронту.',
                    'It all starts with you. Donors from all over Ukraine unite and transfer funds to the foundation accounts, ensuring continuous support for the front.'
                  )}
                </p>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {t(
                    'Приймаємо перекази у гривні, євро, доларах та фунтах стерлінгів. Кожна сума має значення — навіть 100 грн наближають нас до нового авто.',
                    'We accept transfers in hryvnia, euro, dollars and pounds sterling. Every amount matters — even 100 UAH brings us closer to a new vehicle.'
                  )}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-4 gap-3">
                {['UAH', 'EUR', 'USD', 'GBP'].map(c => (
                  <div key={c} className="border border-border bg-card p-3 text-center">
                    <span className="font-mono-tactical text-primary text-xs">{c}</span>
                  </div>
                ))}
              </div>

              <button onClick={openDonate} className="btn-unified mt-6 w-full md:w-auto">
                {t('ЗАДОНАТИТИ ЗАРАЗ →', 'DONATE NOW →')}
              </button>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative overflow-hidden corner-brackets">
                <img src="/cash.webp" alt="Збір коштів для ЗСУ" width={640} height={360} loading="lazy" decoding="async" className="w-full h-[360px] object-cover saturate-[0.46]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 font-mono-tactical text-[9px] text-primary">
                  // {t('ПЕРЕКАЗ КОШТІВ', 'FUNDS TRANSFER')}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

{/* ═══ CHAPTER 2 — VEHICLE SEARCH (FIXED: ALL EUROPE FOCUS) ═══ */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal className="order-2 lg:order-1">
              <div className="relative overflow-hidden corner-brackets">
                <img src="/search.webp" alt="Пошук авто в Європі для ЗСУ" width={640} height={360} loading="lazy" decoding="async" className="w-full h-[360px] object-cover saturate-[0.46]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 font-mono-tactical text-[9px] text-primary">
                  // {t('ГЕОГРАФІЯ: УСЯ ЄВРОПА', 'GEOGRAPHY: ALL EUROPE')}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15} className="order-1 lg:order-2">
              <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.2em]">
                {t('РОЗДІЛ', 'CHAPTER')} 02 //
              </span>
              <h2 className="font-bebas text-[clamp(36px,8vw,72px)] leading-[1] mt-2 mb-6">
                <span className="text-foreground block">{t('ПОШУК', 'SEARCH')}</span>
                <span className="text-primary block">{t('БЕЗ КОРДОНІВ', 'WITHOUT BORDERS')}</span>
              </h2>
              <div className="border-l-[3px] border-l-primary pl-6 space-y-4">
                <p className="text-foreground text-sm md:text-base font-light leading-relaxed">
                  {t(
                    'Наші волонтери та партнери моніторять ринки всієї Європи. Ми не обмежуємось локальними майданчиками, знаходячи найкращі пропозиції там, де вони є.',
                    'Our volunteers and partners monitor markets across all of Europe. We are not limited to local platforms, finding the best offers wherever they are.'
                  )}
                </p>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {t(
                    'Від скандинавських країн до Британії — ми викуповуємо Toyota Hilux, Mitsubishi L200 та інші перевірені 4×4. Головний критерій — технічний стан та готовність до виконання завдань.',
                    'From Scandinavian countries to Britain — we source Toyota Hilux, Mitsubishi L200, and other proven 4×4s. The main criteria are technical condition and combat readiness.'
                  )}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  { name: t('Євросоюз', 'European Union') },
                  { name: t('Велика Британія', 'Great Britain') },
                  { name: t('Скандинавія', 'Scandinavia') },
                  { name: t('Весь континент', 'Entire Continent') },
                ].map(c => (
                  <span key={c.name} className="border border-border bg-card px-4 py-2 text-[10px] font-mono-tactical text-muted-foreground uppercase tracking-wider">
                    {c.name}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ CHAPTER 3 — TECHNICAL PREP ═══ */}
      <section className="py-20 border-b border-border grid-overlay">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.2em]">
              {t('РОЗДІЛ', 'CHAPTER')} 03 //
            </span>
            <h2 className="font-bebas text-[clamp(36px,8vw,72px)] leading-[1] mt-2 mb-4">
              <span className="text-foreground block">{t('ТЕХНІЧНА', 'TECHNICAL')}</span>
              <span className="text-primary block">{t('ПІДГОТОВКА', 'PREPARATION')}</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-2xl mb-10 font-light">
              {t(
                'Кожен автомобіль проходить повну трансформацію перед відправкою на фронт. Ніякого компромісу — тільки бойова готовність.',
                'Every vehicle undergoes a complete transformation before dispatch to the front. No compromises — only combat readiness.'
              )}
            </p>
          </ScrollReveal>

          {/* Cards here also systemized by height */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0.1}>
              <div className="relative overflow-hidden corner-brackets h-[340px]">
                <img src="/repair.webp" alt="Технічна підготовка автомобіля — сервіс і ремонт перед відправкою на фронт" width={600} height={340} loading="lazy" decoding="async" className="w-full h-full object-cover saturate-[0.46]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="font-mono-tactical text-[9px] text-primary block mb-2">// {t('ПОВНЕ ТО', 'FULL SERVICE')}</span>
                  <h3 className="font-bebas text-2xl text-foreground">{t('СЕРВІС І РЕМОНТ', 'SERVICE & REPAIR')}</h3>
                  <p className="text-muted-foreground text-xs mt-2 font-light max-w-xs leading-relaxed">
                    {t(
                      'Заміна масел, гальм, підвіски. Спеціальні шини AT для бездоріжжя. Лебідки та додаткове обладнання.',
                      'Oil, brake, suspension replacement. Special AT tires for off-road. Winches and additional equipment.'
                    )}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative overflow-hidden corner-brackets h-[340px]">
                <img src="/paint.webp" alt="Камуфляжне фарбування автомобіля — мультикам або матовий зелений" width={600} height={340} loading="lazy" decoding="async" className="w-full h-full object-cover saturate-[0.46]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="font-mono-tactical text-[9px] text-primary block mb-2">// {t('КАМУФЛЯЖ', 'CAMOUFLAGE')}</span>
                  <h3 className="font-bebas text-2xl text-foreground">{t('ФАРБУВАННЯ', 'PAINTING')}</h3>
                  <p className="text-muted-foreground text-xs mt-2 font-light max-w-xs leading-relaxed">
                    {t(
                      'Професійне камуфляжне фарбування — мультикам або матовий зелений.',
                      'Professional camouflage painting — multicam or matte green.'
                    )}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.3}>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                t('Заміна масел і фільтрів', 'Oil & filter replacement'),
                t('Гальма та підвіска', 'Brakes & suspension'),
                t('Шини AT для бездоріжжя', 'AT tires for off-road'),
                t('Камуфляж мультикам', 'Multicam camouflage'),
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground font-light">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ CHAPTER 4 — DELIVERY ═══ */}
      <section className="relative py-20 border-b border-border overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.2em]">
                {t('РОЗДІЛ', 'CHAPTER')} 04 //
              </span>
              <h2 className="font-bebas text-[clamp(36px,8vw,72px)] leading-[1] mt-2 mb-6">
                <span className="text-foreground block">{t('ПЕРЕДАЧА', 'DELIVERY')}</span>
                <span className="text-primary block">{t('НА ФРОНТ', 'TO FRONTLINE')}</span>
              </h2>
              <div className="border-l-[3px] border-l-primary pl-6 space-y-4">
                <p className="text-foreground text-sm md:text-base font-light leading-relaxed">
                  {t(
                    'Автомобіль доставляється особисто підрозділу ЗСУ. Ніяких посередників — тільки прямий контакт з бійцями.',
                    'The vehicle is delivered personally to the UAF unit. No middlemen — only direct contact with soldiers.'
                  )}
                </p>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {t(
                    'Кожна передача фіксується на фото та відео. Публікуємо повний звіт — підрозділ, дата, модель авто. Повна прозорість.',
                    'Every handover is documented in photo and video. We publish a complete report — unit, date, vehicle model. Full transparency.'
                  )}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative overflow-hidden corner-brackets">
                <img src="/frontline.webp" alt="Передача автомобіля на фронт — волонтери фонду Зоря Перемоги" width={640} height={400} loading="lazy" decoding="async" className="w-full h-[400px] object-cover saturate-[0.58]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 font-mono-tactical text-[9px] text-primary">
                  // {t('ПЕРЕДАЧА · ФРОНТ', 'HANDOVER · FRONTLINE')}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

{/* ═══ FRONTLINE ROUTINE (CLEAN & UNIVERSAL) ═══ */}
<section className="py-24 border-b border-border relative overflow-hidden">
  <div className="container mx-auto px-4 relative z-10">
    
    <ScrollReveal>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="font-mono-tactical text-[10px] text-primary tracking-[0.3em] uppercase block mb-2">
            // {t('АРХІВ ПЕРЕДАЧ', 'HANDOVER ARCHIVE')}
          </span>
          <h2 className="font-bebas text-[clamp(40px,8vw,64px)] leading-[1] uppercase">
            {t('ФРОНТОВІ ', 'FRONTLINE ')}
            <span className="text-primary">{t('БУДНІ', 'ROUTINE')}</span>
          </h2>
        </div>
        
        <a 
          href="https://facebook.com/your-page" 
          target="_blank"
          className="group flex items-center gap-3 font-mono-tactical text-[10px] text-muted-foreground hover:text-primary transition-all uppercase tracking-widest border border-border px-6 py-3 hover:border-primary/40"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          {t('Всі звіти', 'View all reports')}
        </a>
      </div>
    </ScrollReveal>

    {/* GRID */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { img: '/ROUTINE/1.webp' },
        { img: '/ROUTINE/2.webp' },
        { img: '/ROUTINE/3.webp' },
        { img: '/ROUTINE/5.webp' },
        { img: '/ROUTINE/6.webp' },
        { img: '/ROUTINE/7.webp' },
      ].map((v, i) => (
        <ScrollReveal key={i} delay={i * 0.1}>
          <div className="group relative aspect-square overflow-hidden border border-border bg-black">
            
            {/* IMAGE */}
            <img
              src={v.img}
              alt="Visual entry"
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              className="
                w-full h-full object-cover
                saturate-[0.58] brightness-[0.86] contrast-110
                group-hover:saturate-100 group-hover:brightness-100 group-hover:scale-105
                transition-all duration-700
              "
            />
            
            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
            
            {/* TEXT */}
            <div className="absolute bottom-0 left-0 w-full p-6 z-10">
              
              <div className="flex items-center gap-2 mb-3">
                <div className="h-[1px] w-8 bg-primary" />
                <span className="font-mono-tactical text-[9px] text-primary tracking-widest">
                  STATUS: ACTIVE
                </span>
              </div>
              
              <h3 className="font-bebas text-3xl text-white tracking-widest leading-none mb-2">
                ENTRY
              </h3>
              
              <div className="flex justify-between items-center border-t border-white/10 pt-3">
                <span className="font-mono-tactical text-[9px] text-muted-foreground uppercase tracking-widest">
                  VISUAL
                </span>
                <span className="font-mono-tactical text-[9px] text-muted-foreground uppercase tracking-widest">
                  ARCHIVE
                </span>
              </div>

            </div>

            {/* CORNER */}
            <div className="absolute top-0 right-0 p-4">
              <div className="w-4 h-4 border-t border-r border-primary/40 group-hover:border-primary transition-colors" />
            </div>

          </div>
        </ScrollReveal>
      ))}
    </div>

  </div>
</section>

      {/* ═══ CTA ═══ */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <ScrollReveal>
            <h2 className="font-bebas text-[clamp(36px,8vw,64px)] leading-[1] mb-6">
              <span className="text-foreground block">{t('КОЖНЕ АВТО', 'EVERY VEHICLE')}</span>
              <span className="text-primary block">{t('РЯТУЄ ЖИТТЯ', 'SAVES LIVES')}</span>
            </h2>
            <button onClick={openDonate} className="btn-unified">
              {t('ЗАДОНАТИТИ ЗАРАЗ →', 'DONATE NOW →')}
            </button>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
};

export default HowItWorks;