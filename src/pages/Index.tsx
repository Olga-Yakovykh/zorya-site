import React, { useRef, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLang } from '@/contexts/LanguageContext';
import { useDonateModal } from '@/contexts/DonateModalContext';
import ScrollReveal from '@/components/ScrollReveal';
import RadarSVG from '@/components/RadarSVG';

// Below-fold components: lazy-loaded so they don't block initial render
const AnimatedCounter = lazy(() => import('@/components/AnimatedCounter'));
const TextScramble = lazy(() => import('@/components/TextScramble'));
const heroImg = '/hero-vehicle.jpg';
const photoMedicine = '/medicine.webp';
const photoEquipment = '/equipment.webp';
const photoAnimalAid = '/zoo.webp';
const photoHumanitarian = '/weels.webp';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const { t } = useLang();
  const { openDonate } = useDonateModal();
  const missionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: missionRef, offset: ['start end', 'end start'] });
  
  // Анимация стрелки (если используется далее)
  const arrowX = useTransform(scrollYProgress, [0.3, 0.6], [0, 24]);

  return (
    <div className="bg-background text-foreground selection:bg-primary selection:text-black">
      <Helmet>
        <title>{t('Зоря Перемоги — Благодійний фонд | Авто для ЗСУ', 'Zorya Peremohy — Charity Fund | Vehicles for UAF')}</title>
        <meta name="description" content={t('Благодійний фонд «Зоря Перемоги» — системне забезпечення ЗСУ позашляховиками 4×4. Передано 36+ авто. Одеса, Україна.', 'Zorya Peremohy Charity Foundation — providing 4x4 vehicles to the Ukrainian Armed Forces. 36+ vehicles delivered. Odesa, Ukraine.')} />
        <meta property="og:url" content="https://www.zorya.od.ua/" />
      </Helmet>

      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[85vh] flex items-center grid-overlay overflow-hidden">
        <div className="absolute right-0 top-0 w-full md:w-[40%] h-full">
          <img
            src={heroImg}
            alt="Благодійний фонд Зоря Перемоги — позашляховики 4x4 для ЗСУ"
            width={1920}
            height={1080}
            className="w-full h-full object-cover opacity-[0.17] saturate-[0.35]"
          />
        </div>

        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[340px] h-[340px] hidden md:block opacity-65">
          <RadarSVG />
        </div>

        <span className="absolute top-20 right-6 font-mono-tactical text-[8px] text-dim" aria-hidden="true">
          SEC. 01 — OVERVIEW / REF. NO: ZP-2026
        </span>

        <div className="container mx-auto px-4 relative z-10 pt-24 pb-16">
          <ScrollReveal>
            <span className="font-mono-tactical text-[13px] text-primary block mb-4">
              {t('БЛАГОДІЙНИЙ ФОНД ДОПОМОГИ ЗСУ · ОДЕСА', 'CHARITY FUND SUPPORTING UAF · ODESA')}
            </span>
          </ScrollReveal>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-bebas text-[clamp(60px,12vw,100px)] leading-[1] mb-6">
              <motion.span className="text-foreground block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                {t('ЗОРЯ', 'ZORYA')}
              </motion.span>
              <motion.span className="text-primary block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
                {t('ПЕРЕМОГИ', 'PEREMOHY')}
              </motion.span>
            </h1>
          </motion.div>

          <ScrollReveal delay={0.2}>
            <p className="text-foreground text-[16px] max-w-lg mb-6 font-body font-light leading-[1.7]">
              {t(
                'Ми збираємо кошти та передаємо позашляховики 4×4 підрозділам ЗСУ на передовій. 36 авто вже на фронті.',
                'We raise funds and deliver 4×4 vehicles to Ukrainian Armed Forces units on the front line. 36 vehicles already deployed.'
              )}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div className="flex items-center gap-4 mb-8 flex-wrap text-[12px] font-mono-tactical text-muted-foreground">
              <span><span className="text-primary">✓</span> {t('36 АВТО ПЕРЕДАНО', '36 VEHICLES DELIVERED')}</span>
              <span className="text-dim" aria-hidden="true">·</span>
              <span><span className="text-primary">✓</span> {t('ЗВІТ ПО КОЖНОМУ АВТО', 'REPORT FOR EVERY VEHICLE')}</span>
              <span className="text-dim" aria-hidden="true">·</span>
              <span><span className="text-primary">✓</span> {t('ДОНОРИ З УСІЄЇ ЄВРОПИ', 'DONORS FROM ALL OF EUROPE')}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex gap-3 flex-wrap">
              <button onClick={openDonate} className="btn-unified">
                {t('ЗАДОНАТИТИ →', 'DONATE →')}
              </button>

              <Link to="/about" className="relative overflow-hidden font-mono-tactical text-[11px] tracking-[.08em] px-6 py-3 bg-transparent text-muted-foreground border border-border transition-all duration-300 group hover:border-primary/50 hover:text-foreground active:scale-[0.97]">
                <span className="absolute inset-0 bg-primary/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
                <span className="absolute top-0 left-0 w-0 h-0 border-t-[2px] border-l-[2px] border-primary opacity-0 group-hover:opacity-100 group-hover:w-3 group-hover:h-3 transition-all duration-300" />
                <span className="absolute bottom-0 right-0 w-0 h-0 border-b-[2px] border-r-[2px] border-primary opacity-0 group-hover:opacity-100 group-hover:w-3 group-hover:h-3 transition-all duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  {t('ДІЗНАТИСЯ БІЛЬШЕ', 'LEARN MORE')}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </div>
            <span className="font-mono-tactical text-[9px] text-muted-foreground block mt-3">
              {t('РЕКВІЗИТИ UA / EUR / USD / GBP', 'BANK DETAILS UA / EUR / USD / GBP')}
            </span>
          </ScrollReveal>
          <span className="absolute bottom-8 left-4 font-mono-tactical text-[8px] text-dim" aria-hidden="true">LAT 46.4825° N</span>
        </div>
      </section>

      {/* ── IMPACT PULSE ── */}
      <section className="relative border-b border-border overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-3">
            <div className="py-10 sm:py-14 min-h-[160px] sm:min-h-[200px] text-center border-r border-border relative group">
              <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <span className="font-bebas text-[clamp(48px,10vw,96px)] text-primary leading-none block">
                  <Suspense fallback={<span>36</span>}>
                    <AnimatedCounter end={36} suffix="" label="" duration={2.5} />
                  </Suspense>
                </span>
                <span className="font-mono-tactical text-[8px] sm:text-[10px] text-foreground tracking-[0.2em] block mt-1 uppercase">{t('АВТО НА ФРОНТІ', 'VEHICLES DEPLOYED')}</span>
              </motion.div>
            </div>
            <div className="py-10 sm:py-14 min-h-[160px] sm:min-h-[200px] text-center border-r border-border relative">
              <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
                <span className="font-bebas text-[clamp(48px,10vw,96px)] text-foreground leading-none block">
                  <Suspense fallback={<span>15M</span>}>
                    <AnimatedCounter end={15} suffix="M" label="" duration={2.5} />
                  </Suspense>
                </span>
                <span className="font-mono-tactical text-[8px] sm:text-[10px] text-foreground tracking-[0.2em] block mt-1 uppercase">{t('ГРИВЕНЬ ЗІБРАНО', 'UAH RAISED')}</span>
              </motion.div>
            </div>
            <div className="py-10 sm:py-14 min-h-[160px] sm:min-h-[200px] text-center relative">
              <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}>
                <div className="h-[clamp(48px,10vw,96px)] flex items-center justify-center">
                  <Suspense fallback={<span className="font-bebas text-[clamp(48px,10vw,96px)] text-foreground leading-none">20+</span>}>
                    <TextScramble />
                  </Suspense>
                </div>
                <span className="font-mono-tactical text-[8px] sm:text-[10px] text-foreground tracking-[0.2em] block mt-1 uppercase">{t('КРАЇН ПОШУКУ', 'SEARCH COUNTRIES')}</span>
              </motion.div>
            </div>
          </div>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </section>

