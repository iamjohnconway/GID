import { useEffect, useState, type ChangeEvent } from 'react';
import { useSite } from '@/components/SiteProvider';
import { remember, recall } from './storage';

const COLORS = 'DEFGHIJK'.split('');
const CLARITIES = ['IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2', 'I1'];
const SIZES = ['0.50–0.69', '0.90–0.99', '1.00–1.49', '2.00–2.99'];

/** DEMO numbers, in hundreds of US dollars per carat. Replace with the licensed list. */
function demoPrice(size: number, row: number, col: number) {
  const base = [31, 58, 121, 214][size];
  return Math.max(6, Math.round(base * 0.875 ** row * 0.885 ** col * (1 + ((row * 7 + col * 5 + size) % 4) * 0.012)));
}

export function useRapaport() {
  const { t } = useSite();
  const [size, setSize] = useState(2);
  const [cell, setCell] = useState({ row: 2, col: 3 });
  const [ct, setCarat] = useState('1.00');
  const [off, setDiscount] = useState('0');
  const [paying, setPaying] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [dlMsg, setMessage] = useState('');

  useEffect(() => setUnlocked(recall('gid-rap') === '1'), []);

  const total = Math.round(demoPrice(size, cell.row, cell.col) * 100 * (parseFloat(ct) || 0) * (1 - (parseFloat(off) || 0) / 100));

  const download = () => {
    const lines = [['DEMO DATA', ...CLARITIES], ...COLORS.map((c, r) => [c, ...CLARITIES.map((_, k) => demoPrice(size, r, k))])];
    const url = URL.createObjectURL(new Blob([lines.map((l) => l.join(',')).join('\n')], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gid-demo-list.csv';
    a.click();
    URL.revokeObjectURL(url);
    setMessage(t('فایل نمونه دانلود شد.', 'Sample file downloaded.'));
  };

  return {
    sizes: SIZES.map((name, i) => ({
      name: `${name} ct`,
      on: i === size,
      pick: () => {
        setSize(i);
        setCarat(name.slice(0, 4));
      },
    })),
    rows: COLORS.map((c, row) => ({
      c,
      cells: CLARITIES.map((clarity, col) => ({
        clarity,
        value: demoPrice(size, row, col),
        on: row === cell.row && col === cell.col,
        pick: () => setCell({ row, col }),
      })),
    })),
    cell: `${COLORS[cell.row]} / ${CLARITIES[cell.col]} / ${SIZES[size]} ct`,
    ct,
    off,
    setCt: (e: ChangeEvent<HTMLInputElement>) => setCarat(e.target.value),
    setOff: (e: ChangeEvent<HTMLInputElement>) => setDiscount(e.target.value),
    total: `$${total.toLocaleString('en-US')}`,
    idle: !paying,
    modal: paying,
    locked: !unlocked && !paying,
    unlocked,
    dlMsg,
    openM: () => setPaying(true),
    closeM: () => setPaying(false),
    // DEMO: unlocks without a real payment. Connect your payment check here.
    pay: () => {
      remember('gid-rap', '1');
      setUnlocked(true);
      setPaying(false);
    },
    relock: () => {
      remember('gid-rap', '0');
      setUnlocked(false);
      setMessage('');
    },
    dl: download,
  };
}
