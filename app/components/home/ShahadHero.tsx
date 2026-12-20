import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { ShahadParticles } from './ShahadParticles';
import { shahadSettings } from '../../lib/shahadSettings';
import { ShineBorder } from '../common/ShineBorder';

interface HeroData {
  badge?: string;
  title?: string;
  subtitle?: string;
  image?: string;
  position?: number;
}

export function ShahadHero({ data = {}, packagesLink = false }: { data?: HeroData; packagesLink?: boolean }) {
  const { t } = useTranslation();
  const { theme } = useTwilight();
  const title = data.title || t('shahad.hero.title', 'Nourishment designed for your life');
  const lines = title.replace(/\\n/g, '\n').split('\n');
  const image = data.image || '/assets/images/hero.jpg';
  const bundledImage = image === '/assets/images/hero.jpg' || image === 'assets/images/hero.jpg';
  const { shahad_motion: motion, shahad_particles: particles } = shahadSettings(theme.settings);

  return (
    <section className="shahad-hero" aria-label={title}>
      <div className="shahad-hero__copy">
        {motion && particles && <ShahadParticles />}
        <div className="shahad-hero__content">
          <p className="shahad-eyebrow" data-shahad-intro>
            <span aria-hidden="true" />{data.badge || t('shahad.hero.badge', 'Clinical nutrition')}
          </p>
          <h2 className="shahad-hero__title" data-shahad-intro>
            {lines.map((line, index) => <span key={index}>{line}</span>)}
          </h2>
          <p className="shahad-hero__description" data-shahad-intro>
            {data.subtitle || t('shahad.hero.subtitle', 'Thoughtful nutrition plans that fit your needs and daily routine.')}
          </p>
          <div className="shahad-hero__actions" data-shahad-intro>
            {packagesLink ? <a href="#shahad-packages" className="shahad-cta">
              {motion && <ShineBorder />}
              {t('shahad.hero.cta', 'Explore packages')} <span aria-hidden="true">↗</span>
            </a> : <Link to="/products" className="shahad-cta">
              {motion && <ShineBorder />}
              {t('shahad.hero.cta', 'Explore packages')} <span aria-hidden="true">↗</span>
            </Link>}
          </div>
        </div>
        <span className="shahad-hero__signature" aria-hidden="true">DT. SHAHAD</span>
      </div>
      <div className="shahad-hero__media">
        <img src={bundledImage ? '/assets/images/hero-800.webp' : image}
          srcSet={bundledImage ? '/assets/images/hero-480.webp 480w, /assets/images/hero-800.webp 800w' : undefined}
          sizes={bundledImage ? '(max-width: 767px) 100vw, 48vw' : undefined}
          alt={t('shahad.hero.alt', 'A balanced meal')} width={800} height={1000}
          loading={data.position && data.position > 1 ? 'lazy' : 'eager'}
          fetchPriority={data.position && data.position > 1 ? 'auto' : 'high'} />
        <div className="shahad-hero__caption">{t('shahad.hero.caption', 'Every day, a little more balance')}</div>
      </div>
    </section>
  );
}
