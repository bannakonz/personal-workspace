import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: '404 | Personal Workspace',
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto max-w-3xl space-y-4 p-8">
          <h1 className="text-3xl font-semibold">404 — Page not found</h1>
          <p lang="th">ไม่พบหน้าที่คุณต้องการ</p>
          <Link className="block underline" href="/">
            English home
          </Link>
          <Link className="block underline" href="/th" lang="th">
            หน้าแรกภาษาไทย
          </Link>
        </main>
      </body>
    </html>
  );
}
