import { useState } from 'react';
import { useLang } from '@/contexts/LanguageContext';
import { useDonateModal } from '@/contexts/DonateModalContext';
import ScrollReveal from '@/components/ScrollReveal';
import { bankData } from '@/components/CopyIBAN';
import { Copy, Check, ExternalLink, Phone, MessageSquare, Send, Instagram, Facebook } from 'lucide-react';

/* ── tiny helpers ── */
const CopyBtn = ({ value, label }: { value: string; label?: string }) => {
  const [ok, setOk] = useState(false);
  const { t } = useLang();
  const copy = () => { navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 2000); };
  
  if (label) {
    return (
      <button onClick={copy}
        className={`w-full font-mono-tactical text-[11px] px-4 py-3 transition-all duration-200 border uppercase tracking-widest ${ok ? 'bg-primary/20 text-primary border-primary' : 'bg-primary text-black hover:brightness-110 border-primary'}`}>
        {ok ? t('✓ СКОПІЙОВАНО!', '✓ COPIED!') : label}
      </button>
    );
  }
  return (
    <button onClick={copy} className="shrink-0 text-muted-foreground hover:text-primary transition-colors p-1">
      {ok ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
    </button>
  );
};

const InfoRow = ({ label, value, copyable }: { label: string; value: string; copyable?: boolean }) => (
  <div className="flex items-center justify-between gap-2 py-2 border-b border-border/50 last:border-0">
    <div>
      <span className="font-mono-tactical text-[8px] text-muted-foreground block uppercase">{label}</span>
      <span className="font-mono-tactical text-[11px] text-foreground">{value}</span>
    </div>
    {copyable && <CopyBtn value={value} />}
  </div>
);

const inputCls = "w-full bg-[hsl(80_20%_2%)] border border-border px-4 py-3 text-foreground text-sm font-body font-light focus:border-primary focus:outline-none transition-colors placeholder:text-muted-foreground/30";

