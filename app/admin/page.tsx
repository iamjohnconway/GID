import type { Metadata } from 'next';
import { AdminPage } from '@/components/pages/AdminPage';

export const metadata: Metadata = {
  title: 'پنل مدیر',
  robots: { index: false, follow: false },
};

export default function Page() {
  if (process.env.NEXT_PUBLIC_DEPLOY_TARGET === 'github-pages') {
    return (
      <main
        style={{
          minHeight: '70vh',
          display: 'grid',
          placeItems: 'center',
          padding: '32px',
          textAlign: 'center',
        }}
      >
        <p>پنل مدیریت در نسخهٔ عمومی فعال نیست.</p>
      </main>
    );
  }

  return <AdminPage />;
}
