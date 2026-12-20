import { useEffect, useRef, useState } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import type { AnimationItem } from 'lottie-web';

const animationData = {
  v: '5.13.0', fr: 30, ip: 0, op: 48, w: 80, h: 80, nm: 'Shahad orbit', ddd: 0,
  assets: [], layers: [{ ddd: 0, ind: 1, ty: 4, nm: 'Orbit', sr: 1,
    ks: { o: { a: 0, k: 100 }, r: { a: 1, k: [{ t: 0, s: [0], e: [360], i: { x: [0.67], y: [0.67] }, o: { x: [0.33], y: [0.33] } }, { t: 48, s: [360] }] }, p: { a: 0, k: [40, 40, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
    shapes: [{ ty: 'el', p: { a: 0, k: [0, -25] }, s: { a: 0, k: [13, 13] } }, { ty: 'fl', c: { a: 0, k: [0.43, 0.46, 0.32, 1] }, o: { a: 0, k: 100 }, r: 1 }], ip: 0, op: 48, st: 0, bm: 0,
  }],
};

export function ShahadNavigation({ enabled, pathname }: { enabled: boolean; pathname: string }) {
  const pending = useRouterState({ select: (state) => state.isLoading });
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const visited = useRef(pathname);

  useEffect(() => {
    if (!pending) { setVisible(false); return; }
    const timeout = setTimeout(() => setVisible(true), 180);
    return () => clearTimeout(timeout);
  }, [pending]);

  useEffect(() => {
    const container = host.current;
    if (!visible || !enabled || !container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let animation: AnimationItem | undefined;
    import('lottie-web').then(({ default: lottie }) => {
      if (cancelled) return;
      animation = lottie.loadAnimation({ container, renderer: 'svg', loop: true, autoplay: true, animationData });
    }).catch(() => {});
    return () => { cancelled = true; animation?.destroy(); };
  }, [visible, enabled]);

  useEffect(() => {
    if (visited.current === pathname) return;
    visited.current = pathname;
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    import('motion/mini').then(({ animate }) => {
      const main = document.getElementById('main-content');
      if (cancelled || !main) return;
      const playback = animate(main, { opacity: [0.87, 1] }, { duration: 0.23, ease: 'easeOut' });
      stop = () => { playback.stop(); main.style.removeProperty('opacity'); };
    }).catch(() => {});
    return () => { cancelled = true; stop?.(); };
  }, [pathname, enabled]);

  if (!visible) return null;
  return <div className="shahad-navigation" role="status" aria-live="polite">
    <div className="shahad-navigation__orbit" ref={host} aria-hidden="true" />
    <span>{t('shahad.loading', 'Loading')}</span>
  </div>;
}
