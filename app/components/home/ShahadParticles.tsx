import { useEffect, useId, useRef } from 'react';
import type { Container } from '@tsparticles/engine';

let ready: Promise<typeof import('@tsparticles/engine').tsParticles> | undefined;

function loadParticles() {
  ready ??= Promise.all([import('@tsparticles/engine'), import('@tsparticles/slim')])
    .then(async ([{ tsParticles }, { loadSlim }]) => {
      await loadSlim(tsParticles);
      return tsParticles;
    });
  return ready;
}

export function ShahadParticles() {
  const id = `shahad-particles-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const media = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let stopped = false;
    let instance: Container | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const activate = () => {
      if (!media.matches || instance || timer || stopped) return;
      timer = setTimeout(async () => {
        timer = undefined;
        try {
          const engine = await loadParticles();
          if (stopped || !media.matches) return;
          const result = await engine.load({ id, element: host, options: {
            fullScreen: { enable: false }, fpsLimit: 28, detectRetina: false,
            pauseOnBlur: true, pauseOnOutsideViewport: true,
            particles: {
              number: { value: 22, density: { enable: false } },
              color: { value: ['#7f8465', '#bcae8c'] }, opacity: { value: { min: 0.12, max: 0.35 } },
              size: { value: { min: 1, max: 3 } }, move: { enable: true, speed: 0.3, outModes: { default: 'bounce' } },
            },
            interactivity: { detectsOn: 'window', events: { onHover: { enable: true, mode: 'repulse' } }, modes: { repulse: { distance: 85, duration: 0.3 } } },
          } });
          if (stopped || !media.matches) result?.destroy();
          else instance = result;
        } catch { /* The background is decorative; the static composition stays visible. */ }
      }, 1200);
    };
    const onChange = () => {
      if (media.matches) activate();
      else { clearTimeout(timer); timer = undefined; instance?.destroy(); instance = undefined; }
    };
    media.addEventListener('change', onChange);
    activate();
    return () => { stopped = true; clearTimeout(timer); instance?.destroy(); media.removeEventListener('change', onChange); };
  }, [id]);

  return <div ref={ref} id={id} className="shahad-particles" aria-hidden="true" />;
}
