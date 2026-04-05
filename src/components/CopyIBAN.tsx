import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';

export interface BankAccount {
  currency: string;
  iban: string;
  flag: string;
  recipient?: string;
  recipientAddr?: string;
  bankName?: string;
  swift?: string;
  bankAddr?: string;
  corrBank?: string;
  corrSwift?: string;
  corrAcc?: string;
  purpose?: string;
}

export const bankData: BankAccount[] = [
  { 
    currency: 'UAH', 
    iban: 'UA773052990000026000004929522', 
    flag: '🇺🇦',
    recipient: 'БФ ЗОРЯ ПЕРЕМОГИ',
    bankName: 'АТ КБ «ПРИВАТБАНК»',
    purpose: 'Надання благодійної допомоги'
  },
  { 
    currency: 'USD', 
    iban: 'UA023052990000026006044922798', 
    flag: '🇺🇸',
    recipient: 'CHARITY FOUNDATION VICTORY STAR',
    recipientAddr: '6/3 PIROGOVSKA STR., ODESA, 65044, UKRAINE',
    bankName: 'JSC CB "PRIVATBANK"',
    swift: 'PBANUA2X',
    bankAddr: '1D HRUSHEVSKOHO STR., KYIV, 01001, UKRAINE',
    corrBank: 'JP Morgan Chase Bank, New York, USA',
    corrSwift: 'CHASUS33',
    corrAcc: '001-1-000080',
    purpose: 'Charitable assistance'
  },
  { 
    currency: 'EUR', 
    iban: 'UA813052990000026000004922660', 
    flag: '🇪🇺',
    recipient: 'CHARITY FOUNDATION VICTORY STAR',
    recipientAddr: '6/3 PIROGOVSKA STR., ODESA, 65044, UKRAINE',
    bankName: 'JSC CB "PRIVATBANK"',
    swift: 'PBANUA2X',
    bankAddr: '1D HRUSHEVSKOHO STR., KYIV, 01001, UKRAINE',
    purpose: 'Charitable assistance'
  },
  { 
    currency: 'GBP', 
    iban: 'UA403052990000026007014916391', 
    flag: '🇬🇧',
    recipient: 'CHARITY FOUNDATION VICTORY STAR',
    recipientAddr: '6/3 PIROGOVSKA STR., ODESA, 65044, UKRAINE',
    bankName: 'JSC CB "PRIVATBANK"',
    swift: 'PBANUA2X',
    bankAddr: '1D HRUSHEVSKOHO STR., KYIV, 01001, UKRAINE',
    corrBank: 'J P Morgan Chase Bank, Bournemouth, UK',
    corrSwift: 'CHASGB2L',
    corrAcc: '24549501 SORT CODE 609242',
    purpose: 'Charitable assistance'
  },
];

// Компонент для маленьких карток IBAN (якщо використовується на сайті)
const CopyIBAN = ({ currency, iban, flag }: { currency: string, iban: string, flag?: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(iban.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2 border-b border-border pb-2">
      <span className="font-mono-tactical text-[10px] text-primary shrink-0 w-8">{currency}</span>
      <span className="font-mono-tactical text-[13px] text-foreground flex-1 break-all">{iban}</span>
      <button onClick={handleCopy} className="shrink-0 text-muted-foreground hover:text-primary">
        {copied ? <Check size={12} className="text-primary" /> : <Copy size={12} />}
      </button>
    </div>
  );
};

export default CopyIBAN;