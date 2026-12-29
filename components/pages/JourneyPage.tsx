'use client';

import { T } from '@/components/ui/T';
import { useEffect, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { Storyteller } from '@/components/journey/Storyteller';
import { Scene1 } from '@/components/journey/Scene1';
import { Scene2 } from '@/components/journey/Scene2';
import { Scene3 } from '@/components/journey/Scene3';
import { Scene4 } from '@/components/journey/Scene4';
import { Scene5 } from '@/components/journey/Scene5';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5];

export function JourneyPage() {
  const { data, L, N, t } = useSite();
  const visible = data.scenes.map((_, i) => i).filter((i) => data.scenes[i].on !== false);
  const live = visible.length ? visible : [0];
  const [index, setIndex] = useState(0);
  const [play, setPlay] = useState(false);
  const current = live.includes(index) ? index : live[0];

  // Autoplay starts by itself unless the visitor asked for reduced motion.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlay(!query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const step = (by: number) => setIndex(live[(live.indexOf(current) + by + live.length) % live.length]);
  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => step(1), 12000);
    return () => clearTimeout(timer);
  });

  const Scene = SCENES[current] ?? Scene1;
  const title = L(data.scenes[current], 't');
  const text = L(data.scenes[current], 'x');
  const next = () => step(1);
  const prev = () => step(-1);
  const playing = play;
  const toggle = () => setPlay(!play);
  const playLabel = play ? t('توقف', 'Pause') : t('پخش خودکار', 'Play all');
  const steps = live.map((scene, n) => ({ n: N(n + 1), t: L(data.scenes[scene], 't'), on: scene === current, pick: () => setIndex(scene) }));

  return (
    <section style={{ padding: '52px 0 110px' }}>
      <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="h" style={{ fontSize: 'clamp(38px,5vw,60px)' }}><T fa="مسیر یک سنگ" en="A stone’s journey" /></h1>
        </div>
        <div dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '0 18px' }}>
          <div style={{ flex: '1 1 250px', maxWidth: 'min(330px, 46vw)', margin: '0 -58px 0 -34px', position: 'relative', zIndex: 2 }}>
            <Storyteller />
          </div>
          <div style={{ flex: '999 1 640px', minWidth: '0', padding: '10px', background: 'linear-gradient(170deg,#f3dba2,#c9a050 55%,#e8c887)', borderRadius: '36px', boxShadow: '0 40px 70px -40px rgba(30,40,35,.6)' }}>
            <div style={{ padding: '9px', borderRadius: '27px', background: 'var(--ad)' }}>
              <div style={{ padding: '3px', borderRadius: '19px', background: '#f3e3bd' }}>
                <div style={{ position: 'relative', aspectRatio: '1000 / 560', overflow: 'hidden', borderRadius: '16px', background: '#6b0f1a' }}>
                  <Scene />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cd" style={{ borderRadius: '28px', padding: 'clamp(18px,2.4vw,30px)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div aria-live="polite" style={{ minHeight: '132px' }}>
            <h2 className="h" style={{ fontSize: '30px', color: 'var(--at)' }}>{title}</h2>
            <p style={{ margin: '10px 0 0', fontSize: '18px', maxWidth: '46em', textWrap: 'pretty' }}>{text}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <button type="button" className="b" onClick={next}><T fa="پردهٔ بعد" en="Next scene" /></button>
            <button type="button" className="b b2" onClick={prev}><T fa="پردهٔ قبل" en="Previous" /></button>
            <button type="button" className="b b2" onClick={toggle} aria-pressed={playing}>{playLabel}</button>
          </div>
        </div>
        <div role="group" aria-label="پرده‌ها / Scenes" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px,100%), 1fr))', gap: '12px' }}>
          {steps.map((s, idx) => (
            <button key={idx} type="button" className="ch" aria-pressed={s.on} onClick={s.pick} style={{ minHeight: '56px', padding: '8px 18px' }}>{s.n}{'. '}{s.t}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
