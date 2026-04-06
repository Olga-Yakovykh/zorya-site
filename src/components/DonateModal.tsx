import { useState, useEffect } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/contexts/LanguageContext';
import { bankData } from '@/components/CopyIBAN';

interface DonateModalProps {
  open: boolean;
  onClose: () => void;
}

const CopyRow = ({ label, value }: { label: string; value?: string }) => {
  const [copied, setCopied] = useState(false);
  if (!value) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-start justify-between gap-3 py-2 border-b border-white/5 last:border-0">
      <div className="min-w-0">
        <p className="font-mono-tactical text-[9px] text-muted-foreground uppercase tracking-widest mb-0.5">{label}</p>
        <p className="font-mono-tactical text-[11px] text-foreground break-all">{value}</p>
      </div>
      <button onClick={handleCopy} className="shrink-0 mt-3 text-muted-foreground hover:text-primary transition-colors p-1">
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

  const isUah = active.currency === 'UAH';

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
            className="relative w-full max-w-[480px] bg-background border border-border z-10 overflow-y-auto max-h-[90vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-border">
              <div>
                <p className="font-mono-tactical text-[9px] text-primary tracking-widest uppercase mb-1">
                  // {t('РЕКВІЗИТИ ДЛЯ ПЕРЕКАЗУ', 'BANK DETAILS')}
                </p>
                <h2 className="font-bebas text-[36px] text-foreground leading-none">
                  {t('ЗАДОНАТИТИ', 'DONATE')}
                </h2>
              </div>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors mt-1">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Валюти */}
              <div className="grid grid-cols-4 gap-1">
                {bankData.map((b, i) => (
                  <button
                    key={b.currency}
                    onClick={() => { setActiveTab(i); setCopiedIban(false); }}
                    className={`font-mono-tactical text-[11px] py-2.5 border transition-all uppercase ${
                      i === activeTab
                        ? 'bg-primary text-black border-primary'
                        : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
                    }`}
                  >
                    {b.flag} {b.currency}
                  </button>
                ))}
              </div>

              {/* IBAN */}
              <div className="bg-secondary/20 border border-white/10 p-4">
                <p className="font-mono-tactical text-[9px] text-muted-foreground uppercase tracking-widest mb-2">IBAN</p>
                <p className="font-mono-tactical text-[13px] text-foreground break-all text-center mb-3">
                  {active.iban}
                </p>
                <button
                  onClick={handleCopyIban}
                  className={`btn-unified w-full transition-all ${copiedIban ? 'opacity-60' : ''}`}
                >
                  {copiedIban
                    ? t('✓ СКОПІЙОВАНО', '✓ COPIED')
                    : t('КОПІЮВАТИ IBAN →', 'COPY IBAN →')}
                </button>
              </div>

              {/* Реквізити */}
              <div>
                <p className="font-mono-tactical text-[9px] text-primary uppercase tracking-widest mb-3">
                  // {isUah ? t('РЕКВІЗИТИ', 'DETAILS') : t('МІЖНАРОДНІ РЕКВІЗИТИ', 'INTERNATIONAL DETAILS')}
                </p>
                <div className="border border-white/5 bg-secondary/10 px-4">
                  <CopyRow label={t('ОТРИМУВАЧ', 'RECIPIENT')} value={active.recipient} />
                  {isUah
                    ? <CopyRow label="ЄДРПОУ" value="45193047" />
                    : <CopyRow label="SWIFT" value={active.swift} />
                  }
                  <CopyRow label={t('БАНК', 'BANK')} value={active.bankName} />
                  {active.bankAddr && <CopyRow label={t('АДРЕСА БАНКУ', 'BANK ADDRESS')} value={active.bankAddr} />}
                  {active.recipientAddr && <CopyRow label={t('АДРЕСА ОТРИМУВАЧА', 'RECIPIENT ADDRESS')} value={active.recipientAddr} />}
                  {active.corrBank && <CopyRow label={t('БАНК-КОРЕСПОНДЕНТ', 'CORRESPONDENT BANK')} value={active.corrBank} />}
                  {active.corrSwift && <CopyRow label="CORR. SWIFT" value={active.corrSwift} />}
                  {active.corrAcc && <CopyRow label={t('РАХУНОК КОРЕСПОНДЕНТА', 'CORR. ACCOUNT')} value={active.corrAcc} />}
                  <CopyRow label={t('ПРИЗНАЧЕННЯ', 'PURPOSE')} value={active.purpose} />
                </div>
              </div>

              {/* Контакти */}
              <div className="border-t border-border/30 pt-4">
                <p className="font-mono-tactical text-[9px] text-muted-foreground uppercase tracking-widest mb-3">
                  // {t('ЗВ\'ЯЖІТЬСЯ З НАМИ', 'CONTACT US')}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://t.me/+380662873843"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-unified text-center"
                  >
                    Telegram →
                  </a>
                  <a
                    href="https://wa.me/380662873843"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-unified text-center"
                  >
                    WhatsApp →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DonateModal;
