import { useLang } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const Refund = () => {
  const { t } = useLang();

  return (
    <div className="pt-14 bg-background min-h-screen">
      <Helmet>
        <title>{t('Умови повернення — Зоря Перемоги', 'Refund Policy — Zorya Peremohy')}</title>
        <meta name="description" content={t('Умови обміну та повернення благодійних внесків БФ Зоря Перемоги', 'Refund policy for charitable donations to Zorya Peremohy Foundation')} />
        <meta name="robots" content="noindex" />
      </Helmet>

      {/* Header */}
      <section className="bg-card py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <p className="font-mono-tactical text-[10px] text-primary tracking-widest uppercase mb-2">
            // {t('ЮРИДИЧНА ІНФОРМАЦІЯ', 'LEGAL INFORMATION')}
          </p>
          <h1 className="font-bebas text-[clamp(40px,8vw,72px)] leading-[1]">
            <span className="text-foreground block">{t('УМОВИ ОБМІНУ', 'REFUND &')}</span>
            <span className="text-primary block">{t('ТА ПОВЕРНЕННЯ', 'RETURN POLICY')}</span>
          </h1>
          <p className="font-mono-tactical text-[10px] text-muted-foreground mt-4">
            {t('Дата набрання чинності: квітень 2026', 'Effective date: April 2026')}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl space-y-12">

          {/* 01 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">01 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">
              {t('ЗАГАЛЬНІ ПОЛОЖЕННЯ', 'GENERAL PROVISIONS')}
            </h2>
            <div className="text-muted-foreground text-sm font-light leading-relaxed space-y-3 border-l-2 border-border pl-4">
              <p>
                {t(
                  'Благодійний фонд «Зоря Перемоги» (ЄДРПОУ 45193047, далі — «Фонд») приймає виключно добровільні благодійні внески від фізичних та юридичних осіб на підтримку Збройних Сил України.',
                  'The Charitable Foundation "Zorya Peremohy" (EDRPOU 45193047, hereinafter "Foundation") accepts exclusively voluntary charitable donations from individuals and legal entities in support of the Armed Forces of Ukraine.'
                )}
              </p>
              <p>
                {t(
                  'Усі пожертвування є добровільними та, як правило, не підлягають поверненню, оскільки вони одразу спрямовуються на статутну благодійну діяльність Фонду.',
                  'All donations are voluntary and, as a rule, are non-refundable, as they are immediately directed to the statutory charitable activities of the Foundation.'
                )}
              </p>
            </div>
          </div>

          {/* 02 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">02 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">
              {t('ПІДСТАВИ ДЛЯ ПОВЕРНЕННЯ', 'GROUNDS FOR REFUND')}
            </h2>
            <div className="text-muted-foreground text-sm font-light leading-relaxed space-y-3 border-l-2 border-border pl-4">
              <p>
                {t(
                  'Фонд може розглянути запит на повернення коштів у таких виняткових випадках:',
                  'The Foundation may consider a refund request in the following exceptional cases:'
                )}
              </p>
              <div className="space-y-2 mt-3">
                {[
                  t('Платіж був здійснений помилково (технічна помилка або помилка платника).', 'Payment was made by mistake (technical error or payer error).'),
                  t('Кошти були списані двічі за одну транзакцію.', 'Funds were charged twice for a single transaction.'),
                  t('Сума платежу не відповідає підтвердженій донором сумі.', 'The payment amount does not match the amount confirmed by the donor.'),
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 border border-border/50 p-3 font-mono-tactical text-[10px] text-muted-foreground">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03 */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">03 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">
              {t('ПРОЦЕДУРА ПОВЕРНЕННЯ', 'REFUND PROCEDURE')}
            </h2>
            <div className="text-muted-foreground text-sm font-light leading-relaxed space-y-3 border-l-2 border-border pl-4">
              <p>
                {t(
                  'Для ініціювання повернення необхідно надіслати запит на електронну адресу Фонду не пізніше 14 календарних днів з дати здійснення платежу.',
                  'To initiate a refund, you must send a request to the Foundation\'s email address no later than 14 calendar days from the date of payment.'
                )}
              </p>
              <p>
                {t(
                  'У запиті вкажіть: дату та суму платежу, 4 останні цифри картки, з якої було здійснено платіж, та причину звернення.',
                  'In your request, please indicate: the date and amount of payment, the last 4 digits of the card used, and the reason for the request.'
                )}
              </p>
              <p>
                {t(
                  'Повернення здійснюється виключно на ту саму платіжну картку, з якої надійшов платіж, протягом 14 робочих днів після підтвердження запиту.',
                  'Refunds are made exclusively to the same payment card from which the payment was received, within 14 business days after the request is confirmed.'
                )}
              </p>
            </div>
          </div>

          {/* 04 — Contact */}
          <div>
            <p className="font-mono-tactical text-[9px] text-primary mb-2 tracking-widest">04 //</p>
            <h2 className="font-bebas text-3xl text-foreground mb-4">
              {t('КОНТАКТ ДЛЯ ЗВЕРНЕНЬ', 'CONTACT FOR REQUESTS')}
            </h2>
            <div className="border border-border bg-card p-6 font-mono-tactical text-[10px] space-y-2">
              <p className="text-foreground">
                {t('БЛАГОДІЙНИЙ ФОНД «ЗОРЯ ПЕРЕМОГИ»', 'CHARITABLE FOUNDATION "ZORYA PEREMOHY"')}
              </p>
              <p className="text-muted-foreground">
                ЄДРПОУ / EDRPOU: <span className="text-foreground">45193047</span>
              </p>
              <p className="text-muted-foreground">
                Email:{' '}
                <a href="mailto:zoryaperemogi@gmail.com" className="text-primary hover:underline">
                  zoryaperemogi@gmail.com
                </a>
              </p>
              <p className="text-muted-foreground">
                {t('Телефон', 'Phone')}:{' '}
                <a href="tel:+380662873843" className="text-primary hover:underline">
                  +38 066 287 38 43
                </a>
              </p>
              <p className="text-muted-foreground">
                {t('Юридична адреса', 'Legal address')}:{' '}
                <span className="text-foreground">
                  {t(
                    '65044, Україна, Одеська обл., м. Одеса, вул. Пироговська, буд. 3',
                    '65044, Ukraine, Odesa region, Odesa, Pyrohovska str., 3'
                  )}
                </span>
              </p>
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

export default Refund;
