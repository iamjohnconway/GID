type Item = { name: string; img: string; on: boolean; pick: () => void };

export function StoneStrip({ items }: { items: Item[] }) {
  return (
    <div role="group" aria-label="انتخاب سنگ / Choose a stone" style={{ display: 'flex', gap: '10px', overflowX: 'auto', padding: '4px' }}>
      {items.map((x) => (
        <button key={x.name + x.img} type="button" className="th" aria-pressed={x.on} onClick={x.pick} style={{ flex: '1 0 70px', fontSize: '13px' }}>
          <img src={x.img} alt="" style={{ width: '54px', height: '54px', objectFit: 'contain' }} />
          {x.name}
        </button>
      ))}
    </div>
  );
}
