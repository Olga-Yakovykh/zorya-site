import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLang } from '@/contexts/LanguageContext';
import { useDonateModal } from '@/contexts/DonateModalContext';
import ScrollReveal from '@/components/ScrollReveal';

const AnimatedCounter = lazy(() => import('@/components/AnimatedCounter'));
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Facebook } from 'lucide-react';

const About = () => {
  const { t } = useLang();
  const { openDonate } = useDonateModal();

  const [activeTab, setActiveTab] = useState('01');
  const [innerIndex, setInnerIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const autoPlayRef = useRef();

  const units = [
  '167-ма ОБТрО ЗСУ', '28-ма ОМБР', '37-ма ОБМП', 'НГУ «СПАРТАН»', 'БрАГ 28-ої ОМБР',
  'ДПСУ', '36-та ОБМП', '35-та ОБМП', 'Полк імені Кастуся Калиновського', 'НГУ «АЗОВ»',
  '12-та бригада Армійської Авіації', '23-тя ОМБр', '47-ма ОМБр', '36-та ОБрМП',
  '32-га ОАБр', '35-та ОБрМП', '1-й ОПВЗ', '79-та ОДШБр', '57-ма ОМПБр',
  '3-тя БрОП «Спартан»', 'Спецпідрозділ «Тимур» ГУР МОУ', '39-та ОББпС (19 АК)',
  ];

  const categories = [
    {
      id: '01',
      title: t('МЕДИЦИНА ТА РЕАБІЛІТАЦІЯ', 'MEDICAL & REHABILITATION'),
      label: t('МЕДИЦИНА', 'MEDICAL'),
      desc: t('Ми поставляємо критичне обладнання: від тактичних аптечок до кисневих концентраторів та спеціалізованих ліжок для госпіталів.', 'We supply critical equipment: from tactical medkits to oxygen concentrators.'),
      images: ['/med.webp', '/med2.webp', '/med3.webp'],
      stat: '100+ UNITS',
      details: [t('Кисневі станції', 'Oxygen stations'), t('Тактична медицина', 'Tactical med'), t('Реабілітаційне обладнання', 'Rehab gear')]
    },
    {
      id: '02',
      title: t('СПЕЦОБЛАДНАННЯ ТА ТЕХНІКА', 'SPECIAL EQUIPMENT'),
      label: t('ОБЛАДНАННЯ', 'EQUIPMENT'),
      desc: t('Забезпечуємо підрозділи системами РЕБ для захисту від дронів, потужними станціями EcoFlow та захищеними ноутбуками.', 'We provide units with EW systems, EcoFlow stations, and rugged laptops.'),
      images: ['/equip.webp', '/equipment.webp'],
      stat: 'HIGH-TECH',
      details: [t('Системи РЕБ/РЕР', 'EW Systems'), t('Енергонезалежність', 'Power stations'), t('Зв’язок та дрони', 'Comms & Drones')]
    },
    {
      id: '03',
      title: t('ЗООГУМАНІТАРНА МІСІЯ', 'ANIMAL AID MISSION'),
      label: t('ЗООМІСІЯ', 'ANIMAL AID'),
      desc: t('Тонни якісного корму з Німеччини та Данії доставляються безпосередньо в зону бойових действий для врятованих тварин.', 'Tons of high-quality feed delivered directly to the combat zones.'),
      images: ['/zoo/1.webp', '/zoo/2.webp', '/zoo/3.webp', '/zoo/4.webp'],
      stat: '15 TONS',
      details: [t('Корм для тварин', 'Pet food'), t('Медикаменти', 'Medication'), t('Евакуація', 'Evacuation')]
    },
    {
      id: '04',
      title: t('ТЕХПІДТРИМКА ТА ЗАПЧАСТИНИ', 'TECH SUPPORT & PARTS'),
      label: t('ЗАПЧАСТИНИ', 'PARTS'),
      desc: t('Забезпечуємо життя техніки: колеса, оливи, складні вузли та запчастини для швидкого відновлення в польових умовах.', 'We sustain vehicles: wheels, oils, and parts for rapid field repairs.'),
      images: ['/wells/1 (1).webp', '/wells/2.webp', '/wells/3.webp'],
      stat: 'LOGISTICS',
      details: [t('Гума та диски', 'Tires & Rims'), t('Мастильні матеріали', 'Lubricants'), t('Ремкомплекти', 'Repair kits')]
    }
  ];

  useEffect(() => {
    const duration = 4000; 
    const interval = 100;
    if (!isPaused) {
      autoPlayRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setActiveTab((current) => {
              const idx = categories.findIndex(c => c.id === current);
              return categories[(idx + 1) % categories.length].id;
            });
            return 0;
          }
          return prev + (100 / (duration / interval));
        });
      }, interval);
    }
    return () => clearInterval(autoPlayRef.current);
  }, [isPaused]);

  useEffect(() => {
    setInnerIndex(0);
  }, [activeTab]);

  const nextImg = (e) => {
    e.stopPropagation();
    setIsPaused(true);
    const currentImages = categories.find(c => c.id === activeTab).images;
    setInnerIndex((prev) => (prev + 1) % currentImages.length);
  };

  const prevImg = (e) => {
    e.stopPropagation();
    setIsPaused(true);
    const currentImages = categories.find(c => c.id === activeTab).images;
    setInnerIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length);
  };

  return (
    <div className="pt-14">
      <Helmet>
        <title>{t('Про фонд — Зоря Перемоги', 'About — Zorya Peremohy')}</title>
        <meta name="description" content={t('Благодійний фонд «Зоря Перемоги» — троє засновників з Одеси, які з лютого 2022 забезпечують ЗСУ позашляховиками 4×4. ЄДРПОУ 45193047.', 'Zorya Peremohy Charitable Foundation — three founders from Odesa providing 4x4 vehicles to the Ukrainian Armed Forces since February 2022.')} />
        <meta property="og:title" content={t('Про фонд — Зоря Перемоги', 'About — Zorya Peremohy')} />
        <meta property="og:url" content="https://www.zorya.od.ua/about" />
      </Helmet>

      {/* ═══ CINEMATIC HERO ═══ */}
      <section className="relative h-[60vh] md:h-[75vh] min-h-[420px] overflow-hidden border-b border-border">
        <picture className="absolute inset-0 w-full h-full">
          <source media="(min-width: 768px)" srcSet="/banner_desc.webp" />
          <img
            src="/banner.webp"
            alt="Засновники фонду Зоря Перемоги"
            fetchPriority="high"
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover object-top md:object-center saturate-[0.58] brightness-[0.92] transition-all duration-1000"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" />
        
        <div className="relative h-full container mx-auto px-4 flex flex-col justify-end pb-14 z-10">
          <ScrollReveal>
            <span className="font-mono-tactical text-[9px] text-primary mb-3 block tracking-[0.2em] uppercase">// {t('ПРО ФОНД', 'ABOUT THE FUND')}</span>
            <h1 className="font-bebas text-[clamp(44px,11vw,100px)] leading-[1] mb-3 uppercase tracking-[0.03em]">
              <span className="text-foreground block">{t('ЛЮДИ, ЯКІ', 'PEOPLE WHO')}</span>
              <span className="text-primary block">{t('НЕ ЧЕКАЮТЬ', "DON'T WAIT")}</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ IMPACT NUMBERS ═══ */}
      <section className="py-10 border-b border-border grid-overlay">
        <div className="container mx-auto px-4 text-center">
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            <Suspense fallback={null}>
              {[
                { end: 36, suffix: '+', label: t('АВТО НА ФРОНТІ', 'VEHICLES DEPLOYED') },
                { end: 15, suffix: 'M+', label: t('ГРИВЕНЬ ЗІБРАНО', 'UAH RAISED') },
                { end: 100, suffix: '+', label: t('МЕДИЧНИХ ДОПОМОГ', 'MEDICAL AID') },
                { end: 20, suffix: '+', label: t('ВОЛОНТЕРІВ', 'VOLUNTEERS') },
                { end: 100, suffix: '%', label: t('ЗВІТНІСТЬ', 'REPORTING') },
              ].map((s, i) => (
                <ScrollReveal key={i} delay={i * 0.05}>
                  <AnimatedCounter end={s.end} suffix={s.suffix} label={s.label} duration={2} />
                </ScrollReveal>
              ))}
            </Suspense>
          </div>
        </div>
      </section>

      {/* ═══ THE ORIGIN STORY ═══ */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
            <ScrollReveal>
              <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.2em] uppercase">// {t('ПОЧАТОК', 'THE BEGINNING')}</span>
              <h2 className="font-bebas text-[clamp(32px,7vw,64px)] leading-[1] mt-2 mb-6 uppercase">
                <span className="text-foreground block">{t('ОДЕСА,', 'ODESA,')}</span>
                <span className="text-primary block">{t('ЛЮТИЙ 2022', 'FEBRUARY 2022')}</span>
              </h2>
              <div className="border-l-[3px] border-l-primary pl-6 space-y-4">
                <p className="text-foreground text-sm md:text-base font-light leading-relaxed">
                  {t('Лютий 2022. Одеса. Троє людей вирішили не чекати — і поїхали за першим авто для ЗСУ.', 'February 2022. Odesa. Three people decided not to wait — and went for the first vehicle for the UAF.')}
                </p>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {t('Зоя Велика, Олександр Тамбовцев та Євген Якових об\'єднались заради одного — щоб кожен підрозділ ЗСУ мав транспорт.', 'Zoya Velyka, Oleksandr Tambovtsev and Yevhen Yakovych united for one thing.')}
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="relative overflow-hidden border border-white/10 shadow-2xl">
                <img src="/first_wheakle.webp" alt="Одеса, лютий 2022 — перший виїзд фонду Зоря Перемоги" width={1280} height={420} loading="lazy" decoding="async" className="w-full h-[320px] md:h-[420px] object-cover saturate-[0.69] brightness-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <span className="absolute bottom-4 left-4 font-mono-tactical text-[9px] text-primary uppercase">// {t('ОДЕСА, ЛЮТИЙ 2022', 'ODESA, FEBRUARY 2022')}</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ FOUNDERS ═══ */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.2em] uppercase">// {t('ЗАСНОВНИКИ', 'FOUNDERS')}</span>
            <h2 className="font-bebas text-[clamp(32px,7vw,56px)] leading-[1] mt-2 mb-12 uppercase">
              <span className="text-foreground">{t('ТРИ ЛЮДИНИ. ', 'THREE PEOPLE. ')}</span>
              <span className="text-primary">{t('ОДНА МЕТА.', 'ONE GOAL.')}</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: t('Зоя Велика', 'Zoya Velyka'),
                role: t('КЕРІВНИК · ВОЛОНТЕР · ЗООЗАХИСНИЦЯ', 'DIRECTOR · VOLUNTEER · ANIMAL RIGHTS ACTIVIST'),
                desc: t('Досвідчений волонтер із багаторічним стажем. Опікується тваринами у найгарячіших точках.', 'Experienced volunteer caring for animals in the hottest spots.'),
                image: '/zoya.webp',
                code: 'FOUNDER_01 // CEO',
                quote: t('«Кожне авто — це не залізо. Це шанс повернутися додому.»', '"Every vehicle is not just metal. It\'s a chance to come home."'),
              },
              {
                name: t('Олександр Тамбовцев', 'Oleksandr Tambovtsev'),
                role: t('СПІВЗАСНОВНИК · АДМІНІСТРАЦІЯ', 'CO-FOUNDER · ADMINISTRATION'),
                desc: t('Відповідає за адміністративну роботу та технічную підготовку.', 'Responsible for administrative work and technical prep.'),
                image: '/tam.webp',
                code: 'FOUNDER_02 // OPS & TECH',
                quote: t('«Ми перевіряємо кожне авто і додатково тестуємо при доставці»', '"We check every car as if we were going to drive it ourselves."'),
              },
              {
                name: t('Євген Якових', 'Yevhen Yakovych'),
                role: t('СПІВЗАСНОВНИК · ЮРИДИЧНИЙ СУПРАВІД', 'CO-FOUNDER · LEGAL'),
                desc: t('Відповідає за повний юридичний супровід та фінансову прозорість.', 'Responsible for legal support and financial transparency.'),
                image: '/eug.webp',
                code: 'FOUNDER_03 // LEGAL_LEAD',
                quote: t('«Донор має знати, куди пішла кожна гривня.»', '"The donor must know where every cent went."'),
              },
            ].map((f, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="tactical-card h-full border border-white/10 flex flex-col p-6 bg-secondary/10 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  <span className="font-mono-tactical text-[9px] text-muted-foreground mb-4">{f.code}</span>
                  <div className="relative w-full aspect-[4/5] bg-secondary border border-white/5 mb-6 overflow-hidden">
                    <img src={f.image} alt={f.name} width={400} height={500} loading="lazy" decoding="async" className="w-full h-full object-cover saturate-[0.58] brightness-[0.92]" />
                  </div>
                  <h3 className="font-bebas text-2xl text-foreground uppercase tracking-wide">{f.name}</h3>
                  <span className="font-mono-tactical text-[10px] text-primary block mt-1 mb-4 uppercase">{f.role}</span>
                  <p className="text-muted-foreground text-[13px] font-light leading-relaxed mb-6 flex-1">{f.desc}</p>
                  <div className="border-t border-white/5 pt-4 mt-auto italic text-xs text-foreground/70">"{f.quote.replace(/«|»|"/g, '')}"</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

