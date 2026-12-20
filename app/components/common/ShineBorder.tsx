import type { CSSProperties } from 'react';

// Adapted from Magic UI's Shine Border (MIT), see THIRD_PARTY_NOTICES.md.
// On this storefront, shine is limited to hover/focus of the main CTA.
export function ShineBorder({ colors = ['#d3c6a2', '#f8f1de'] }: { colors?: string[] }) {
  return <span aria-hidden="true" className="shahad-shine-border" style={{
    backgroundImage: `radial-gradient(transparent, transparent, ${colors.join(',')}, transparent, transparent)`,
    backgroundSize: '300% 300%',
    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
    padding: '1px',
  } as CSSProperties} />;
}
