type Props = { prev: () => void; next: () => void; count: string; prevLabel: string; nextLabel: string };

function Chevron({ d }: { d: string }) {
  return (
    <svg className="fx" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function SliderControls({ prev, next, count, prevLabel, nextLabel }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <button type="button" className="ar1" onClick={prev} aria-label={prevLabel}><Chevron d="M12.5 4 6.5 10l6 6" /></button>
      <span style={{ minWidth: '56px', textAlign: 'center', fontSize: '15px', color: 'var(--m1)' }} aria-live="polite">{count}</span>
      <button type="button" className="ar1" onClick={next} aria-label={nextLabel}><Chevron d="M7.5 4l6 6-6 6" /></button>
    </div>
  );
}
