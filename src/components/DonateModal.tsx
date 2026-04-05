import { useState, useEffect } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/contexts/LanguageContext';
import { bankData } from '@/components/CopyIBAN';

interface DonateModalProps {
  open: boolean;
  onClose: () => void;
}

// Компонент рядка: якщо значення (value) порожнє, він просто не покажеться
const CopyRow = ({ label, value }: { label: string; value?: string }) => {
  const [copied, setCopied] = useState(false);
  if (!value) return null; // Це виправляє "порожні місця"

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center justify-between gap-2 py-1.5 border-b border-white/5 last:border-0">
      <span className="font-mono-tactical text-[10px] text-muted-foreground uppercase">
        {label}: <span className="text-foreground ml-1">{value}</span>
      </span>
      <button onClick={handleCopy} className="shrink-0 text-muted-foreground hover:text-primary transition-colors p-1">
        {copied ? <Check size={12} className="text-primary" /> : <Copy size={12} />}
      </button>
    </div>
  );
};

const DonateModal = ({ open, onClose }: DonateModalProps) => {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState(0);
  const [copiedIban, setCopiedIban] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const active = bankData[activeTab];

  const handleCopyIban = () => {
    if (!active) return;
    navigator.clipboard.writeText(active.iban.replace(/\s/g, ''));
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 2000);
  };

  if (!active) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xl" onClick={onClose} />

          <motion.div
            className="relative w-full max-w-[500px] bg-card border border-border corner-brackets p-6 sm:p-8 z-10"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
              <X size={20} />
            </button>

            <span className="font-mono-tactical text-[10px] text-primary block mb-1 uppercase tracking-widest">
              // {t('Оберіть валюту', 'Select currency')}
            </span>
            <h2 className="font-bebas text-[42px] text-foreground leading-none mb-6">
              {t('ЗАДОНАТИТИ', 'DONATE')}
            </h2>

            {/* Валюти (Tabs) */}
            <div className="grid grid-cols-4 gap-1 mb-6">
              {bankData.map((b, i) => (
                <button
                  key={b.currency}
                  onClick={() => { setActiveTab(i); setCopiedIban(false); }}
                  className={`font-mono-tactical text-[11px] py-2.5 border transition-all ${
                    i === activeTab
                      ? 'bg-primary text-primary-foreground border-primary font-bold'
                      : 'border-border text-muted-foreground hover:border-primary/50'
                  }`}
                >
                  {b.currency}
                </button>
              ))}
            </div>

            {/* IBAN */}
            <div className="mb-4">
              <div className="bg-muted/20 p-4 border border-dashed border-border mb-3">
                <p className="font-mono-tactical text-[14px] text-foreground text-center break-all">
                  {active.iban}
                </p>
              </div>
              <button
                onClick={handleCopyIban}
                className={`w-full font-mono-tactical text-[12px] py-3 transition-all ${
                  copiedIban ? 'bg-green-500/20 text-green-500 border border-green-500' : 'bg-primary text-primary-foreground'
                }`}
              >
                {copiedIban ? t('✓ СКОПІЙОВАНО!', '✓ COPIED!') : t('КОПІЮВАТИ IBAN', 'COPY IBAN')}
              </button>
            </div>

            <div className="border-t border-border/30 my-6" />

            {/* Секція реквізитів */}
            <div className="space-y-0.5">
              <span className="font-mono-tactical text-[9px] text-primary block mb-3 uppercase tracking-tighter">
                // {active.currency === 'UAH' ? t('Реквізити', 'Details') : 'International Details'}
              </span>

              {/* Універсальні рядки: виведуть дані тільки якщо вони є в bankData */}
              <CopyRow label={t('ОТРИМУВАЧ', 'RECIPIENT')} value={active.currency === 'UAH' ? "БФ ЗОРЯ ПЕРЕМОГИ" : "CF VICTORY STAR"} />
              
              {/* Тут логіка: якщо UAH - пишемо ЄДРПОУ, якщо інше - SWIFT (якщо він є в даних) */}
              {active.currency === 'UAH' ? (
                <CopyRow label="ЄДРПОУ" value="45193047" />
              ) : (
                // @ts-ignore (якщо ти не додав swift в інтерфейс)
                <CopyRow label="SWIFT" value={active.swift || "PBANUA2X"} />
              )}

              <CopyRow label={t('БАНК', 'BANK')} value={active.currency === 'UAH' ? "АТ КБ ПРИВАТБАНК" : "JSC CB PRIVATBANK"} />
              <CopyRow label={t('ПРИЗНАЧЕННЯ', 'PURPOSE')} value={active.currency === 'UAH' ? "Благодійна допомога" : "Charitable assistance"} />
              
              {/* Додаткові поля, які ми раніше прибрали, тепер не будуть створювати порожні рядки */}
              {/* @ts-ignore */}
              <CopyRow label="RECIPIENT ADDR" value={active.recipientAddr} />
              {/* @ts-ignore */}
              <CopyRow label="BANK ADDR" value={active.bankAddr} />
            </div>

            <div className="border-t border-border/30 my-6" />

            <p className="font-mono-tactical text-[9px] text-muted-foreground italic mb-6 opacity-60">
              {t(
                'Після переказу ви отримаєте фотозвіт про передачу авто',
                'After the transfer you will receive a photo report'
              )}
            </p>

            <div className="flex gap-2">
              <a href="https://t.me/yourlink" target="_blank" className="flex-1 text-center font-mono-tactical text-[10px] border border-border py-2 hover:bg-white/5 transition-colors uppercase">Telegram</a>
              <a href="https://wa.me/380662873843" target="_blank" className="flex-1 text-center font-mono-tactical text-[10px] border border-border py-2 hover:bg-white/5 transition-colors uppercase">WhatsApp</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DonateModal;