import Link from 'next/link';
import { T } from '@/components/ui/T';

export default function NotFound() {
  return (
    <main className="w" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', gap: '20px' }}>
      <h1 className="h" style={{ fontSize: '40px' }}><T fa="این صفحه پیدا نشد" en="Page not found" /></h1>
      <Link className="b" href="/"><T fa="رفتن به صفحهٔ اصلی" en="Go to the home page" /></Link>
    </main>
  );
}