{/* ── SECTION: WAR REALITY (VIBRANT & CLEAR) ── */}
<section
  className="py-24 bg-[#020202] relative overflow-hidden border-y border-white/5"
  style={{ contentVisibility: 'auto', containIntrinsicSize: '0 500px' }}
>
  <div className="absolute inset-0 grid-overlay opacity-[0.03] pointer-events-none" />

  <div className="container mx-auto px-6 relative z-10">
    
    {/* ЗАГОЛОВОК И ОПИСАНИЕ (БЕЗ ИЗМЕНЕНИЙ) */}
    <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
      <ScrollReveal>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="w-10 h-px bg-primary" />
            <span className="font-mono-tactical text-[11px] text-primary tracking-[0.4em] uppercase">
              {t('АНАЛІЗ ВТРАТ // REF.042', 'LOSS ANALYSIS // REF.042')}
            </span>
          </div>
          <h2 className="font-bebas text-[clamp(40px,8vw,64px)] leading-[1] uppercase">
            <span className="text-foreground block">{t('АВТО НА ФРОНТІ —', 'VEHICLES AT WAR —')}</span>
            <span className="text-primary">{t('ЦЕ РОЗХІДНИК', 'ARE CONSUMABLES')}</span>
          </h2>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="max-w-md lg:pt-16">
          <p className="font-body font-light text-sm text-muted-foreground leading-relaxed border-l border-primary/30 pl-6">
            {t(
'За лаштунками гарних звітів — сувора реальність війни. Життя автівки на передовій буває коротким, та кожен виїзд, що зберіг життя наших бійців, робить її місію виконаною на 100%.',
  'Beyond the polished reports lies the harsh reality of war. A vehicle’s life on the front lines may be short, but every mission that brings our soldiers home safe makes its purpose 100% fulfilled.'            )}
          </p>
        </div>
      </ScrollReveal>
    </div>

    {/* КРУПНОЕ ВИДЕО (КИНОШНЫЙ ФОРМАТ) */}
    <ScrollReveal delay={0.2}>
      <div className="relative mb-12 group">
        <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-video bg-black border border-white/10 overflow-hidden shadow-2xl transition-colors group-hover:border-primary/20">
          <video
            autoPlay muted loop playsInline preload="none"
            className="w-full h-full object-cover saturate-[0.35] opacity-[0.69] group-hover:opacity-[0.92] transition-all duration-700"
          >
            <source src="/1.mp4" type="video/mp4" />
            <track kind="captions" src="/captions.vtt" label="Captions" default />
          </video>
          
          <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none font-mono-tactical text-[10px]">
            <span className="text-primary/60 uppercase tracking-widest flex items-center gap-2 group-hover:text-primary transition-colors">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              LIVE_FEED // FRONT_ARCHIVE
            </span>
            <span className="text-white/20 self-end uppercase">Sector: Bakhmut-East // 2026</span>
          </div>
        </div>
      </div>
    </ScrollReveal>

    {/* 3 КАРТОЧКИ (ОБНОВЛЕННЫЙ ОВЕРЛЕЙ) */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
      {[
        {
          id: "01.",
          title: t("Життєвий цикл", "Lifespan"),
          desc: t("Від 2 тижнів до 2 місяців інтенсивної роботи.", "From 2 weeks to 2 months."),
          img: "/front1.webp"
        },
        {
          id: "02.",
          title: t("Причини втрат", "Cause of loss"),
          desc: t("FPV-дрони, касетні боєприпаси та критичне бездоріжжя.", "FPV drones, cluster munitions and off-road."),
          img: "/front2.webp"
        },
        {
          id: "03.",
          title: t("Головна мета", "Main goal"),
          desc: t("Зберегти життя екіпажу. Метал ми знайдемо ще.", "Save the crew’s life. Metal replaceable."),
          img: "/front3.webp"
        },
      ].map((item, idx) => (
        <ScrollReveal key={idx} delay={idx * 0.1}>
          <div className="group relative aspect-square bg-[#080808] border border-white/5 overflow-hidden transition-all duration-500 hover:border-primary/30">
            {/* ФОТО МАШИНЫ (ЯРЧЕ В HOVER) */}
            <img
              src={item.img}
              alt=""
              width={724}
              height={965}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover saturate-[0.35] opacity-[0.69] group-hover:opacity-[0.92] transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80" />
            
            {/* КОНТЕНТ (ТЕКСТ НА КОНТРАСТНОМ ФОНЕ) */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
              <span className="font-mono-tactical text-primary text-[14px] mb-3 font-bold group-hover:text-primary transition-colors">{item.id}</span>
              <h3 className="font-bebas text-4xl text-white leading-none mb-4 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="font-body text-[14px] text-gray-200 leading-relaxed max-w-[260px] opacity-100">
                {item.desc}
              </p>
            </div>
            
            {/* ТЕХНО-ДЕКОР (УГОЛОК) */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-white/10 group-hover:border-primary/40 transition-colors duration-500" />
          </div>
        </ScrollReveal>
      ))}
    </div>

  </div>
</section>

      {/* ── LIVE MISSION ── */}
      <section ref={missionRef} className="py-16 sm:py-24 relative overflow-hidden bg-background">
        <div className="absolute inset-0 grid-overlay opacity-20" />
        <div className="container mx-auto px-4 relative">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-6 h-[1px] bg-primary" />
              <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.2em] uppercase">// {t('ОПЕРАЦІЙНИЙ СТАТУС', 'OPERATIONAL STATUS')}</span>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 items-stretch">
            <ScrollReveal>
              <motion.div whileHover={{ y: -2 }} className="relative border border-primary/15 bg-[hsl(80_10%_3%)] p-8 sm:p-10 overflow-hidden h-full opacity-80">
                <img src="/bandur/1.webp" alt="Mitsubishi Pajero переданий 36-й бригаді морської піхоти ЗСУ" width={1200} height={900} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover saturate-[0.35] opacity-[0.23]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute top-0 left-0 w-1 h-full bg-primary/40" />
                <span className="inline-flex items-center gap-2 font-mono-tactical text-[10px] text-primary/70 border border-primary/20 bg-primary/5 px-3 py-1.5 mb-6 uppercase">✓ {t('МІСІЯ #007 · ВИКОНАНО', 'MISSION #007 · COMPLETED')}</span>
                <h3 className="font-bebas text-[clamp(40px,6vw,64px)] text-foreground/70 leading-[1]">MITSUBISHI</h3>
                <h3 className="font-bebas text-[clamp(40px,6vw,64px)] text-primary/60 leading-[1] mb-6">PAJERO</h3>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3"><span className="w-4 h-px bg-primary/40" /><span className="text-foreground/60 text-sm font-light">{t('36-та ОБМП', '36th Marine Brigade')}</span></div>
                  <div className="flex items-center gap-3"><span className="w-4 h-px bg-border" /><span className="font-mono-tactical text-[10px] text-muted-foreground/60 uppercase">2003 · ПОЛЬЩА</span></div>
                </div>
              </motion.div>
            </ScrollReveal>

            <div className="hidden lg:flex flex-col items-center justify-center px-6 gap-3">
              <div className="w-px h-full bg-border max-h-16" />
              <motion.div animate={{ x: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="flex flex-col items-center gap-1 text-center font-mono-tactical text-[9px] text-muted-foreground uppercase">
                <span>{t('МІСІЯ', 'MISSION')}<br />{t('ЗАВЕРШЕНА', 'COMPLETE')}</span>
                <span className="text-primary text-xl">→</span>
                <span>{t('ЗБИРАЄМО', 'RAISING')}<br />{t('ДАЛІ', 'NEXT')}</span>
              </motion.div>
              <div className="w-px h-full bg-border max-h-16" />
            </div>

            <ScrollReveal delay={0.1}>
              <motion.div whileHover={{ y: -2 }} className="relative border-2 border-primary bg-[hsl(80_20%_5%)] p-8 sm:p-10 overflow-hidden h-full shadow-[0_0_40px_rgba(184,212,46,0.08)]">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
                <span className="inline-flex items-center gap-2 font-mono-tactical text-[10px] text-primary border border-primary/40 bg-primary/10 px-3 py-1.5 mb-6 uppercase">
                  <motion.span className="w-1.5 h-1.5 bg-primary rounded-full" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
                  ⟳ {t('ЗБІР ВІДКРИТО', 'FUNDRAISING OPEN')}
                </span>
                <h3 className="font-bebas text-[clamp(32px,5vw,48px)] text-foreground leading-[1] mb-1">{t('МІСІЯ', 'MISSION')}</h3>
                <h3 className="font-bebas text-[clamp(64px,10vw,100px)] text-primary leading-[1] mb-4">#037</h3>
                <button onClick={openDonate} className="btn-unified w-full mb-4">
                  {t('ЗАДОНАТИТИ НА АВТО →', 'DONATE FOR A VEHICLE →')}
                </button>
                <div className="grid grid-cols-4 gap-2">
                  {['UAH', 'EUR', 'USD', 'GBP'].map(c => (
                    <button key={c} onClick={openDonate} className="font-mono-tactical text-[9px] text-primary border border-primary/20 py-2 hover:bg-primary/10 transition-colors">{c}</button>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          </div>

          <div className="mt-8 text-center">
            <Link to="/vehicles" className="inline-flex items-center gap-2 font-mono-tactical text-[10px] border border-border px-8 py-3 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all uppercase">
              {t('ПЕРЕГЛЯНУТИ ВСІ АВТО', 'VIEW ALL VEHICLES')} →
            </Link>
          </div>
        </div>
      </section>

      {/* ── BEYOND CARS ── */}
      <section className="py-20 sm:py-28 border-t border-border relative bg-background overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-10" />
        <div className="container mx-auto px-4 relative">
          <ScrollReveal>
            <div className="mb-14 text-center">
              <span className="font-mono-tactical text-[11px] text-primary tracking-[0.3em] block mb-3 uppercase">// {t('Більше ніж просто авто', 'More than just vehicles')}</span>
              <h2 className="font-bebas text-[clamp(40px,8vw,64px)] leading-[1] uppercase">
                <span className="text-foreground">{t('ІНШІ ', 'OTHER ')}</span>
                <span className="text-primary">{t('НАПРЯМКИ', 'AREAS')}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: '01', title: t('МЕДИЦИНА', 'MEDICAL'), img: photoMedicine, stat: '100+', desc: t('Кисневі концентратори, тактична медицина.', 'Tactical medicine.') },
              { n: '02', title: t('СПЕЦОБЛАДНАННЯ', 'SPEC EQUIPMENT'), img: photoEquipment, stat: 'РЕБ', desc: t('Системи РЕБ, станції EcoFlow.', 'EW systems, EcoFlow stations.') },
              { n: '03', title: t('ЗООМІСІЯ', 'ANIMAL AID'), img: photoAnimalAid, stat: 'TONS', desc: t('Тонни корму для тварин на передовій.', 'Tons of food for animals.') },
              { n: '04', title: t('ТЕХПІДТРИМКА', 'TECH SUPPORT'), img: photoHumanitarian, stat: '9+ BRIG.', desc: t('Запчастини та розхідники для техніки.', 'Spare parts and consumables.') },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <a href="https://www.facebook.com/ZoryaPeremogi23" target="_blank" rel="noopener noreferrer" className="group relative h-[400px] flex flex-col justify-end overflow-hidden border border-border/50 bg-secondary/10">
                  <img src={card.img} alt={card.title as string} width={600} height={800} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover saturate-[0.35] opacity-[0.69] group-hover:opacity-[0.92] transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80" />
                  <div className="relative p-6 transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="flex justify-between items-end mb-4">
                      <span className="font-mono-tactical text-[10px] text-primary">{card.n} //</span>
                      <span className="font-bebas text-3xl text-primary leading-none">{card.stat}</span>
                    </div>
                    <h3 className="font-bebas text-2xl text-white mb-2 uppercase group-hover:text-primary transition-colors">{card.title}</h3>
                    <p className="text-[12px] text-gray-200 font-light leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{card.desc}</p>
                    <span className="font-mono-tactical text-[9px] text-white/70 uppercase">FACEBOOK REPORT <span className="text-primary">→</span></span>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://www.facebook.com/ZoryaPeremogi23"
              target="_blank"
              rel="noopener noreferrer"
              className="w-auto max-w-[220px] mx-auto border border-border py-3 px-4 inline-flex items-center justify-center gap-2 text-muted-foreground hover:text-[#1877F2] hover:border-[#1877F2]/50 transition-all"
            >
              <Facebook size={16} />
              <span className="font-mono-tactical text-[10px] uppercase">{t('БІЛЬШЕ ФОТО У FACEBOOK', 'VIEW MORE ON FACEBOOK')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-background">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container mx-auto px-4 relative text-center">
          <ScrollReveal>
            <span className="font-mono-tactical text-[10px] text-primary tracking-[0.2em] block mb-4 uppercase">// {t('МІСІЯ #036 · ЗБІР ВІДКРИТО', 'MISSION #036 · FUNDRAISING OPEN')}</span>
            <h2 className="font-bebas text-[clamp(40px,8vw,72px)] leading-[1] mb-6 uppercase">
              <span className="text-foreground block">{t('КОЖНЕ АВТО', 'EVERY VEHICLE')}</span>
              <span className="text-primary block">{t('РЯТУЄ ЖИТТЯ', 'SAVES LIVES')}</span>
            </h2>
            <button onClick={openDonate} className="btn-unified mb-5 px-14 py-5">
              {t('ЗАДОНАТИТИ ЗАРАЗ →', 'DONATE NOW →')}
            </button>
            <div className="flex gap-2 justify-center">
              {['UAH', 'EUR', 'USD', 'GBP'].map(c => (
                <button key={c} onClick={openDonate} className="font-mono-tactical text-[9px] text-primary border border-primary/20 px-4 py-1.5 hover:bg-primary/10 transition-all uppercase">{c}</button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
};

export default Index;