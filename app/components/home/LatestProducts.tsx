import { ShahadHero } from './ShahadHero';
import { ShahadPackages } from './ShahadPackages';

export interface LatestProductsProps {
  data: { title?: string; priority?: boolean; [key: string]: unknown };
}

/** Home fallback for a store with no configured blocks. The package selection
 * uses the latest real products and leads to the complete product catalog. */
export function LatestProducts({ data }: LatestProductsProps) {
  return <>
    <ShahadHero />
    <ShahadPackages data={{ title: data.title }} />
  </>;
}
