import { useQuery } from '@tanstack/react-query';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { product, type ProductsListSource } from '@salla.sa/twilight-theme-engine/api/product';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { FixedProductsSkeleton } from '@salla.sa/twilight-components-react';
import { ProductCard } from '../product';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { ShahadInfoPlans } from './ShahadInfoPlans';

type Selection = number | string | { id?: number; value?: number | string };
type ProductPicker = { source?: ProductsListSource | 'product_ids' | 'products'; source_value?: Selection[] | Selection } | Selection[];

function productIds(picker?: ProductPicker): number[] {
  const value = Array.isArray(picker) ? picker : picker?.source_value;
  return (Array.isArray(value) ? value : value == null ? [] : [value])
    .map((item) => Number(typeof item === 'object' ? item.id ?? item.value : item))
    .filter((id) => Number.isSafeInteger(id) && id > 0);
}

interface PackageData { title?: string; subtitle?: string; products?: ProductPicker; featured?: ProductPicker }

export function ShahadPackages({ data = {} }: { data?: PackageData }) {
  const { t } = useTranslation();
  const { theme } = useTwilight();
  const settings = (theme?.settings ?? {}) as Record<string, unknown>;
  const informationOnly = settings.shahad_info_mode === true;
  const ids = productIds(data.products);
  const featured = productIds(data.featured)[0];
  const { data: result, isLoading, isError } = useQuery({ ...product.queries.list({
    source: ids.length ? 'selected' : 'latest',
    sourceValue: ids.length ? ids : undefined,
    perPage: ids.length || 8,
  }), enabled: !informationOnly });
  const items = result?.items ?? [];
  const informationPlans = informationOnly || (!isLoading && !isError && items.length === 0 && settings.shahad_info_mode !== false);

  return (
    <section className="shahad-packages" id="shahad-packages">
      <div className="shahad-packages__heading" data-shahad-reveal>
        <div>
          <p className="shahad-eyebrow"><span aria-hidden="true" />{t('shahad.packages.label', 'Nutrition packages')}</p>
          <h2>{data.title || t('shahad.packages.title', 'Find the plan for you')}</h2>
          <p>{data.subtitle || t('shahad.packages.subtitle', 'Choose what suits your goals and take the first step.')}</p>
        </div>
        {!informationPlans && items.length > 0 && <Link to="/products" className="shahad-text-link">{t('shahad.packages.all', 'View all products')} <span aria-hidden="true">↗</span></Link>}
      </div>
      {informationPlans ? <ShahadInfoPlans /> : isLoading ? <FixedProductsSkeleton /> : items.length > 0 ? (
        <div className="shahad-packages__grid">
          {items.map((item) => (
            <div key={item.id} className={`shahad-package${Number(item.id) === featured ? ' shahad-package--featured' : ''}`} data-shahad-reveal>
              {Number(item.id) === featured && <span className="shahad-package__badge">{t('shahad.packages.featured', 'Featured')}</span>}
              <ProductCard product={item} layout="vertical" />
            </div>
          ))}
        </div>
      ) : <p className="shahad-packages__empty">{isError ? t('shahad.packages.error', 'Products could not be loaded. Please try again.') : t('shahad.packages.empty', 'New packages will be available soon.')}</p>}
    </section>
  );
}