const Contacts = () => {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState(0);
  const [ibanCopied, setIbanCopied] = useState(false);
  
  const active = bankData[activeTab];
  
  const copyIban = () => { 
    navigator.clipboard.writeText(active.iban.replace(/\s/g, '')); 
    setIbanCopied(true); 
    setTimeout(() => setIbanCopied(false), 2000); 
  };

  const [reqForm, setReqForm] = useState({ unit: '', contact: '', needs: '' });
  const [msgForm, setMsgForm] = useState({ name: '', email: '', message: '' });

  return (
    <div className="pt-14 bg-background">

      {/* ═══ HERO HEADER ═══ */}
      <section className="py-14 grid-overlay border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <span className="font-mono-tactical text-[9px] text-muted-foreground mb-2 block tracking-widest">
              {t('ГОЛОВНА', 'HOME')} / <span className="text-primary">{t('КОНТАКТИ', 'CONTACTS')}</span>
            </span>
            <h1 className="font-bebas text-[clamp(44px,10vw,80px)] leading-[0.85] mb-3">
              <span className="text-foreground">{t("ЗВ'ЯЗОК ", 'GET IN ')}</span>
              <span className="text-primary">{t('З НАМИ', 'TOUCH')}</span>
            </h1>
            <p className="text-muted-foreground text-sm font-light max-w-md mx-auto">
              {t(
                'Задонатити, запросити авто для підрозділу або обговорити співпрацю',
                'Donate, request a vehicle for your unit, or discuss partnership'
              )}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ SECTION 1: DONATE ═══ */}
      <section id="donate" className="py-16 border-b border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono-tactical text-[10px] text-primary tracking-[0.2em]">01 //</span>
              <h2 className="font-bebas text-[clamp(28px,5vw,42px)] leading-[0.9]">
                <span className="text-foreground">{t('ПІДТРИМАТИ ', 'SUPPORT ')}</span>
                <span className="text-primary">{t('ФОНД', 'FOUNDATION')}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
            <ScrollReveal>
              <div className="border border-border bg-card p-6 sm:p-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/30" />

                <span className="font-mono-tactical text-[9px] text-primary block mb-6 tracking-widest">// {t('ОБЕРІТЬ ВАЛЮТУ РЕКВІЗИТІВ', 'SELECT CURRENCY')}</span>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
                  {bankData.map((b, i) => (
                    <button key={b.currency}
                      onClick={() => { setActiveTab(i); setIbanCopied(false); }}
                      className={`font-mono-tactical text-[11px] py-3 tracking-widest transition-all duration-300 border ${i === activeTab
                        ? 'bg-primary text-black border-primary shadow-[0_0_15px_rgba(184,212,46,0.2)]'
                        : 'bg-transparent border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}>
                      {b.currency}
                    </button>
                  ))}
                </div>

                <div className="space-y-6">
                  <div className="bg-[hsl(80_20%_1%)] border border-border p-5 relative group">
                    <span className="font-mono-tactical text-[8px] text-primary/60 block mb-2 tracking-widest uppercase">IBAN ({active.currency})</span>
                    <p className="font-mono-tactical text-[14px] sm:text-[18px] text-foreground leading-none break-all tracking-wider mb-2">
                      {active.iban}
                    </p>
                    <div className="absolute top-4 right-4">
                       <CopyBtn value={active.iban.replace(/\s/g, '')} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 pt-4 border-t border-border/50">
                    <InfoRow label={t('ОТРИМУВАЧ', 'RECIPIENT')} value="БФ ЗОРЯ ПЕРЕМОГИ" copyable />
                    <InfoRow label={t('ЄДРПОУ', 'EDRPOU')} value="45193047" copyable />
                    <InfoRow label={t('БАНК', 'BANK')} value="АТ КБ «ПРИВАТБАНК»" />
                    <InfoRow label={t('ПРИЗНАЧЕННЯ', 'PURPOSE')} value={t('БЛАГОДІЙНА ДОПОМОГА', 'CHARITY')} copyable />
                  </div>

                  <button onClick={copyIban}
                    className={`w-full font-mono-tactical text-[11px] py-4 mt-4 tracking-[0.15em] transition-all duration-500 uppercase ${ibanCopied
                      ? 'bg-primary/10 text-primary border border-primary'
                      : 'bg-primary text-black hover:shadow-[0_0_25px_rgba(184,212,46,0.3)]'
                    }`}>
                    {ibanCopied ? t('✓ СКОПІЙОВАНО', '✓ COPIED') : t('КОПІЮВАТИ УСІ РЕКВІЗИТИ', 'COPY ALL DETAILS')}
                  </button>
                </div>
              </div>
            </ScrollReveal>

<div className="space-y-6">
  {/* Контакти з покращеним UX */}
  <ScrollReveal delay={0.1}>
    <div className="border border-border bg-card p-6 border-l-[3px] border-l-primary">
      <span className="font-mono-tactical text-[9px] text-primary block mb-5 uppercase tracking-widest">// {t('ШВИДКИЙ ЗВ\'ЯЗОК', 'QUICK CONTACT')}</span>
      <div className="space-y-3">
        {/* Прямий дзвінок */}
        <a href="tel:+380662873843" className="flex items-center gap-4 p-3 border border-border bg-background/40 hover:border-primary transition-all group">
          <div className="w-10 h-10 bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:text-black transition-colors">
            <Phone size={18} />
          </div>
          <div>
            <span className="font-mono-tactical text-[12px] text-foreground block">+380 66 287 3843</span>
            <span className="text-[9px] text-muted-foreground uppercase">{t('Дзвінок', 'Call now')}</span>
          </div>
        </a>

        {/* Месенджери */}
        <div className="grid grid-cols-2 gap-2">
          <a href="https://wa.me/380662873843" target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-3 border border-border hover:border-green-500/50 hover:bg-green-500/5 transition-all group">
            <MessageSquare size={14} className="text-muted-foreground group-hover:text-green-500" />
            <span className="font-mono-tactical text-[10px] uppercase">WhatsApp</span>
          </a>
          <a href="https://t.me/+380662873843" target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-3 border border-border hover:border-blue-400/50 hover:bg-blue-400/5 transition-all group">
            <Send size={14} className="text-muted-foreground group-hover:text-blue-400" />
            <span className="font-mono-tactical text-[10px] uppercase">Telegram</span>
          </a>
        </div>
        
        {/* Facebook (на всю ширину, замість видаленого інстаграму) */}
        <a href="https://facebook.com/your_page" target="_blank" rel="noopener noreferrer" 
           className="w-full border border-border py-3 flex items-center justify-center gap-2 text-muted-foreground hover:text-[#1877F2] hover:border-[#1877F2]/50 transition-all group">
          <Facebook size={16} />
          <span className="font-mono-tactical text-[10px] uppercase">Facebook Page</span>
        </a>
      </div>
    </div>
  </ScrollReveal>

  {/* Блок безпеки */}
  <ScrollReveal delay={0.15}>
    <div className="border border-border bg-card p-6">
      <span className="font-mono-tactical text-[9px] text-primary block mb-3 uppercase tracking-widest">// {t('БЕЗПЕКА', 'SECURITY')}</span>
      <p className="text-muted-foreground text-[11px] font-light leading-relaxed mb-4">
        {t('Офіційно зареєстрований благодійний фонд. Кожен внесок іде на закупівлю та логістику авто для фронту.', 'Officially registered foundation. Every donation goes to vehicle sourcing and logistics.')}
      </p>
      <a href="https://usr.minjust.gov.ua" target="_blank" rel="noopener noreferrer"
        className="font-mono-tactical text-[9px] text-primary hover:underline inline-flex items-center gap-1.5 uppercase">
        {t('Перевірити ЄДР', 'Verify EDR')} <ExternalLink size={10} />
      </a>
    </div>
  </ScrollReveal>
</div>
          </div>
        </div>
      </section>

      {/* ═══ SECTION 2: UAF REQUEST ═══ */}
      <section id="request" className="py-16 border-b border-border grid-overlay">
        <div className="container mx-auto px-4 max-w-5xl"> 
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono-tactical text-[10px] text-primary tracking-[0.2em]">02 //</span>
              <h2 className="font-bebas text-[clamp(28px,5vw,42px)] leading-[0.9]">
                <span className="text-foreground">{t('ЗАПИТ ', 'REQUEST ')}</span>
                <span className="text-primary">{t('АВТО ДЛЯ ПІДРОЗДІЛУ', 'VEHICLE FOR UNIT')}</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_400px] gap-8">
              <div className="border border-border bg-card p-6 sm:p-10 relative h-fit">
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/30" />

                <span className="font-mono-tactical text-[9px] text-primary block mb-5 tracking-widest">// {t('ФОРМА ЗАЯВКИ', 'REQUEST FORM')}</span>

                <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                  <div>
                    <label className="font-mono-tactical text-[8px] text-muted-foreground block mb-1.5 uppercase">{t('ПІДРОЗДІЛ / БРИГАДА', 'UNIT / BRIGADE')} *</label>
                    <input type="text" value={reqForm.unit} maxLength={100}
                      onChange={e => setReqForm({ ...reqForm, unit: e.target.value })}
                      placeholder={t('Напр.: 35-та ОБрМП', 'E.g.: 35th Marine Brigade')}
                      className={inputCls} />
                  </div>
                  <div>
                    <label className="font-mono-tactical text-[8px] text-muted-foreground block mb-1.5 uppercase">{t('КОНТАКТ (ТЕЛЕФОН АБО TELEGRAM)', 'CONTACT (PHONE OR TELEGRAM)')} *</label>
                    <input type="text" value={reqForm.contact} maxLength={100}
                      onChange={e => setReqForm({ ...reqForm, contact: e.target.value })}
                      placeholder={t('+380... або @telegram', '+380... or @telegram')}
                      className={inputCls} />
                  </div>
                  <div>
                    <label className="font-mono-tactical text-[8px] text-muted-foreground block mb-1.5 uppercase">{t('ЩО ПОТРІБНО', 'WHAT IS NEEDED')} *</label>
                    <textarea rows={4} value={reqForm.needs} maxLength={500}
                      onChange={e => setReqForm({ ...reqForm, needs: e.target.value })}
                      placeholder={t('Тип авто, кількість, напрямок...', 'Vehicle type, quantity, direction...')}
                      className={`${inputCls} resize-none`} />
                  </div>
                  <button type="submit"
                    className="relative overflow-hidden w-full font-mono-tactical text-[11px] tracking-[.08em] px-6 py-4 bg-primary text-black border border-primary transition-all duration-300 group hover:shadow-[0_0_30px_rgba(184,212,46,0.35)] active:scale-[0.97]"
                  >
                    <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                    <span className="relative z-10">{t('НАДІСЛАТИ ЗАЯВКУ', 'SUBMIT REQUEST')}</span>
                  </button>
                </form>
              </div>

              <div className="space-y-6">
                <div className="border border-border bg-card p-6 border-l-[3px] border-l-primary">
                  <span className="font-mono-tactical text-[9px] text-primary block mb-3 uppercase tracking-widest">// {t('ВАЖЛИВО', 'IMPORTANT')}</span>
                  <p className="text-muted-foreground text-xs md:text-sm font-light leading-relaxed">
                    {t('Ми розглядаємо кожну заявку індивідуально. Пріоритет — підрозділи на активних напрямках.', 'We review every request individually. Priority goes to units on active directions.')}
                  </p>
                </div>

                <div className="border border-border bg-card p-6">
                  <span className="font-mono-tactical text-[9px] text-primary block mb-4 uppercase tracking-widest">// {t('МИ ДОПОМОГЛИ', 'WE HELPED')}</span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      '167-ма ОБТрО ЗСУ', '28-ма ОМБр', '37-ма ОБМП', 'НГУ «СПАРТАН»', 
                      'БРАГ 28-ої ОМБр', 'ДПСУ', '36-та ОБМП', '35-та ОБМП', 
                      'Полк імені Кастуся Калиновського', 'НГУ «АЗОВ»', 
                      '12-та Бригада армійської авіації', '23-тя ОМБр', '47-ма ОМБр', 
                      '36-та ОБрМП', '32-га ОАБр', '35-та ОБрМП', '1-й ОПВЗ', 
                      '79-та ОДШБр', '57-ма ОМПБр', '3-тя БрОП «Спартан»', 
                      'Спецпідрозділ «Тимур» ГУР МОУ', '39-та ОББПС (19 АК)', 
                      '137-ма ОБ МП'
                    ].map(u => (
                      <span key={u} className="font-mono-tactical text-[9px] text-foreground/70 border border-border px-2 py-1 uppercase whitespace-nowrap">
                        {u}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ SECTION 3: CONTACT FORM ═══ */}
      <section id="contact" className="py-16 border-b border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono-tactical text-[10px] text-primary tracking-[0.2em]">03 //</span>
              <h2 className="font-bebas text-[clamp(28px,5vw,42px)] leading-[0.9]">
                <span className="text-foreground">{t('НАПИСАТИ ', 'WRITE ')}</span>
                <span className="text-primary">{t('НАМ', 'US')}</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <div className="border border-border bg-card p-6 sm:p-10 relative">
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/30" />
                <span className="font-mono-tactical text-[9px] text-primary block mb-6 tracking-widest">// {t('ПОВІДОМЛЕННЯ', 'MESSAGE')}</span>

                <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono-tactical text-[8px] text-muted-foreground block mb-1.5 uppercase">{t("ІМ'Я", 'NAME')}</label>
                      <input type="text" value={msgForm.name} maxLength={100}
                        onChange={e => setMsgForm({ ...msgForm, name: e.target.value })}
                        className={inputCls} />
                    </div>
                    <div>
                      <label className="font-mono-tactical text-[8px] text-muted-foreground block mb-1.5 uppercase">EMAIL</label>
                      <input type="email" value={msgForm.email} maxLength={255}
                        onChange={e => setMsgForm({ ...msgForm, email: e.target.value })}
                        className={inputCls} />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono-tactical text-[8px] text-muted-foreground block mb-1.5 uppercase">{t('ПОВІДОМЛЕННЯ', 'MESSAGE')}</label>
                    <textarea rows={5} value={msgForm.message} maxLength={1000}
                      onChange={e => setMsgForm({ ...msgForm, message: e.target.value })}
                      className={`${inputCls} resize-none`} />
                  </div>
                  <button type="submit"
                    className="relative overflow-hidden w-full font-mono-tactical text-[11px] tracking-[.08em] px-6 py-4 bg-primary text-black border border-primary transition-all duration-300 group hover:shadow-[0_0_30px_rgba(184,212,46,0.35)] active:scale-[0.97]"
                  >
                    <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                    <span className="relative z-10">{t('НАДІСЛАТИ', 'SEND')}</span>
                  </button>
                </form>
              </div>

              <div className="border border-border overflow-hidden min-h-[400px] grayscale contrast-[1.2] brightness-[0.4] hover:grayscale-0 hover:brightness-100 transition-all duration-700">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d170563.5!2d30.5!3d46.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c631e3b!2sOdesa!5e0!3m2!1sen!2sua!4v1"
                  width="100%" height="100%" style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen loading="lazy" title="Map" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ SECTION 4: OFFICIAL INFO ═══ */}
      <section className="py-12 bg-[hsl(80_20%_1%)]">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <div className="border border-border bg-card p-6 sm:p-10 border-l-[3px] border-l-primary relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/30" />
              <span className="font-mono-tactical text-[9px] text-primary block mb-6 uppercase tracking-widest">// {t('ОФІЦІЙНА РЕЄСТРАЦІЯ', 'OFFICIAL REGISTRATION')}</span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-1">
                <InfoRow label={t('ПОВНА НАЗВА', 'FULL NAME')} value="БФ ЗОРЯ ПЕРЕМОГИ" />
                <InfoRow label="ЄДРПОУ" value="45193047" copyable />
                <InfoRow label={t('СТАТУС', 'STATUS')} value={t('ЗАРЕЄСТРОВАНО · 16.10.2023', 'REGISTERED · 16.10.2023')} />
                <InfoRow label={t('КЕРІВНИК', 'DIRECTOR')} value="Велика Зоя Віталіївна" />
                <InfoRow label={t('АДРЕСА', 'ADDRESS')} value={t('м. Одеса, вул. Пироговська', 'Odesa, Pyrohovska str.')} />
                <InfoRow label={t('ТЕЛЕФОН', 'PHONE')} value="+380662873843" copyable />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
};

export default Contacts;