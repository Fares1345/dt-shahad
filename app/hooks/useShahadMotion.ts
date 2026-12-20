import { useEffect } from 'react';

export function useShahadMotion(enabled: boolean, pathname: string, modalOpen: boolean) {
  useEffect(() => {
    if (!enabled || modalOpen) return;
    const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let dispose: (() => void) | undefined;
    let cancelled = false;
    let generation = 0;
    const start = async () => {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      if (!media.matches) return;
      const desktop = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;
      const [{ gsap }, { ScrollTrigger }, lenisModule] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), desktop ? import('lenis') : Promise.resolve(undefined),
      ]);
      if (cancelled || current !== generation || !media.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const main = document.querySelector<HTMLElement>('#main-content');
      if (!main) return;
      const scope = gsap.context(() => {
        gsap.from(main.querySelectorAll('[data-shahad-intro]'), {
          y: 14, duration: 0.65, stagger: 0.075, ease: 'power3.out', clearProps: 'transform',
        });
      }, main);
      const seen = new Set<Element>();
      const animations: ReturnType<typeof gsap.from>[] = [];
      const observe = () => {
        main.querySelectorAll('[data-shahad-reveal], .s-block__title').forEach((element) => {
          if (seen.has(element)) return;
          seen.add(element);
          animations.push(gsap.from(element, {
            y: 18, autoAlpha: 0.72, duration: 0.6, ease: 'power2.out', clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: element, start: 'top 94%', once: true },
          }));
        });
      };
      observe();
      const observer = new MutationObserver(observe);
      observer.observe(main, { childList: true, subtree: true });
      const lenis = lenisModule ? new lenisModule.default({ duration: 0.75, smoothWheel: true, autoRaf: false,
        prevent: (node) => node instanceof HTMLElement && (!!node.closest('[role="dialog"], salla-modal, [data-lenis-prevent]') || document.body.classList.contains('modal-is-open') || document.body.classList.contains('menu-opened')) }) : undefined;
      const ticker = (time: number) => lenis?.raf(time * 1000);
      const update = () => ScrollTrigger.update();
      if (lenis) { lenis.on('scroll', update); gsap.ticker.add(ticker); }
      dispose = () => {
        observer.disconnect(); scope.revert();
        animations.forEach((animation) => { animation.scrollTrigger?.kill(); animation.revert(); });
        gsap.ticker.remove(ticker); lenis?.destroy();
      };
    };
    const refresh = () => { void start().catch(() => {}); };
    media.addEventListener('change', refresh);
    refresh();
    return () => { cancelled = true; generation++; media.removeEventListener('change', refresh); dispose?.(); };
  }, [enabled, pathname, modalOpen]);
}