{/* ═══ AID GALLERY ═══ */}
      <section 
        className="py-20 bg-background border-b border-border relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="mb-12">
              <span className="font-mono-tactical text-[10px] text-primary tracking-[0.4em] uppercase block mb-3">// {t('НАПРЯМКИ ДОПОМОГИ', 'AREAS OF ASSISTANCE')}</span>
              <h2 className="font-bebas text-[clamp(40px,8vw,64px)] leading-[1] uppercase">
                <span className="text-foreground">{t('БІЛЬШЕ ', 'MORE ')}</span>
                <span className="text-primary">{t('НІЖ ПРОСТО АВТО', 'THAN JUST CARS')}</span>
              </h2>
            </div>
          </ScrollReveal>

          {/* СІТКА З ГАЛЕРЕЄЮ ТА КАТЕГОРІЯМИ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
            <div className="lg:col-span-7 relative h-[450px] md:h-[650px] overflow-hidden border border-white/10 group">
              <AnimatePresence mode="wait">
                {categories.map((cat) => cat.id === activeTab && (
                  <motion.div key={cat.id} className="absolute inset-0">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={innerIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        src={cat.images[innerIndex]}
                        width={1200}
                        height={650}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center saturate-[0.58] brightness-[0.92]"
                      />
                    </AnimatePresence>
                    

                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={prevImg} aria-label={t('Попереднє фото', 'Previous photo')} className="p-3 bg-black/40 hover:bg-primary/80 backdrop-blur-md border border-white/10 transition-all text-white"><ChevronLeft className="w-6 h-6" /></button>
                      <button onClick={nextImg} aria-label={t('Наступне фото', 'Next photo')} className="p-3 bg-black/40 hover:bg-primary/80 backdrop-blur-md border border-white/10 transition-all text-white"><ChevronRight className="w-6 h-6" /></button>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-x-0 bottom-0 p-8 z-10">
                      <div className="max-w-xl">
                        <span className="font-bebas text-5xl text-white opacity-20 block mb-2 leading-none">{cat.id}</span>
                        <h3 className="font-bebas text-2xl sm:text-4xl md:text-5xl text-white mb-4 uppercase tracking-wide">{cat.title}</h3>
                        <div className="flex flex-wrap gap-2">
                          {cat.details.map((detail, idx) => (
                            <span key={idx} className="font-mono-tactical text-[10px] text-primary border border-primary/40 px-3 py-1 uppercase bg-primary/5">+ {detail}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2">
              {categories.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setProgress(0); }}
                  className={`text-left p-6 transition-all duration-500 border-l-2 relative overflow-hidden ${
                    activeTab === tab.id ? 'border-primary bg-primary/5 translate-x-2' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className={`font-mono-tactical text-[11px] ${activeTab === tab.id ? 'text-primary' : 'text-muted-foreground'}`}>{tab.id} //</span>
                      <span className={`font-bebas text-lg md:text-2xl uppercase transition-colors ${activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground'}`}>{tab.label}</span>
                    </div>
                    <span className={`font-bebas text-xl ${activeTab === tab.id ? 'text-primary' : 'text-muted-foreground/30'}`}>{tab.stat}</span>
                  </div>
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 h-[2px] bg-primary/10 w-full">
                      <motion.div className="h-full bg-primary" initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ЦЕНТРАЛЬНА КНОПКА (ЯК НА СКРІНШОТІ) */}
          <ScrollReveal>
      {/* Кнопка внизу */}
    <div className="mt-16 text-center">
