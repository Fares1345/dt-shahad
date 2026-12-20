import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import type { StoreContacts } from '@salla.sa/twilight-theme-engine/types';

const planKeys = ['start', 'progress', 'commitment'] as const;

function setting(settings: Record<string, unknown>, name: string, fallback: string) {
  const value = settings[name];
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function contactUrl(contacts?: StoreContacts) {
  if (contacts?.whatsapp) {
    const value = contacts.whatsapp.trim();
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(value)) return value;
    const number = value.replace(/\D/g, '');
    if (/^[1-9]\d{7,14}$/.test(number)) return `https://wa.me/${number}`;
  }
  const phone = (contacts?.mobile || contacts?.phone || '').replace(/[^+\d]/g, '');
  if (phone.length >= 7) return `tel:${phone}`;
  const email = contacts?.email?.trim();
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return `mailto:${email}`;
  return null;
}

/** Informational plans for a store with no purchasable services. All contact
 * links come from the public store contact settings. No fake products or cart. */
export function ShahadInfoPlans() {
  const { t } = useTranslation();
  const { theme, store } = useTwilight();
  const settings = (theme?.settings ?? {}) as Record<string, unknown>;
  const contact = contactUrl(store?.contacts);

  return <div className="shahad-information">
    <p className="shahad-information__note">{t('shahad.info.note', 'Contact us to discuss your preferred plan and confirm availability.')}</p>
    <div className="shahad-information__grid">
      {planKeys.map((key) => {
        const prefix = `shahad_plan_${key}`;
        const title = setting(settings, `${prefix}_title`, t(`shahad.info.${key}.title`, key));
        const duration = setting(settings, `${prefix}_duration`, t(`shahad.info.${key}.duration`, ''));
        const details = setting(settings, `${prefix}_details`, t(`shahad.info.${key}.details`, ''));
        const price = setting(settings, `${prefix}_price`, '');
        return <article key={key} className={`shahad-info-plan${key === 'progress' ? ' shahad-info-plan--featured' : ''}`} data-shahad-reveal>
          <div className="shahad-info-plan__intro">
            <p className="shahad-info-plan__duration">{duration}</p>
            <h3>{title}</h3>
          </div>
          <ul className="shahad-info-plan__benefits">
            {details.split(/\r?\n/).filter((line) => line.trim()).map((line, index) => <li key={index}><span aria-hidden="true">✓</span>{line}</li>)}
          </ul>
          <div className="shahad-info-plan__bottom">
            <p className="shahad-info-plan__price">{price || t('shahad.info.price_on_request', 'Price on inquiry')}</p>
            {contact ? <a href={contact} className="shahad-cta shahad-info-plan__cta" aria-label={`${t('shahad.info.contact', 'Ask about this plan')} — ${title}`}>{t('shahad.info.contact', 'Ask about this plan')} <span aria-hidden="true">↗</span></a> : <p>{t('shahad.info.contact_unavailable', 'Contact details coming soon.')}</p>}
          </div>
        </article>;
      })}
    </div>
  </div>;
}