<a 
  href="https://www.facebook.com/ZoryaPeremogi23" 
  target="_blank" 
  rel="noopener noreferrer" 
  className="
    w-auto max-w-[220px] mx-auto
    border border-border py-3 px-4
    flex items-center justify-center gap-2 
    text-muted-foreground 
    hover:text-[#1877F2] 
    hover:border-[#1877F2]/50 
    transition-all group
  "
>
  <Facebook size={16} />
  <span className="font-mono-tactical text-[10px] uppercase">
    {t('БІЛЬШЕ ФОТО У FACEBOOK', 'VIEW MORE ON FACEBOOK')}
  </span>
</a>
    </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ VOLUNTEER NETWORK MAP ═══ */}
      <section className="py-16 border-b border-border bg-card/10 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <span className="font-mono-tactical text-[9px] text-primary tracking-[0.3em] uppercase block mb-2">// {t('ГЛОБАЛЬНА ЛОГІСТИКА', 'GLOBAL LOGISTICS')}</span>
            <h2 className="font-bebas text-[clamp(32px,6vw,52px)] leading-none mb-10 uppercase">
              <span className="text-foreground">{t('3 КРАЇНИ. ', '3 COUNTRIES. ')}</span>
              <span className="text-primary">{t('ОДНА МІСІЯ.', 'ONE MISSION.')}</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { code: 'UA', country: t('УКРАЇНА', 'UKRAINE'), role: t('Координація та передача на фронт', 'Coordination & delivery'), img: '/ukraine.webp' },
              { code: 'DE', country: t('НІМЕЧЧИНА', 'GERMANY'), role: t('Технічний підбір та медицина', 'Sourcing & medical'), img: '/germany.webp' },
              { code: 'GB', country: t('ВЕЛИКОБРИТАНІЯ', 'UK'), role: t('Логістика пікапів 4×4', 'Logistics of 4x4s'), img: '/uk.webp' },
            ].map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group relative border border-white/5 bg-secondary/5 p-2">
                  <div className="relative h-[220px] overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)' }}>
                    <img src={v.img} alt={v.country} width={400} height={220} loading="lazy" decoding="async" className="w-full h-full object-cover saturate-[0.58] brightness-[0.92] group-hover:saturate-100 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 font-bebas text-6xl text-white/10">{v.code}</span>
                    <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(var(--primary-rgb),0.8)]" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bebas text-2xl text-foreground uppercase group-hover:text-primary transition-colors">{v.country}</h3>
                    <p className="font-mono-tactical text-[10px] text-muted-foreground uppercase mt-1 border-l border-primary/30 pl-3">{v.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

{/* ═══ UNITS LIST ═══ */}
<section className="py-20 border-b border-border bg-card/5">
  <div className="container mx-auto px-4 text-center">
    <ScrollReveal>
      <span className="font-mono-tactical text-[10px] text-muted-foreground tracking-[0.3em] uppercase block mb-4">
        // {t('ПРЯМІ ПЕРЕДАЧІ', 'DIRECT DELIVERIES')}
      </span>
      <h2 className="font-bebas text-[clamp(32px,7vw,56px)] leading-none mb-12 uppercase">
        <span className="text-foreground">
          {t('ПІДРОЗДІЛИ ЯКИМ ', 'UNITS WE ')}
        </span>
        <span className="text-primary">
          {t('ДОПОМОГЛИ', 'HELPED')}
        </span>
      </h2>
    </ScrollReveal>

    <div className="flex flex-wrap gap-2 justify-center max-w-5xl mx-auto">
      {units.map((unit, i) => (
        <span
          key={i}
          className="font-mono-tactical text-[9px] md:text-[11px] text-muted-foreground border border-white/10 px-3 py-1.5 uppercase hover:border-primary/50 transition-colors"
        >
          {unit}
        </span>
      ))}
    </div>

  </div>
</section>

      {/* ═══ VERIFICATION ═══ */}
      <section className="py-20 bg-background relative overflow-hidden border-b border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <span className="font-mono-tactical text-[10px] text-primary tracking-[0.4em] uppercase block mb-6">// {t('ВЕРІФІКАЦІЯ', 'VERIFICATION')}</span>
            <h2 className="font-bebas text-[clamp(40px,8vw,64px)] leading-[1] mb-12 uppercase">
              <span className="text-foreground">{t('ПЕРЕВІРЕНО НА ', 'VERIFIED AT THE ')}</span>
              <span className="text-primary">{t('НАЙВИЩОМУ РІВНІ', 'HIGHEST LEVEL')}</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: t('ВАЛЕРІЙ ЗАЛУЖНИЙ', 'VALERII ZALUZHNYI'), rank: t('Генерал', 'General'), desc: t('Підписав прапор фонду — як особиста подяка за кожне авто на фронті.',
  'Signed the foundation\'s flag — a personal thank you for every vehicle sent to the front.'), img: '/flag2.webp' },
              { name: t('ОЛЕКСАНДР СИРСЬКИЙ', 'OLEKSANDR SYRSKYI'), rank: t('Головнокомандувач', 'Commander-in-Chief'), desc: t('Прапор підписано особисто після перевірки прозорості звітності.', 'Flag signed personally after checking transparency of reporting.'), img: '/flag1.webp' },
              { name: t('БОЙОВІ ПІДРОЗДІЛИ', 'COMBAT UNITS'), rank: t('Довіра передової', 'Frontline Trust'), desc: t('Десятки прапорів з підписами від бійців, які використовують нашу допомогу щодня.', 'Dozens of signed flags from soldiers who use our aid every day.'), img: '/flags.webp' }
            ].map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.2}>
                <div className="tactical-card group bg-secondary/10 border border-white/10 hover:border-primary/30 p-6 flex flex-col h-full relative overflow-hidden transition-colors duration-500">
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  <div className="aspect-[16/10] overflow-hidden mb-6 relative border border-white/5">
                    <img src={v.img} alt={v.name} width={800} height={500} loading="lazy" decoding="async" className="w-full h-full object-cover saturate-[0.58] brightness-[0.92] group-hover:saturate-100 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>
                  <h3 className="font-bebas text-2xl text-foreground mb-1 uppercase tracking-tight">{v.name}</h3>
                  <p className="font-mono-tactical text-[10px] text-primary mb-4 uppercase tracking-[0.2em]">{v.rank}</p>
                  <p className="text-muted-foreground text-[12px] uppercase leading-relaxed mt-auto border-l border-white/10 pl-3">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <ScrollReveal>
            <h2 className="font-bebas text-[clamp(32px,7vw,56px)] leading-[1] mb-6 uppercase ">
              <span className="text-foreground block">{t('СТАНЬТЕ ЧАСТИНОЮ', 'BECOME PART OF')}</span>
              <span className="text-primary block">{t('ПЕРЕМОГИ', 'VICTORY')}</span>
            </h2>
            <button onClick={openDonate} className="btn-unified">
              {t('ЗАДОНАТИТИ →', 'DONATE NOW →')}
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default About;